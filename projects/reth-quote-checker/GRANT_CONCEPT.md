# Draft grant application — Round 44

## Name of Grant

rETH Quote Check — on-chain backing-rate and fee-adjusted market quote comparator

### What is the work being proposed?

Build and publish a small, open-source, read-only calculator that helps an rETH holder compare (a) the current ETH backing rate reported by Rocket Pool's official rETH contract and (b) a market quote obtained from a specific venue for a stated trade size, after explicit fee assumptions.

The tool reads `getExchangeRate()` from the official Ethereum mainnet rETH contract. The user enters the venue quote, amount, proportional fee and fixed fee. The tool displays the protocol reference value, gross market quote, estimated fees, net market proceeds and difference. It shows the block number and read time. If the RPC read fails, it does not silently substitute stale data.

This is not a translation grant, a trading bot, a route aggregator, a redemption guarantee or investment advice. It does not connect a wallet or execute transactions.

### Is there any related work this builds off of?

The applicant's earlier Round 43 application GA432612, "Rocket Pool Thai Beginner Onboarding Pack", was declined. The replacement directly addresses reviewer feedback: it replaces generic translation with a working calculation and explicit worked example; removes the RAM/storage questionnaire; removes the outdated minipool workflow from the funded scope; and makes the data source, method, assumptions and limitations inspectable.

Rocket Pool's official staking interface already compares its protocol and CoW Swap routes for direct staking. This proposal does not claim to replace that interface. Its narrower use is to let a holder compare an independently obtained venue quote and explicit fee assumptions for a chosen amount.

### Will the results be entirely open source?

Yes. Source code, tests, method notes and documentation will be published under the MIT License. No paid API, account, wallet connection or hosting subscription is required.

## Benefit

| Group | Benefits |
|---|---|
| Potential rETH holders | A transparent way to understand how the protocol backing reference differs from a venue quote, without connecting a wallet. |
| rETH holders | A reproducible fee-adjusted comparison for a specific quote and amount, with assumptions visible rather than a headline price alone. |
| Potential node operators | N/A; this tool does not assess node setup. |
| Existing node operators | N/A; this tool does not monitor node operations. |
| Community | A small, auditable calculator that can be linked when explaining protocol value versus market execution price. |
| RPL holders | Indirect only; clearer rETH quote interpretation may support informed use of the protocol. No direct RPL feature is claimed. |

### Which other non-RPL protocols, DAOs, projects or individuals benefit?

Ethereum users and third-party venues whose quotes users choose to compare may benefit indirectly. The tool does not promote a particular venue and contains no affiliate links.

## Work

### Who is doing the work?

Phathaiwat Suthat, individual applicant.

### Background and relevant experience

The applicant has published open-source research and software prototypes, including GitHub-based evidence workflows and automated tests. The applicant has not operated a Rocket Pool node and does not claim protocol engineering or node-operator experience. The proposed work is a narrowly scoped read-only web calculator, not protocol modification.

AI tools may assist with drafting or code review, but the applicant is responsible for understanding, testing and verifying the deliverable. The application is submitted by the human applicant, not an AI agent.

### Milestones and deadlines

Delivery within 14 days after award:
1. **M1 — Data and calculation verification (days 1–4):** verify the official contract address and method against Rocket Pool sources; pin calculation formulas; add unit tests and documented assumptions.
2. **M2 — Browser tool and usability (days 5–10):** deliver a responsive static page, fresh on-chain read, block/time display, explicit quote/fee inputs, visible RPC failure state and limitations.
3. **M3 — Release and handover (days 11–14):** publish versioned MIT release, test output, method/source notes, and a short Thai usage note; post delivery links and known limitations to the forum.

### How is the work tested?

Automated tests cover arithmetic, positive and negative differences, fee calculations, invalid numbers, zero/negative inputs and fee boundaries. Manual checks verify the official contract address, ABI selector, chain ID context, block display, RPC failure handling, mobile layout, and absence of wallet or transaction calls. The worked example is recalculated independently and labelled illustrative.

### How will the work be maintained?

The public repository will accept issues and corrections. The applicant will correct reproducible calculation or source-link errors for 30 days after delivery. The tool will show source and read time so users can identify stale information. No promise of a permanent RPC uptime SLA is made.

## Costs

### Acceptance criteria

- Public MIT repository and versioned release.
- Browser tool reads the official mainnet rETH `getExchangeRate()` value without wallet connection or transaction.
- Chain, block number, read time, contract address and data source are visible.
- A user can enter a venue quote, amount and fees and reproduce net proceeds and difference.
- RPC failures are visible; no silent stale fallback.
- Automated unit tests pass and exact test command/output are published.
- Worked example is labelled illustrative; no guaranteed redemption or investment claims.
- Thai quick-start note and English technical method are published.

### Proposed payment schedule

Request: **USD 150 total**, payable after all acceptance criteria are met and the public release is available. No upfront payment, paid API, hosting, hardware, deposit or transaction is required.

### Direct recipient

Applicant's verified Ethereum address: **[insert and verify the same recipient address used for the previous application before posting]**. Do not publish until the applicant confirms the address and network.

### Verification cadence

Each milestone will be linked to public commits. The GMC can inspect the repository, tests, tagged release and browser tool. A final report will include exact commit SHA, test command/output, release tag and known limitations.

### Cost-saving alternatives

Use static HTML/JavaScript, Node's built-in test runner, public Ethereum JSON-RPC and official public documentation. No paid API, database, hosting plan, smart contract deployment or contractor is included.

### Have you already been compensated by the RP protocol in any way for this work?

No Rocket Pool payment for this replacement work is claimed. Confirm against the applicant's records before posting.

## Conflict of Interest

The applicant is not claiming GMC membership. No known GMC member receives a direct financial benefit. No affiliate links or venue commissions are included. The tool is venue-neutral.

## AI-use disclosure

AI tools assisted with drafting and code review. The applicant is responsible for the work, can explain the calculation and source choices, and will personally submit the application and answer reviewer questions. No AI agent or automated system will post the application.
