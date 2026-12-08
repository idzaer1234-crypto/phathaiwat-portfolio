# Phathai Evidence Miner

A small, evidence-first crypto market dashboard built for the DoraHacks **Build with CMC: API Hackathon**.

**Track:** AI Agents and Automation  
**API endpoint:** `GET /v1/cryptocurrency/quotes/latest`  
**Assets:** BTC, ETH, BNB, SOL, XRP, ADA (USD)

## Features
- Server-side CoinMarketCap API proxy; the API key is never sent to the browser.
- Live quote cards and a market evidence table.
- A simple 24-hour market breadth summary.
- Explicit error states; no fabricated or fallback prices.

## Run locally
1. Install Node.js 20+ and the Vercel CLI.
2. Copy `.env.example` to `.env.local` and set `CMC_API_KEY` to your own key.
3. Run `npm run dev`.
4. Open the local URL printed by Vercel.

## Deploy
Deploy this folder as the project root on Vercel. Add `CMC_API_KEY` under Project Settings → Environment Variables, then redeploy. Do not put the key in client-side code or commit it.

## Evidence and limitations
The dashboard displays data returned by CoinMarketCap, including the API status timestamp. A successful live request requires a valid CMC API key with access to the quotes endpoint. No live result is claimed until verified against a real response. The 24-hour breadth summary is descriptive only, not investment advice or a trading signal.

## Hackathon submission checklist
- [ ] Public source repository
- [ ] Working deployed demo or screen recording
- [ ] Visible successful CMC API response
- [ ] X post with `#BuildwithCMC` and DoraHacks submission link
- [ ] Select the AI Agents and Automation track

## License
MIT