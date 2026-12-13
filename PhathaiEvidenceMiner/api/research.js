import { randomUUID, timingSafeEqual } from "node:crypto";
import { isIP } from "node:net";

const LIVEWEBDATA_URL = "https://livewebdata.com/api/v1/contents";
const MAX_URL_LENGTH = 8192;
const IDEMPOTENCY_PATTERN = /^[A-Za-z0-9_.:-]{8,128}$/;

function readBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  return {};
}

function matchesAccessToken(received, expected) {
  if (typeof received !== "string" || typeof expected !== "string") return false;
  const left = Buffer.from(received);
  const right = Buffer.from(expected);
  return left.length === right.length && timingSafeEqual(left, right);
}

function validatePageUrl(value) {
  if (typeof value !== "string" || value.length === 0 || value.length > MAX_URL_LENGTH) {
    return { error: "url must be a non-empty HTTP(S) URL no longer than 8192 characters." };
  }

  let parsed;
  try {
    parsed = new URL(value);
  } catch {
    return { error: "url must be a valid HTTP(S) URL." };
  }

  const hostname = parsed.hostname.toLowerCase();
  const ipCandidate = hostname.startsWith("[") && hostname.endsWith("]") ? hostname.slice(1, -1) : hostname;
  if (!["http:", "https:"].includes(parsed.protocol)) {
    return { error: "Only http:// and https:// URLs are supported." };
  }
  if (parsed.username || parsed.password) {
    return { error: "URLs containing embedded credentials are not allowed." };
  }
  if (
    !hostname ||
    !hostname.includes(".") ||
    hostname === "localhost" ||
    hostname.endsWith(".localhost") ||
    hostname.endsWith(".local") ||
    hostname.endsWith(".internal") ||
    isIP(ipCandidate) !== 0
  ) {
    return { error: "Local, private, and IP-literal hosts are not allowed." };
  }

  return { url: parsed.toString() };
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  res.setHeader("Cache-Control", "no-store");

  const accessToken = process.env.LIVEWEBDATA_ACCESS_TOKEN;
  if (!accessToken) {
    return res.status(503).json({ error: "LIVEWEBDATA_ACCESS_TOKEN is not configured on the server." });
  }
  const authorization = req.headers?.authorization || req.headers?.Authorization || "";
  const suppliedToken = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
  if (!matchesAccessToken(suppliedToken, accessToken)) {
    return res.status(401).json({ error: "Research access token is missing or invalid." });
  }

  const apiKey = process.env.LIVEWEBDATA_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: "LIVEWEBDATA_API_KEY is not configured on the server." });
  }

  const body = readBody(req);
  const validated = validatePageUrl(body.url);
  if (validated.error) return res.status(400).json({ error: validated.error });

  const idempotencyKey = body.idempotencyKey || "research-" + randomUUID();
  if (typeof idempotencyKey !== "string" || !IDEMPOTENCY_PATTERN.test(idempotencyKey)) {
    return res.status(400).json({ error: "idempotencyKey must be 8–128 characters using letters, numbers, _, -, :, or ." });
  }

  try {
    const upstream = await fetch(LIVEWEBDATA_URL, {
      method: "POST",
      headers: {
        Authorization: "Bearer " + apiKey,
        Accept: "application/json",
        "Content-Type": "application/json",
        "Idempotency-Key": idempotencyKey
      },
      body: JSON.stringify({
        urls: [validated.url],
        text: true,
        renderFallback: false,
        livecrawlTimeout: 7000
      }),
      signal: AbortSignal.timeout(9000)
    });

    const payload = await upstream.json().catch(() => ({}));

    if (upstream.status === 202) {
      const retryAfterValue = Number(upstream.headers.get("Retry-After") || 5);
      const retryAfterSeconds = Number.isFinite(retryAfterValue) ? Math.max(1, retryAfterValue) : 5;
      res.setHeader("Retry-After", String(retryAfterSeconds));
      return res.status(202).json({
        pending: true,
        idempotencyKey,
        retryAfterSeconds,
        message: "The page is still being fetched. Retry this same URL with the same idempotency key."
      });
    }

    if (!upstream.ok) {
      const mappedStatus = upstream.status === 402 ? 402 :
        upstream.status === 403 ? 403 :
        upstream.status === 429 ? 429 :
        upstream.status === 451 ? 422 : 502;
      const message = upstream.status === 401
        ? "Live Web Data rejected the server API key."
        : payload.error || "Live Web Data request failed.";
      const retryAfter = upstream.headers.get("Retry-After");
      if (retryAfter) res.setHeader("Retry-After", retryAfter);
      return res.status(mappedStatus).json({
        error: message,
        providerStatus: upstream.status,
        code: payload.code || payload.error?.code || null
      });
    }

    const pageStatus = payload.statuses?.[0];
    if (!pageStatus || pageStatus.status !== "success") {
      const errorTag = pageStatus?.error?.tag || "SOURCE_NOT_AVAILABLE";
      return res.status(errorTag === "RESTRICTED_TARGET" || errorTag === "INVALID_URL" ? 422 : 502).json({
        error: errorTag,
        providerStatus: pageStatus?.httpStatusCode || null,
        credits: pageStatus?.credits ?? 0
      });
    }

    const page = payload.results?.[0];
    if (!page) return res.status(502).json({ error: "Live Web Data returned success without page content." });

    return res.status(200).json({
      ok: true,
      requestId: payload.requestId || null,
      title: page.title || validated.url,
      url: page.url || validated.url,
      fetchedAt: pageStatus.fetchedAt || null,
      source: pageStatus.source || null,
      credits: pageStatus.credits ?? null,
      contentType: typeof page.markdown === "string" ? "markdown" : "text",
      content: page.markdown || page.text || "",
      textTruncated: Boolean(page.textTruncated)
    });
  } catch (error) {
    const timedOut = error?.name === "TimeoutError" || error?.name === "AbortError";
    if (timedOut) {
      res.setHeader("Retry-After", "5");
      return res.status(504).json({
        pending: true,
        idempotencyKey,
        retryAfterSeconds: 5,
        error: "The request timed out. Retry the same URL with the same idempotency key to avoid a duplicate charge."
      });
    }
    return res.status(502).json({ error: "Unable to reach Live Web Data." });
  }
}