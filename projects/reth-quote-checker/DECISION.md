# Rocket Pool re-application decision — 28 December 2026

## Outcome

**Do not resubmit the Round 43 Thai Beginner Onboarding Pack unchanged. Do not submit the rETH Quote Check prototype as a Round 44 grant.**

## What was corrected

- Replaced the RAM/storage questionnaire with a read-only calculator prototype.
- Added a live on-chain reference-rate read, explicit venue quote and fee inputs, error handling, source/method notes, Thai usage notes and automated tests.
- Added GitHub Actions CI.
- Archived the original Round 43 draft and recorded its reviewer feedback.

## Why this is still not a fundable Round 44 proposal

- The Round 42 GMC results declined several Thai-adjacent/other-language onboarding packs. Reviewers repeatedly said official documentation already exists, AI translation reduces incremental value, and localization is not a current funding priority.
- Round 43 application GA432612 was declined unanimously, with concerns about low original value, outdated material, a low-value questionnaire and AI-generated presentation.
- Round 44 already contains a proposal by Yazuhi for an rETH Exit Route Calculator that reads protocol rate and collateral, compares DEX execution after fees/slippage/gas, and models partial exit or waiting. This overlaps the core idea of this prototype.
- Rocket Pool's own staking interface already compares protocol and CoW Swap routes for direct staking.

## Safe status

The GitHub PR is retained as a **draft portfolio prototype** and is not a submitted grant application. No new Rocket Pool forum post has been made. No award, approval or payment is claimed.

## What would justify a new application

A future proposal needs a distinct, documented user problem that is not already solved by Rocket Pool's official UI, existing tools, or another active GMC application; evidence of community demand; a working prototype; and acceptance criteria a reviewer can independently reproduce. Without those, do not spend more time on another speculative grant draft.
