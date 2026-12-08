export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ error: "Method not allowed" });
  }
  const key = process.env.CMC_API_KEY;
  if (!key) return res.status(503).json({ error: "CMC_API_KEY is not configured on the server." });
  try {
    const url = new URL("https://pro-api.coinmarketcap.com/v1/cryptocurrency/quotes/latest");
    url.searchParams.set("symbol", "BTC,ETH,BNB,SOL,XRP,ADA");
    url.searchParams.set("convert", "USD");
    const upstream = await fetch(url, {
      headers: { "X-CMC_PRO_API_KEY": key, Accept: "application/json" },
      signal: AbortSignal.timeout(12000)
    });
    const body = await upstream.json();
    if (!upstream.ok || body.status?.error_code) {
      return res.status(upstream.status || 502).json({
        error: body.status?.error_message || "CoinMarketCap API request failed.",
        cmc_error_code: body.status?.error_code || null
      });
    }
    const symbols = ["BTC", "ETH", "BNB", "SOL", "XRP", "ADA"];
    const data = symbols.map(symbol => body.data?.[symbol]).filter(Boolean);
    res.setHeader("Cache-Control", "s-maxage=60, stale-while-revalidate=30");
    return res.status(200).json({ status: body.status, data });
  } catch (error) {
    return res.status(502).json({ error: "Unable to reach CoinMarketCap API.", detail: error.message });
  }
}