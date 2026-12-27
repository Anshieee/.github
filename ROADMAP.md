# IPTO contributor roadmap

[Published versions, changelogs and planned milestones](RELEASES.md) · [Research lists](profile/README.md#research-and-tools-for-ai-labs)

[Open the project board](https://github.com/orgs/ipto-ai/projects/1) · Filter by `horizon:Now`, `horizon:Next` or `horizon:Later`. Use `label:"good first issue"` to find tasks for newcomers.

Our shared milestone is a small delivery an AI lab can evaluate independently. A contributor prepares a permitted example, documents the decision and checks for personal information. The buyer verifies the delivery and compares a policy on unseen cases. Another team should be able to repeat the test, explain where it failed and trace a correction back to the affected examples.

## One delivery across 11 projects

**Start with the [cross-project tracker](https://github.com/ipto-ai/.github/issues/10).** The [finance exercise](https://github.com/ipto-ai/rlpack/tree/main/bench#generation-and-replay) already restores 432 decisions from a 1,796-byte signed shard and reproduces the original policy result. The next test is whether a second team can review permission, verify the transfer and explain the result independently. These tickets describe work still to do.

| Project | Contributor task | Evidence the next person needs |
|---|---|---|
| IPTO organization | [Coordinate a reproducible delivery](https://github.com/ipto-ai/.github/issues/10) | Versions, commands, expected failures and a [correction exercise](https://github.com/ipto-ai/.github/issues/6) |
| DMT Mobile | [Check the receipt offline](https://github.com/ipto-ai/dmt-mobile/issues/65) | A match, renamed match and mismatch on two phone platforms |
| DMT desktop | [Review terms before paired delivery](https://github.com/ipto-ai/dmt/issues/80) | A visible scope, explicit owner approval and a cancellation path |
| DMT CLI | [Compare agent and terminal verdicts](https://github.com/ipto-ai/dmt-cli/issues/46) | The same decision on a fixed snapshot without exposing private records |
| RL-studio | [Replay the finance trace in CI](https://github.com/ipto-ai/RL-studio/issues/96) | Exact inputs, held-out scores and rejected controls |
| RLPack | [Compare storage and verification costs](https://github.com/ipto-ai/rlpack/issues/6) | Typed equality, bytes, latency and memory across workloads |
| The Data Merchants | [Calculate the buyer’s costs](https://github.com/ipto-ai/the-data-merchants/issues/43) | A worksheet separating transfer savings from model impact |
| Awesome RL Environments | [Explain time limits](https://github.com/ipto-ai/awesome-rl-environments/issues/3) | A task where truncation and termination change returns |
| Awesome Human Feedback | [Calibrate the reward rubric](https://github.com/ipto-ai/awesome-human-feedback/issues/3) | Two judgments and the rationale for resolving a disagreement |
| Awesome Agent Evaluation | [Measure paired regressions](https://github.com/ipto-ai/awesome-agent-evaluation/issues/4) | Wins, losses and unchanged outcomes against a baseline |
| Awesome AI Data Provenance | [Trace a permission or correction](https://github.com/ipto-ai/awesome-ai-data-provenance/issues/3) | Affected data versions, training runs and the action required |

## Now: prove the handoffs

| Where to work | Start with | Evidence to contribute |
|---|---|---|
| [Desktop](https://github.com/ipto-ai/dmt/issues) | [Explain delivery mismatches](https://github.com/ipto-ai/dmt/issues/22) | A correctly transferred file with inaccurate statistics and a file with one changed byte |
| [Mobile](https://github.com/ipto-ai/dmt-mobile/issues) | [iPhone](https://github.com/ipto-ai/dmt-mobile/issues/58) or [Android](https://github.com/ipto-ai/dmt-mobile/issues/59) | A physical-device walkthrough from offline launch to verified download |
| [Agent workflows](https://github.com/ipto-ai/dmt-cli/issues) | [Test a phone delivery](https://github.com/ipto-ai/dmt-cli/issues/33) | A repeatable check that runs on an exported phone sample |
| [RL-studio](https://github.com/ipto-ai/RL-studio/issues) | [Keep related observations together](https://github.com/ipto-ai/RL-studio/issues/3) | A split that prevents the same fictional customer appearing in training and evaluation |
| [RLPack](https://github.com/ipto-ai/rlpack/issues) | [Test a signed transfer](https://github.com/ipto-ai/rlpack/issues/1) | A verified delivery across two physical machines and refusal of a mismatched peer |
| [The Data Merchants](https://github.com/ipto-ai/the-data-merchants/issues) | [Reproduce a buyer's comparison](https://github.com/ipto-ai/the-data-merchants/issues/1) | Show which model failure would justify buying an expert example, a grader or a simulation |

## Next: compare outcomes

Use the measurements for [dense rewards](https://github.com/ipto-ai/rlpack/issues/7) and [unique prompts](https://github.com/ipto-ai/rlpack/issues/8) to guide [random episode reads](https://github.com/ipto-ai/rlpack/issues/9). Confirm [training equivalence](https://github.com/ipto-ai/rlpack/issues/11) on [independent workloads](https://github.com/ipto-ai/rlpack/issues/12) before recommending a use case. Track [independent review](https://github.com/ipto-ai/rlpack/issues/13) and [multi-shard corrections](https://github.com/ipto-ai/rlpack/issues/4) separately.

Start with the [privacy work](https://github.com/ipto-ai/RL-studio/issues?q=is%3Aissue+label%3A%22PII+scrub%22) and [proposed workplace collectors](https://github.com/ipto-ai/RL-studio/issues?q=is%3Aissue+label%3Acollector). A collector must separate what an agent could see at decision time from what happened afterward. Use fictional records and local review.

Measure what changes when inputs are incomplete, cases repeat or a permission changes. Compare the policy with a simple baseline. Give sellers a preview of exactly what a buyer receives. Test the book's pricing assumptions against primary evidence and document what remains uncertain.

## Later: extend the market experiments

The [adapter backlog](https://github.com/ipto-ai/rlpack/blob/main/docs/readiness.md#integration-sequence-once-the-evidence-supports-it) covers generation, training, analytics and distribution. Broad implementation and upstream submissions wait for an explicit [workload-by-workload decision](https://github.com/ipto-ai/rlpack/issues/14). No external partnership is implied.

Expand industry exercises, publish additional international case studies and test consent, withdrawal, receipts and settlement in fictional transactions. Real data sharing and payment require separate authorization and review.

## How to participate

Want to help other projects use this work? Follow the [GitHub outreach and integration plan](outreach/README.md).

1. Find a [good first issue](https://github.com/search?q=org%3Aipto-ai+is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22&type=issues). Check existing comments and linked pull requests.
2. Describe your approach on the issue. Follow the repository's contribution guide.
3. Use fictional inputs or public sources. Keep personal records, private links, device paths and session details out of screenshots and logs.
4. Open a focused pull request with the issue link and your test results or evidence. Cross-project proposals belong in [Discussions](https://github.com/orgs/ipto-ai/discussions).

Maintainers: check new issues for a clear outcome, a way to reproduce it and a place on the project. Move active work to **In Progress**, and close issues when their acceptance checks pass. Priorities are planning guidance; there are no promised delivery dates.

Run `node scripts/check-roadmap.mjs` from this repository with Node 22+ and an authenticated GitHub CLI with project read access. It checks each public repository’s board link and README, the roadmap’s issue links and every open issue’s membership, horizon and status. Use `node scripts/check-releases.mjs` for the separate release and milestone check.
