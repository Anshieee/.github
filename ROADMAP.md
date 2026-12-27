# IPTO contributor roadmap

[Published versions, changelogs and planned milestones](RELEASES.md) · [Research lists](profile/README.md#research-and-tools-for-ai-labs)

[Open the project board](https://github.com/orgs/ipto-ai/projects/1) · Filter by `horizon:Now`, `horizon:Next` or `horizon:Later`. Use `label:"good first issue"` to find tasks for newcomers.

Our shared milestone is a small delivery an AI lab can evaluate independently. A contributor prepares a permitted example, documents the decision and checks for personal information. The buyer verifies the delivery and compares a policy on unseen cases. Another team should be able to repeat the test, explain where it failed and trace a correction back to the affected examples.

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

Start with the [privacy work](https://github.com/ipto-ai/RL-studio/issues?q=is%3Aissue+label%3A%22PII+scrub%22) and [proposed workplace collectors](https://github.com/ipto-ai/RL-studio/issues?q=is%3Aissue+label%3Acollector). A collector must separate what an agent could see at decision time from what happened afterward. Use fictional records and local review.

Measure what changes when inputs are incomplete, cases repeat or a permission changes. Compare the policy with a simple baseline. Give sellers a preview of exactly what a buyer receives. Test the book's pricing assumptions against primary evidence and document what remains uncertain.

## Later: extend the market experiments

Expand industry exercises, publish additional international case studies and test consent, withdrawal, receipts and settlement in fictional transactions. Real data sharing and payment require separate authorization and review.

## How to participate

Want to help other projects use this work? Follow the [GitHub outreach and integration plan](outreach/README.md).

1. Find a [good first issue](https://github.com/search?q=org%3Aipto-ai+is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22&type=issues). Check existing comments and linked pull requests.
2. Describe your approach on the issue. Follow the repository's contribution guide.
3. Use fictional inputs or public sources. Keep personal records, private links, device paths and session details out of screenshots and logs.
4. Open a focused pull request with the issue link and your test results or evidence. Cross-project proposals belong in [Discussions](https://github.com/orgs/ipto-ai/discussions).

Maintainers: check new issues for a clear outcome, a way to reproduce it and a place on the project. Move active work to **In Progress**, and close issues when their acceptance checks pass. Priorities are planning guidance; there are no promised delivery dates.
