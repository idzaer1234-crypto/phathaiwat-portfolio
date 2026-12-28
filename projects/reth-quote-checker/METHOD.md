# Method and acceptance checks

## Inputs

- On-chain protocol reference rate: fetched from Ethereum mainnet using `eth_call` against the verified Rocket Pool rETH token contract.
- Market quote: entered manually by the user as ETH per rETH for a specific venue and trade size.
- Trade size: rETH amount.
- Fees: proportional basis points and optional fixed ETH fee.

## Why the two rates are not interchangeable

The contract's `getExchangeRate()` reports the ETH backing value for one rETH. It is not an executable exchange quote and does not guarantee immediate redemption. A market quote reflects a venue, route, liquidity and trade size at a particular moment. The comparison must label these separately.

## Acceptance criteria

1. Contract address matches Rocket Pool's official contract registry.
2. Function selector for `getExchangeRate()` is `0xe6aa216c`; returned uint256 is interpreted as 18-decimal fixed point.
3. UI reports Ethereum mainnet, block number, read time and data source.
4. UI has no wallet provider, transaction method, signing request or private-key input.
5. RPC failure produces a visible error and never silently uses an old rate.
6. User-entered market quote is clearly identified as venue- and size-specific.
7. Fee arithmetic and edge cases pass automated unit tests.
8. Worked example is labelled illustrative, not live market data.

## Out of scope

- No claim of guaranteed redemption, guaranteed market execution, profit or suitability.
- No fixed hardware requirements, node eligibility scoring or investment recommendation.
- No collection of wallet addresses or user data.
