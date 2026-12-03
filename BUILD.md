# Build A/B — UNFORM

## Versions

- [Version A — bag-first](https://rachr23.github.io/is117-brand-studio/build-a.html)
- [Version B — direct checkout](https://rachr23.github.io/is117-brand-studio/build-b.html)
- [Repository](https://github.com/rachr23/is117-brand-studio)
- [Plan](PLAN.md)
- [Peer feedback issue #8](https://github.com/rachr23/is117-brand-studio/issues/8)

Links require successful Pages deployment. Both versions share the existing visual identity, shirt illustration, $28 fictional price and JavaScript checkout logic. A adds a bag review step; B opens checkout directly.

## Setup

Use Node 22.16+ or 24+, run npm ci and npm run preview, then open /build-a.html or /build-b.html at the printed local address. The Pages prototype stores demo order references, size, quantity and total in browser localStorage, separately for each version. No payment or shipment occurs; fake names and emails are not stored. This is not SQLite: the earlier server-side SQLite plan remains unimplemented.

## Checks

| Task | Expected | A actual | B actual |
| --- | --- | --- | --- |
| Select M | M shown in review | Pending | Pending |
| Quantity 2 | $56.00 | Pending | Pending |
| Missing size | Submission blocked | Pending | Pending |
| Quantity 0 | Submission blocked | Pending | Pending |
| Invalid email | Order blocked | Pending | Pending |
| Valid fake details | Reference and $56.00 | Pending | Pending |
| Reload same browser | Reference and total remain | Pending | Pending |

Demo order A reference and total: pending.
Demo order B reference and total: pending.

## Peer review and launch decision

Ask a classmate to buy two medium tees in each version without coaching. Record hesitation, completion and preference in issue #8. Feedback and retest are pending; keep issue open. Launch decision is pending actual evidence. Direct checkout is an AI-proposed hypothesis for a single-product store, not a verified preference.

## AI assistance

AI drafted the shared checkout implementation and this record. Browser checks, peer observations and learner explanation must be recorded after they occur.
