# Phathai Evidence Miner

A small, evidence-first crypto market dashboard built for the DoraHacks **Build with CMC: API Hackathon — Round 2**.

**Track:** AI Agents and Automation  
**CMC endpoint:** `GET /v1/cryptocurrency/quotes/latest`  
**Assets:** BTC, ETH, BNB, SOL, XRP, ADA (USD)

## What it does

- Retrieves live quotes from CoinMarketCap through a server-side API proxy.
- Displays price, 24-hour percentage change, and market capitalization.
- Summarizes the number of tracked assets with a positive 24-hour change.
- Shows the upstream API timestamp and explicit error states; it never substitutes fabricated prices.
- Keeps the CMC API key on the server. It is never sent to the browser or committed to source control.

## What the CMC API makes possible

The Quotes Latest endpoint supplies the current USD price, 24-hour percentage change, and market cap used by the dashboard. These fields make it possible to present a compact, comparable market snapshot and a transparent breadth summary without collecting wallet credentials or enabling trades.

## API friction and limitations

A valid campaign-issued CMC API key must be configured as a server environment variable. The key must not be shared or committed. Until the environment variable is configured, the API route intentionally returns HTTP 503 rather than displaying sample data. The breadth summary is descriptive only, not a prediction or investment recommendation.

## Run locally

1. Use Node.js 20 or newer.
2. Install the Vercel CLI.
3. Copy `.env.example` to `.env.local` and set `CMC_API_KEY` to your own key.
4. Run `npm run dev`.
5. Open the local URL printed by Vercel.

Run the automated checks with `npm test`.

## Deploy

Deploy this folder as the project root on Vercel. Add `CMC_API_KEY` under Project Settings → Environment Variables for Production and Preview, then redeploy. Do not put the key in client-side code or commit it.

## Hackathon submission checklist

- [ ] Public source repository
- [ ] Working deployed demo or short screen recording
- [ ] Visible evidence of a real CMC API call (code and response)
- [ ] Name the CMC endpoint used: `/v1/cryptocurrency/quotes/latest`
- [ ] Select the AI Agents and Automation track
- [ ] X post with `#BuildwithCMC`, the DoraHacks submission link, and demo video; paste the post URL into the submission form

## License

MIT
