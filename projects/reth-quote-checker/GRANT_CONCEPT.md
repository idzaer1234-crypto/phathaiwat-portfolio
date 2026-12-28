# WITHDRAWN — do not submit this Round 44 grant draft

The rETH Quote Check prototype was built and tested, but the proposed Round 44 application is **not recommended for submission** because a pre-submission duplication review found that its core function overlaps with existing Rocket Pool tooling and a competing Round 44 application.

## Evidence behind the decision

1. **Round 44 already contains a closely matching proposal:** "rETH Exit Route Calculator" by Yazuhi, which proposes reading `getExchangeRate()` and `getTotalCollateral()`, comparing protocol redemption with DEX quotes after fees/slippage/gas, and modelling partial exit or waiting. This is substantially broader than this prototype and directly overlaps its core purpose.
   - Round 44 grant thread: https://dao.rocketpool.net/t/round-44-gmc-call-for-grant-applications-deadline-is-january-7/4216
2. **Rocket Pool's own staking interface already compares routes** for direct staking and shows the better route when available.
   - Official guide: https://docs.rocketpool.net/en/liquid-staking/via-rp.html
3. **Round 43 already had a read-only rETH Mint Access prototype** with on-chain exchange-rate and deposit readiness information, and it described its test coverage and live data.
   - Round 43 grant thread: https://dao.rocketpool.net/t/round-43-gmc-call-for-grant-applications-deadline-is-december-7/4154
4. **The original translation/onboarding concept has a repeated rejection pattern.** Round 42 results show several language/onboarding packs declined because official docs already existed, translation was not considered a current funding priority, and AI translation reduced the incremental value. Round 43 application GA432612 was then declined unanimously with similar concerns.
   - Round 42 results: https://dao.rocketpool.net/t/round-42-october-7-november-7-grants-bounties-retrospective-awards-results/4181
   - Round 43 result/application: https://dao.rocketpool.net/t/round-43-gmc-call-for-grant-applications-deadline-is-december-7/4154

## Decision

Keep the prototype as an open-source portfolio experiment and learning artifact. Do not claim that it is unique, needed by the GMC, accepted, or submitted. Do not submit the Round 44 proposal unless a materially different unmet need is established with evidence and community feedback.

The prototype itself is not a grant deliverable and no funding is claimed.
