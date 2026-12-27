# GitHub outreach and integrations

**Goal:** make it easy for a lab or independent contributor to reproduce one useful result, find a problem and improve the work. Each target below has an issue in an IPTO repository. The links are proposed routes, not endorsements or completed submissions.

## First three contributions

1. **Prove a delivery.** Test one synthetic phone export in [DMT CLI](https://github.com/ipto-ai/dmt-cli/issues/33) and compare its verification result with an independent client. Preserve a renamed match and a changed-file failure.
2. **Prove a decision.** Use a fictional case to compare [RL-studio and an independent evaluator](https://github.com/ipto-ai/RL-studio/issues/94). Document the rubric, prior exposure, failures and test results. Public samples are useful demonstrations; reserve separate unseen tasks for any real performance claim.
3. **Explain the economics.** Reproduce the [book's buyer calculation](https://github.com/ipto-ai/the-data-merchants/issues/41) and show how rejecting repeated scenarios changes the cost per usable task.

## Where to contribute

| Track | First checks | Listings and longer-term integrations |
|---|---|---|
| [Desktop, mobile and agent tools](dmt.md) | PWABuilder, MCP Inspector, offline browser tests | WinGet, AppImage, Awesome PWA, MCP Registry; signing, packaging and eligibility gates apply |
| [RL-studio](rl-studio.md) | Agent Skills validation, grading parity, reproducible reset | Awesome RL, Gymnasium, Inspect Evals, Verifiers, Harbor and dataset cards |
| [RLPack](https://github.com/ipto-ai/rlpack/blob/main/docs/readiness.md) | Independent replay, size and throughput comparisons, two-machine receipt | [Adapter proposals](https://github.com/ipto-ai/rlpack/issues/14) and [upstream submissions](https://github.com/ipto-ai/rlpack/issues/26) remain on hold until the evidence review passes |
| [The Data Merchants](book.md) | Repeatable calculations, citations and rights audit | Zenodo, Free Programming Books and specialist reading lists where eligible |

## When to contact another project

Before posting, read the current contribution rules and search existing issues, discussions and pull requests. Record the check date, version tested, expected outcome and actual result on the IPTO issue. Disclose your connection to IPTO.

- **Listing:** use the directory's documented submission route only when all conditions are met. Respect human-only reviews. A project using a framework does not automatically qualify for that framework's directory.
- **Interoperability failure:** isolate it with the smallest neutral example and supported versions. Fix defects in our code here. If the failure remains upstream, submit the reproduction through its preferred channel. Include a failing test when permitted.
- **New capability:** describe the general use case, tradeoffs and maintenance commitment. Start a discussion if requested. Wait for maintainer guidance before a large PR.
- **No fit:** record the blocker and stop. Do not open promotional issues, cross-post the same pitch, contact unrelated maintainers or make participation conditional on a backlink.

Never attach customer exports, private project configurations, personal records, secret values or held-out answers. Link the upstream response on the originating issue. Credit the person who reported the problem and the person who fixed it separately.

## Review

At each release, record independent reproductions, accepted listings, upstream fixes and the failures still open. Prioritize work that lets another team verify a result. Count a listing only after the maintainer accepts it.
