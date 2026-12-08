import test from "node:test";
import assert from "node:assert/strict";
import handler from "../api/market.js";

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

test("GET without a server API key returns an explicit configuration error", async () => {
  const previousKey = process.env.CMC_API_KEY;
  delete process.env.CMC_API_KEY;
  try {
    const res = mockResponse();
    await handler({ method: "GET" }, res);
    assert.equal(res.statusCode, 503);
    assert.match(res.body.error, /CMC_API_KEY/);
  } finally {
    if (previousKey === undefined) delete process.env.CMC_API_KEY;
    else process.env.CMC_API_KEY = previousKey;
  }
});

test("rejects methods other than GET", async () => {
  const res = mockResponse();
  await handler({ method: "POST" }, res);
  assert.equal(res.statusCode, 405);
  assert.equal(res.headers.Allow, "GET");
});

test("returns normalized CMC quotes and keeps the API key server-side", async () => {
  const previousKey = process.env.CMC_API_KEY;
  const previousFetch = globalThis.fetch;
  process.env.CMC_API_KEY = "unit-test-secret";
  let requestedUrl;
  let requestedHeaders;
  globalThis.fetch = async (url, options) => {
    requestedUrl = new URL(url);
    requestedHeaders = options.headers;
    return {
      ok: true,
      status: 200,
      async json() {
        return {
          status: { timestamp: "2026-12-08T00:00:00.000Z", error_code: 0 },
          data: {
            BTC: { id: 1, name: "Bitcoin", symbol: "BTC", quote: { USD: { price: 90000, percent_change_24h: 1.2, market_cap: 1 } } },
            ETH: { id: 1027, name: "Ethereum", symbol: "ETH", quote: { USD: { price: 3000, percent_change_24h: -0.4, market_cap: 2 } } }
          }
        };
      }
    };
  };

  try {
    const res = mockResponse();
    await handler({ method: "GET" }, res);
    assert.equal(res.statusCode, 200);
    assert.equal(res.body.data.length, 2);
    assert.equal(res.body.data[0].symbol, "BTC");
    assert.equal(requestedUrl.searchParams.get("symbol"), "BTC,ETH,BNB,SOL,XRP,ADA");
    assert.equal(requestedUrl.searchParams.get("convert"), "USD");
    assert.equal(requestedHeaders["X-CMC_PRO_API_KEY"], "unit-test-secret");
    assert.match(res.headers["Cache-Control"], /s-maxage=60/);
  } finally {
    globalThis.fetch = previousFetch;
    if (previousKey === undefined) delete process.env.CMC_API_KEY;
    else process.env.CMC_API_KEY = previousKey;
  }
});
