# Phathai Evidence Miner

A small, evidence-first crypto market dashboard built for the DoraHacks **Build with CMC: API Hackathon — Round 2**.

**Track:** Data and Visualisation
**CMC endpoint:** `GET /v1/cryptocurrency/quotes/latest`  
**Assets:** BTC, ETH, BNB, SOL, XRP, ADA (USD)

## What it does

- Retrieves live quotes from CoinMarketCap through a server-side API proxy.
- Displays price, 24-hour percentage change, and market capitalization.
- Summarizes the number of tracked assets with a positive 24-hour change.
- Shows the upstream API timestamp and explicit error states; it never substitutes fabricated prices.
- Keeps the CMC API key on the server. It is never sent to the browser or committed to source control.

## What the CMC API makes possible

The Quotes Latest endpoint supplies the current USD price, 24-hour percentage change, and market cap used by the dashboard. These fields make it possible to present a compact, comparable market snapshot and a transparent breadth summary without collecting wallet credentials or enabling trades. A sanitized production response for all six assets is committed at [evidence/cmc-live-response.json](evidence/cmc-live-response.json); it records the CMC status timestamp, HTTP status, credit count, and returned market fields, but contains no API key.

## Live source research (Live Web Data)

The optional **Live source research** panel fetches one public page at a time through the Live Web Data API and displays its cleaned Markdown/text as supporting evidence. This supplements CMC market quotes; it does not replace CoinMarketCap as the market-data source.

- Configure `LIVEWEBDATA_API_KEY` and a separate random `LIVEWEBDATA_ACCESS_TOKEN` as server-side environment variables. The UI asks for the access token; it is not the upstream API key. Never put either secret in source code or commit them.
- The server route is `POST /api/research` with JSON `{"url":"https://example.com","idempotencyKey":"research-unique-id"}`.
- The route sends exactly one URL per request, uses plain fetch only (`renderFallback: false`) to conserve credits, and does not request HTML.
- Local, private, and IP-literal hosts are rejected. Only public HTTP and HTTPS pages are accepted.
- If the provider returns HTTP 202 or a timeout, retry the same URL with the same idempotency key; this prevents an accidental second charge.
- JavaScript-only pages may return little or no text because browser rendering is deliberately disabled by default. The UI shows provider errors rather than inventing page content.
- Successful page content is shown as text, not inserted as HTML, to avoid executing untrusted source markup.

For local development, add `LIVEWEBDATA_API_KEY` to `.env.local`. In Vercel, add both variables under Project Settings → Environment Variables for the environments where source research should be enabled. Use a long random value for `LIVEWEBDATA_ACCESS_TOKEN`, then enter that separate value in the panel's password field. The existing market dashboard still works independently when this optional key is absent.

## API friction and limitations

A valid CMC API key must be configured as a server environment variable. The key must not be shared or committed. Until the environment variable is configured, the API route intentionally returns HTTP 503 rather than displaying sample data. The breadth summary is descriptive only, not a prediction or investment recommendation. During production verification, the live endpoint returned HTTP 200 with CMC error_code 0 and six assets; the captured response reports the upstream credit count.

## Run locally

1. Use Node.js 20 or newer.
2. Install the Vercel CLI.
3. Copy `.env.example` to `.env.local`, set `CMC_API_KEY`, and optionally set `LIVEWEBDATA_API_KEY` to enable source research.
4. Run `npm run dev`.
5. Open the local URL printed by Vercel.

Run the automated checks with `npm test`.

## Deploy

Deploy this folder as the project root on Vercel. Add `CMC_API_KEY` under Project Settings → Environment Variables for Production and Preview, then redeploy. Add `LIVEWEBDATA_API_KEY` only if you want to enable the optional source-research panel. Do not put either key in client-side code or commit them.

## Hackathon submission checklist

- [x] Public source repository
- [x] Working deployed demo: https://phathai-evidence-miner.vercel.app/
- [x] Visible evidence of a real CMC API call (server-side code in `api/market.js` and sanitized live response in `evidence/cmc-live-response.json`)
- [x] Name the CMC endpoint used: `/v1/cryptocurrency/quotes/latest`
- [ ] Select the Data and Visualisation track
- [ ] X post with `#BuildwithCMC`, the DoraHacks submission link, and demo video; paste the post URL into the submission form

## License

MIT
