# Rocket Pool: a beginner's guide

> Independent community learning material. Not official Rocket Pool documentation or financial advice. Reviewed against the official references listed in [SOURCES.md] on 4 December 2026.

## 1. What Rocket Pool does

Rocket Pool is a decentralized liquid-staking protocol for Ethereum. It provides ways to participate in Ethereum staking, including holding its liquid-staking token, rETH, and operating node infrastructure. Read the official [Liquid Staking Overview](https://docs.rocketpool.net/liquid-staking/overview).

## 2. Holding rETH is not the same as running a node

**Holding rETH (liquid staking):**
- A user may obtain rETH through Rocket Pool's supported staking route or by acquiring it through a supported market.
- rETH is non-rebasing: the token balance does not automatically increase. Its value relative to ETH is designed to appreciate as staking rewards accrue, subject to protocol performance and market conditions.
- Holding rETH does not make the holder an Ethereum validator or a Rocket Pool node operator.
- The market price can differ from the protocol exchange rate. Liquidity, smart-contract, network-fee and market risks remain.

**Operating a Rocket Pool node:**
- The operator runs node software and validator infrastructure and takes on ongoing technical responsibilities.
- Requirements, bond/collateral rules and supported configurations can change. Check the current official node guides before estimating costs or making any commitment.
- Operators are responsible for secure key management, backups, uptime, monitoring, maintenance and upgrades.

## 3. Before considering node operation

Read the current official material in this order:
1. [A Node Operator's Responsibilities](https://docs.rocketpool.net/node-staking/responsibilities)
2. [Create a Megapool Validator](https://docs.rocketpool.net/node-staking/megapools/create-megapool-validator)
3. [Installing a Rocket Pool Node](https://docs.rocketpool.net/node-staking/docker)
4. [Choosing Ethereum Clients](https://docs.rocketpool.net/node-staking/eth-clients)
5. [Backing Up Your Node](https://docs.rocketpool.net/node-staking/backups)

**Important:** new operators should follow the current Megapool workflow. The legacy minipool creation path is not available for new deposits. Do not rely on old forum posts, screenshots, or fixed figures copied into third-party guides. Confirm current collateral, RPL requirements, hardware, software versions, network fees and operating costs directly in official documentation.

## 4. Risks to understand

- **Validator and uptime risk:** incorrect configuration, missed duties or downtime may result in penalties; serious validator mistakes can have larger consequences.
- **Key and operational risk:** loss or exposure of node/validator keys can cause loss of control or funds. Backups and recovery procedures are essential.
- **Smart-contract and protocol risk:** audits reduce some risks but do not eliminate bugs, exploits or protocol failures.
- **Market and liquidity risk:** rETH can trade below or above its protocol exchange rate; ETH and RPL prices can move sharply.
- **Cost risk:** hardware, electricity, internet, transaction fees, collateral and maintenance can change. Do not assume staking rewards will cover costs.

## 5. Safe next steps

1. Learn the difference between rETH and node operation.
2. Read the official documentation linked above and note its current update/version information.
3. Estimate costs using current official requirements and your own local electricity/internet prices.
4. Understand key custody, backup and recovery before considering any node setup.
5. Do not connect a wallet or send funds merely to read these guides.

## Scope and limitations

This pack is an introductory navigation aid, not a full translation of Rocket Pool documentation. It does not test a live node, inspect a wallet, calculate profitability, or certify hardware. The author has not operated a Rocket Pool node; the content is AI-assisted and must be checked against official sources before operational use.
