# Improve — UNFORM

## Project links
- [Version A — bag-first](https://rachr23.github.io/is117-brand-studio/build-a.html)
- [Version B — direct checkout](https://rachr23.github.io/is117-brand-studio/build-b.html)
- [Repository](https://github.com/rachr23/is117-brand-studio)
- [Build record](BUILD.md)
- [Plan and user stories](PLAN.md)
- [Peer testing issue #8](https://github.com/rachr23/is117-brand-studio/issues/8)
- [Build implementation PR #9](https://github.com/rachr23/is117-brand-studio/pull/9)

## Launch decision
Proposed choice: Version B, subject to student confirmation. UNFORM sells one oversized white tee, so direct checkout removes an extra bag step while retaining size, quantity, total and order review. Both versions retain the postmodernist brand identity and disclose that checkout is simulated.

## Feedback decisions
- [Issue #5](https://github.com/rachr23/is117-brand-studio/issues/5): accept the styling suggestion because it helps customers imagine wearing the product. Both A/B source files already contain a wide-leg jeans styling suggestion. This is earlier work, not a newly observed checkout improvement.
- [Issue #4](https://github.com/rachr23/is117-brand-studio/issues/4): verify the storefront README link and correct it if necessary.
- Issue #8: no reviewer comments were present when reviewed on December 7. Investigate actual checkout hesitation before choosing the new fix. Do not close the issue until the reviewer retries.

## Peer test and improvement
Ask the reviewer to explain the offer, select M and quantity 2, submit a demo order using fake details, record the reference and $56.00 total, reload and locate the same order without coaching. Swap roles. Record the observed difficulty in issue #8, implement a meaningful fix referencing that issue, and ask the same reviewer to retry.
- Initial observation: pending.
- New fix and commit/PR: pending actual feedback.
- Same reviewer retry and outcome: pending.

## Checks
Earlier BUILD.md records student-reported size selection, quantity validation, $56 total, demo checkout and history after reload in both versions. These are prior checks, not new Improve results.
- Source inspection confirms both versions contain size and quantity controls, demo checkout, an order history link and a shared persistence script.
- Phone layout and all links: repeat manually; current live URLs could not be independently opened by the assistant.
- User stories: repeat product understanding, size/quantity selection, checkout and order retrieval against PLAN.md.
- Record actual order reference and total before and after reload: pending.
- Persistence uses localStorage in the same browser, separately by version; SQLite is not implemented in these A/B pages.

## AI Assistance

I used AI to help review previous GitHub feedback, organize my Improve record, and evaluate potential improvements to my website. I chose Version B because its direct checkout provides a simpler shopping experience for a single-product store. Once I receive my classmate's feedback, I will determine which changes are necessary and verify that the improvements work as intended through browser testing and peer retesting.
