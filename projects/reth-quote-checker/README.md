# rETH Quote Check — portfolio prototype, not a grant submission

> **Grant status: withdrawn / not submitted.** A pre-submission review found direct overlap with a Round 44 rETH Exit Route Calculator proposal and existing Rocket Pool route-comparison functionality. See [the decision record](DECISION.md). Keep this as a learning/portfolio prototype only; do not represent it as a differentiated GMC funding proposal.


A small, read-only comparison tool for people evaluating an rETH market quote. It reads Rocket Pool's on-chain rETH backing rate from Ethereum mainnet, then compares that reference value with a market quote entered by the user, after estimated fees.

## Why this is different from a translation guide

The Round 43 Thai Beginner Onboarding Pack was declined. Reviewers said a translation/navigation guide did not add enough protocol-specific value, the work lacked original figures, and the RAM/storage questionnaire did not provide useful analysis. This tool changes the deliverable: it performs a reproducible calculation against a live on-chain reference rate and a user-supplied executable market quote.

## Run

Open `index.html` in a modern browser with internet access. The browser calls the public Ethereum JSON-RPC endpoint `https://ethereum-rpc.publicnode.com` and reads `getExchangeRate()` from Rocket Pool's official mainnet rETH contract. No wallet connection, API key, account, deposit or transaction is required.

Run the calculation tests with Node.js 20+:

```sh
node --test calc.test.mjs
```

## Calculation

- Protocol reference value (ETH) = rETH amount × on-chain `getExchangeRate()`.
- Market gross proceeds (ETH) = rETH amount × market quote (ETH/rETH).
- Proportional fee (ETH) = market gross proceeds × fee basis points ÷ 10,000.
- Market net estimate (ETH) = market gross proceeds − proportional fee − fixed fee.
- Net difference (ETH) = market net estimate − protocol reference value.
- Net difference (%) = net difference ÷ protocol reference value × 100.

The market quote must correspond to the user's selected venue and trade size. It is not fetched or represented as a global price. Gas, price impact, slippage, liquidity, route restrictions and withdrawal queue conditions are not fully modelled.

## Evidence and limitations

The tool displays the chain, block number, read time, contract address and rate. If RPC fails, it displays an error and does not substitute a stale cached value. The worked example in the interface is explicitly illustrative and is not current market data.

This is a decision-support calculator, not investment advice, a guaranteed redemption quote, a route aggregator, or a trading interface. It never signs or broadcasts transactions.
