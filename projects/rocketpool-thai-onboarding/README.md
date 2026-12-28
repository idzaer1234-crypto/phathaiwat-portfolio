# Rocket Pool Thai Beginner Pack

Independent, AI-assisted Thai/English learning material for people in Thailand who want to understand Rocket Pool before deciding whether to stake ETH or operate a node.

This is community documentation, not an official Rocket Pool product, financial advice, or a node-operator certification.

## Contents
- [Thai guide](GUIDE_TH.md)
- [English guide](GUIDE_EN.md)
- [Readiness checklist](CHECKLIST.md)
- [Official references](SOURCES.md)
- [Archived Round 43 application (declined; historical only)](GRANT_CONCEPT.md)
- [Offline learning questionnaire](validator_check.py)

## Use
Read the guides and checklist without connecting a wallet, depositing funds, or sending transactions.

Optional local questionnaire:
```sh
python3 validator_check.py
```

Run automated tests:
```sh
python3 -m unittest -v
```

The questionnaire only records what a reader knows or has checked. It does not decide whether hardware, capital, or a person is eligible or suitable to run a node.

## Accuracy policy
- Link to official Rocket Pool documentation for changing requirements.
- Do not hard-code hardware or collateral requirements into the tool.
- Distinguish liquid staking with rETH from operating a validator.
- State uncertainty and limitations; never imply first-hand node operation.
- No X/Twitter account, wallet connection, deposit, or transaction is required to read or test this project.

## License
MIT.
