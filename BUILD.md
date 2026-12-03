# Build A/B — UNFORM

## Versions

- [Version A — bag-first](https://rachr23.github.io/is117-brand-studio/build-a.html)
- [Version B — direct checkout](https://rachr23.github.io/is117-brand-studio/build-b.html)
- [Repository](https://github.com/rachr23/is117-brand-studio)
- [Plan](PLAN.md)
- [Peer feedback issue #8](https://github.com/rachr23/is117-brand-studio/issues/8)

Both live URLs were opened successfully by the student. Both versions use the same white T-shirt, branding, sample $28 price, and shared script. A reviews a bag first; B goes directly to checkout.

## Setup

With Node 22.16+ or 24+, run `npm ci` and `npm run preview`, then open `/build-a.html` and `/build-b.html` locally.

GitHub Pages uses browser localStorage for demo order history, separately for each version. This is **not** SQLite: the server-side SQLite plan remains unimplemented. No money is collected, and fake names and emails are not saved.

## Browser checks

- Select M: expected size M in review.
- Select quantity 2: expected total $56.00.
- Submit without size: expected rejection.
- Submit quantity 0: expected rejection.
- Submit invalid email: expected rejection.
- Submit valid fake data: expected confirmation reference and total.
- Reload using the same browser: expected reference and total in history.

Student reported that the browser testing checklist worked in both versions, including size selection, quantity validation, $56 total for two shirts, demo checkout, and order history after reload. Invalid-email testing was not separately confirmed.

Version A demo reference: not yet transcribed from browser history. Expected total for two shirts: $56.00.

Version B demo reference: not yet transcribed from browser history. Expected total for two shirts: $56.00.

## Peer review and launch decision

Ask a classmate to buy two medium white tees in both versions without coaching, then document hesitation, completion, and preference in [issue #8](https://github.com/rachr23/is117-brand-studio/issues/8). Classmate response is still pending as of December 2, 2026. No peer observations or retest results are available. Keep the issue open and contact Professor Williams if feedback remains unavailable.

Provisional launch recommendation: Version B, because a single-product store can reduce checkout steps while retaining size, quantity, and order review. This is a design rationale, not a peer-tested conclusion; the student must confirm the final choice.

## AI assistance

AI drafted this checkout implementation and record. GitHub automated checks passed before merge, and the student reported successful browser checks. Peer observations and final learner decisions remain outstanding.
