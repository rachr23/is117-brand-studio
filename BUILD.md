# Build A/B — UNFORM

## Versions

- [Version A — bag-first](https://rachr23.github.io/is117-brand-studio/build-a.html)
- [Version B — direct checkout](https://rachr23.github.io/is117-brand-studio/build-b.html)
- [Repository](https://github.com/rachr23/is117-brand-studio)
- [Plan](PLAN.md)
- [Peer feedback issue #8](https://github.com/rachr23/is117-brand-studio/issues/8)

The live URLs require successful deployment. Both versions use the same white T-shirt, branding, sample $28 price, and shared script. A reviews a bag first; B goes directly to checkout.

## Setup

With Node 22.16+ or 24+, run `npm ci` and `npm run preview`, then open `/build-a.html` and `/build-b.html` locally.

GitHub Pages uses browser localStorage for demo order history, separately for each version. This is **not** SQLite: the server-side SQLite plan remains unimplemented. No money is collected, and fake names and emails are not saved.

## Checks awaiting execution

- Select M: expected size M in review.
- Select quantity 2: expected total $56.00.
- Submit without size: expected rejection.
- Submit quantity 0: expected rejection.
- Submit invalid email: expected rejection.
- Submit valid fake data: expected confirmation reference and total.
- Reload using the same browser: expected reference and total in history.

Actual results: pending browser verification.

Version A demo reference and total: pending.

Version B demo reference and total: pending.

## Peer review and launch decision

Ask a classmate to buy two medium white tees in both versions without coaching, then document hesitation, completion, and preference in [issue #8](https://github.com/rachr23/is117-brand-studio/issues/8). Retest and launch choice are pending genuine feedback. Version B is an AI proposal, not a verified preference.

## AI assistance

AI drafted this checkout implementation and record. Browser checks, classmate observations, and learner decisions must be documented after they occur.
