import test from "node:test";
import assert from "node:assert/strict";
import handler from "../api/research.js";

function mockResponse() {
  return {
    statusCode: 0,
    headers: {},
    body: null,
    setHeader(name, value) { this.headers[name] = value; },
    status(code) { this.statusCode = code; return this; },
    json(value) { this.body = value; return this; }
  };
}

function mockUpstream({ status = 200, body, headers = {} }) {
  return {
    ok: status >= 200 && status < 300,
    status,
    headers: { get(name) { return headers[name] ?? null; } },
    async json() { return body; }
  };
}

test("rejects methods other than POST", async () => {
  const res = mockResponse();
  await handler({ method: "GET" }, res);
  assert.equal(res.statusCode, 405);
  assert.equal(res.headers.Allow, "POST");
});

test("requires a server-side Live Web Data key", async () => {
  const previousKey = process.env.LIVEWEBDATA_API_KEY;
  const previousAccessToken = process.env.LIVEWEBDATA_ACCESS_TOKEN;
  process.env.LIVEWEBDATA_ACCESS_TOKEN = "unit-test-access";
  delete process.env.LIVEWEBDATA_API_KEY;
  try {
    const res = mockResponse();
    await handler({ method: "POST", headers: { authorization: "Bearer unit-test-access" }, body: { url: "https://example.com" } }, res);
    assert.equal(res.statusCode, 503);
    assert.match(res.body.error, /LIVEWEBDATA_API_KEY/);
  } finally {
    if (previousKey === undefined) delete process.env.LIVEWEBDATA_API_KEY;
    else process.env.LIVEWEBDATA_API_KEY = previousKey;
    if (previousAccessToken === undefined) delete process.env.LIVEWEBDATA_ACCESS_TOKEN;
    else process.env.LIVEWEBDATA_ACCESS_TOKEN = previousAccessToken;
  }
});

test("requires a configured research access token", async () => {
  const previousKey = process.env.LIVEWEBDATA_API_KEY;
  const previousAccessToken = process.env.LIVEWEBDATA_ACCESS_TOKEN;
  process.env.LIVEWEBDATA_API_KEY = "unit-test-secret";
  delete process.env.LIVEWEBDATA_ACCESS_TOKEN;
  try {
    const res = mockResponse();
    await handler({ method: "POST", headers: { authorization: "Bearer unit-test-access" }, body: { url: "https://example.com" } }, res);
    assert.equal(res.statusCode, 503);
    assert.match(res.body.error, /LIVEWEBDATA_ACCESS_TOKEN/);
  } finally {
    if (previousKey === undefined) delete process.env.LIVEWEBDATA_API_KEY;
    else process.env.LIVEWEBDATA_API_KEY = previousKey;
    if (previousAccessToken === undefined) delete process.env.LIVEWEBDATA_ACCESS_TOKEN;
    else process.env.LIVEWEBDATA_ACCESS_TOKEN = previousAccessToken;
  }
});

test("rejects an incorrect access token before calling upstream", async () => {
  const previousKey = process.env.LIVEWEBDATA_API_KEY;
  const previousAccessToken = process.env.LIVEWEBDATA_ACCESS_TOKEN;
  const previousFetch = globalThis.fetch;
  process.env.LIVEWEBDATA_API_KEY = "unit-test-secret";
  process.env.LIVEWEBDATA_ACCESS_TOKEN = "unit-test-access";
  let fetchCalled = false;
  globalThis.fetch = async () => { fetchCalled = true; throw new Error("must not fetch"); };
  try {
    const res = mockResponse();
    await handler({ method: "POST", headers: { authorization: "Bearer wrong-token" }, body: { url: "https://example.com" } }, res);
    assert.equal(res.statusCode, 401);
    assert.equal(fetchCalled, false);
  } finally {
    globalThis.fetch = previousFetch;
    if (previousKey === undefined) delete process.env.LIVEWEBDATA_API_KEY;
    else process.env.LIVEWEBDATA_API_KEY = previousKey;
    if (previousAccessToken === undefined) delete process.env.LIVEWEBDATA_ACCESS_TOKEN;
    else process.env.LIVEWEBDATA_ACCESS_TOKEN = previousAccessToken;
  }
});

test("rejects invalid, local, and IP-literal targets before calling upstream", async () => {
  const previousKey = process.env.LIVEWEBDATA_API_KEY;
  const previousAccessToken = process.env.LIVEWEBDATA_ACCESS_TOKEN;
  const previousFetch = globalThis.fetch;
  process.env.LIVEWEBDATA_API_KEY = "unit-test-secret";
  process.env.LIVEWEBDATA_ACCESS_TOKEN = "unit-test-access";
  let fetchCalled = false;
  globalThis.fetch = async () => { fetchCalled = true; throw new Error("must not fetch"); };
  try {
    for (const url of ["file:///etc/passwd", "http://localhost/admin", "http://127.0.0.1/", "https://user:pass@example.com"]) {
      const res = mockResponse();
      await handler({ method: "POST", headers: { authorization: "Bearer unit-test-access" }, body: { url } }, res);
      assert.equal(res.statusCode, 400, url);
    }
    assert.equal(fetchCalled, false);
  } finally {
    globalThis.fetch = previousFetch;
    if (previousKey === undefined) delete process.env.LIVEWEBDATA_API_KEY;
    else process.env.LIVEWEBDATA_API_KEY = previousKey;
    if (previousAccessToken === undefined) delete process.env.LIVEWEBDATA_ACCESS_TOKEN;
    else process.env.LIVEWEBDATA_ACCESS_TOKEN = previousAccessToken;
  }
});

test("fetches one URL with plain-fetch mode and returns sanitized page content", async () => {
  const previousKey = process.env.LIVEWEBDATA_API_KEY;
  const previousAccessToken = process.env.LIVEWEBDATA_ACCESS_TOKEN;
  const previousFetch = globalThis.fetch;
  process.env.LIVEWEBDATA_API_KEY = "unit-test-secret";
  process.env.LIVEWEBDATA_ACCESS_TOKEN = "unit-test-access";
  let requestedUrl;
  let requestedOptions;
  globalThis.fetch = async (url, options) => {
    requestedUrl = url;
    requestedOptions = options;
    return mockUpstream({
      body: {
        requestId: "req_test_123",
        results: [{ title: "Example page", url: "https://example.com/", markdown: "# Example\\n\\nEvidence text", textTruncated: false }],
        statuses: [{ status: "success", source: "livecrawled", fetchedAt: "2026-12-13T00:00:00.000Z", credits: 1, error: null }]
      }
    });
  };

  try {
    const res = mockResponse();
    await handler({ method: "POST", headers: { authorization: "Bearer unit-test-access" }, body: { url: "https://example.com", idempotencyKey: "research-test-123" } }, res);
    assert.equal(res.statusCode, 200);
    assert.equal(requestedUrl, "https://livewebdata.com/api/v1/contents");
    assert.equal(requestedOptions.method, "POST");
    assert.equal(requestedOptions.headers.Authorization, "Bearer unit-test-secret");
    assert.equal(requestedOptions.headers["Idempotency-Key"], "research-test-123");
    const body = JSON.parse(requestedOptions.body);
    assert.deepEqual(body.urls, ["https://example.com/"]);
    assert.equal(body.renderFallback, false);
    assert.equal(body.livecrawlTimeout, 7000);
    assert.equal(res.body.title, "Example page");
    assert.equal(res.body.credits, 1);
    assert.equal(res.body.content, "# Example\\n\\nEvidence text");
    assert.equal(JSON.stringify(res.body).includes("unit-test-secret"), false);
    assert.equal(res.headers["Cache-Control"], "no-store");
  } finally {
    globalThis.fetch = previousFetch;
    if (previousKey === undefined) delete process.env.LIVEWEBDATA_API_KEY;
    else process.env.LIVEWEBDATA_API_KEY = previousKey;
    if (previousAccessToken === undefined) delete process.env.LIVEWEBDATA_ACCESS_TOKEN;
    else process.env.LIVEWEBDATA_ACCESS_TOKEN = previousAccessToken;
  }
});

test("returns a retryable 202 with the same idempotency key", async () => {
  const previousKey = process.env.LIVEWEBDATA_API_KEY;
  const previousAccessToken = process.env.LIVEWEBDATA_ACCESS_TOKEN;
  const previousFetch = globalThis.fetch;
  process.env.LIVEWEBDATA_API_KEY = "unit-test-secret";
  process.env.LIVEWEBDATA_ACCESS_TOKEN = "unit-test-access";
  globalThis.fetch = async () => mockUpstream({ status: 202, body: {}, headers: { "Retry-After": "7" } });
  try {
    const res = mockResponse();
    await handler({ method: "POST", headers: { authorization: "Bearer unit-test-access" }, body: { url: "https://example.com", idempotencyKey: "research-pending-123" } }, res);
    assert.equal(res.statusCode, 202);
    assert.equal(res.body.idempotencyKey, "research-pending-123");
    assert.equal(res.body.retryAfterSeconds, 7);
    assert.equal(res.headers["Retry-After"], "7");
  } finally {
    globalThis.fetch = previousFetch;
    if (previousKey === undefined) delete process.env.LIVEWEBDATA_API_KEY;
    else process.env.LIVEWEBDATA_API_KEY = previousKey;
    if (previousAccessToken === undefined) delete process.env.LIVEWEBDATA_ACCESS_TOKEN;
    else process.env.LIVEWEBDATA_ACCESS_TOKEN = previousAccessToken;
  }
});

test("reports provider per-URL failures without pretending content was fetched", async () => {
  const previousKey = process.env.LIVEWEBDATA_API_KEY;
  const previousAccessToken = process.env.LIVEWEBDATA_ACCESS_TOKEN;
  const previousFetch = globalThis.fetch;
  process.env.LIVEWEBDATA_API_KEY = "unit-test-secret";
  process.env.LIVEWEBDATA_ACCESS_TOKEN = "unit-test-access";
  globalThis.fetch = async () => mockUpstream({ body: { statuses: [{ status: "error", credits: 0, error: { tag: "SOURCE_BLOCKED" } }] } });
  try {
    const res = mockResponse();
    await handler({ method: "POST", headers: { authorization: "Bearer unit-test-access" }, body: { url: "https://example.com" } }, res);
    assert.equal(res.statusCode, 502);
    assert.equal(res.body.error, "SOURCE_BLOCKED");
    assert.equal(res.body.credits, 0);
  } finally {
    globalThis.fetch = previousFetch;
    if (previousKey === undefined) delete process.env.LIVEWEBDATA_API_KEY;
    else process.env.LIVEWEBDATA_API_KEY = previousKey;
    if (previousAccessToken === undefined) delete process.env.LIVEWEBDATA_ACCESS_TOKEN;
    else process.env.LIVEWEBDATA_ACCESS_TOKEN = previousAccessToken;
  }
});