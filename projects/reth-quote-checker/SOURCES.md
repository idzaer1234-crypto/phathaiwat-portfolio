# Sources

Verified 28 December 2026.

1. Rocket Pool official contract registry: https://docs.rocketpool.net/en/protocol/contracts-integrations
   - Lists Ethereum mainnet rETH contract: `0xae78736Cd615f374D3085123A210448E74Fc6393`.
2. Rocket Pool official rETH staking overview: https://docs.rocketpool.net/liquid-staking/overview
   - Explains the rETH:ETH exchange rate and that the rate is updated approximately every 24 hours.
3. Rocket Pool official direct staking guide: https://docs.rocketpool.net/liquid-staking/via-rp.html
   - Lists the mainnet rETH token contract and staking route context.
4. Rocket Pool verified contract source: https://github.com/rocket-pool/rocketpool/blob/master/contracts/contract/token/RocketTokenRETH.sol
   - Defines `getExchangeRate()` as returning the ETH backing amount for 1 rETH.
5. Rocket Pool Round 44 grant call: https://dao.rocketpool.net/t/round-44-gmc-call-for-grant-applications-deadline-is-january-7/4216
   - Defines GMC goals, evaluation rubric, application template and submission deadline.
6. Rocket Pool Round 43 grant call: https://dao.rocketpool.net/t/round-43-gmc-call-for-grant-applications-deadline-is-december-7/4154
   - Historical application round; closed.

The market quote is deliberately supplied by the user from the venue they are evaluating. The app does not call an aggregator or claim a global market price.
