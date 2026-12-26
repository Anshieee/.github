<div align="center">
  <h1>IPTO</h1>
  <p><strong>A data network for people, organizations and AI.</strong></p>
  <p>Contribute data on your terms. Find data you have permission to use. Trace each result to its source.</p>
  <p>
    <a href="https://www.ipto.ai">Explore IPTO</a> ·
    <a href="https://github.com/orgs/ipto-ai/projects/1">Contributor roadmap</a> ·
    <a href="https://docs.ipto.ai">Developer docs</a> ·
    <a href="https://admin.ipto.ai">Console</a> ·
    <a href="https://github.com/orgs/ipto-ai/discussions">Discussions</a>
  </p>
</div>

## What moves through the network?

Some of the most useful data lives in field notebooks, research archives and specialist collections. The people who collected it often want to share it with a specific audience, for a specific purpose, at a price they choose.

**IPTO connects those contributors with people, applications and AI agents that need access.** Contributors set terms. Buyers can see what access costs. Developers can build applications that show where an answer came from and keep a record of how the data was used.

### From a field observation to a licensed answer

Imagine a research team studying coastal change. The team has years of readings, photographs and field notes. A planner needs to know how often the water exceeded a particular level at one station.

1. **Collect and assess.** The team brings observations together on its own devices and checks for gaps or duplicate measurements.
2. **Choose what to share.** The team can license the readings while keeping photographs and private notes out of the dataset.
3. **Set access and price.** The publisher decides who can query the data and what a retrieval costs.
4. **Use and cite.** An authorized application can retrieve relevant evidence, show the source and record the cost. The publisher can track usage and earnings.

## Where to start

| Your goal | Start here |
| --- | --- |
| **Contribute a collection** | Explore [publishing and pricing](https://www.ipto.ai/articles/monetize-dataset-mcp), then manage access in the [console](https://admin.ipto.ai). |
| **Use licensed data** | Review access terms and pricing. Learn how [provenance](https://www.ipto.ai/articles/data-provenance-ai-agents) connects a result to the underlying evidence. |
| **Build an application or agent** | [Retrieve authorized data](https://docs.ipto.ai) and show users where it came from and what it cost. |
| **Check local files with an agent** | [Ask your assistant](https://github.com/ipto-ai/dmt-cli#install) to check whether a delivery matches the agreed offer. |
| **Train on approved examples** | [RL-studio](https://github.com/ipto-ai/RL-studio) helps you turn labeled data into practice tasks and test how well an agent handles new examples. |
| **Help shape the network** | Join [GitHub Discussions](https://github.com/orgs/ipto-ai/discussions). Tell us what you collect, what you need to know or which permissions matter to you. |

## DMT for desktop, mobile and the command line

All three **alpha** tools use the same offer format. You can draft an offer on your phone, review it on desktop and verify the delivered file from a script.

![dmt desktop assessing a synthetic coastal temperature dataset](https://raw.githubusercontent.com/ipto-ai/.github/main/profile/dmt-library.png)

- **[dmt](https://github.com/ipto-ai/dmt)** helps you collect files from your devices, spot missing or duplicate records and decide what to license.
- **[dmt-mobile](https://github.com/ipto-ai/dmt-mobile)** lets you write notes, draft offers and verify deliveries on your phone, even offline. [Open the phone app](https://ipto-ai.github.io/dmt-mobile/).
- **[dmt-cli](https://github.com/ipto-ai/dmt-cli)** lets your assistant check data quality, prepare offers and flag changed deliveries without uploading your files. [Get started](https://github.com/ipto-ai/dmt-cli/releases).

### Try a delivery check

With `dmt-cli` on your PATH, run this from the extracted native package or [CLI repository](https://github.com/ipto-ai/dmt-cli):

```sh
dmt-cli verify examples/observations-offer.json examples/observations.csv
```

The sample returns `{"matches":true,"reason":"match"}`. This confirms that the file fingerprint, size and table statistics agree with the offer. Check seller identity and usage rights separately.

**Saving a file or drafting an offer does not publish it.** The desktop owner approves each paired upload. Contributors share offers directly and arrange payment and delivery independently. Network publishing and metered queries use the IPTO console and developer interfaces.

## Learn how decisions improve

**[RL-studio](https://github.com/ipto-ai/RL-studio)** lets you practice 240 fictional decisions in medical administration, finance, creative work, organizational operations and software engineering. Decide whether to roll back a release or hold an invoice, see the evidence behind the suggested response and compare a policy on unseen cases. You can also verify a DMT delivery before using approved examples for training.

**[The Data Merchants](https://github.com/ipto-ai/the-data-merchants)** follows the money behind a second use of information. Who buys the records? How are prices set? What happens when a buyer wants to train a model? [Read the 61-page first edition](https://github.com/ipto-ai/the-data-merchants/releases/download/v1.0.0/the-data-merchants.pdf).

## Contribute

Use the [public project board](https://github.com/orgs/ipto-ai/projects/1) to find work across all five repositories. Filter by `horizon:Now` for current priorities or [see one starting task for each project](https://github.com/ipto-ai/.github/blob/main/ROADMAP.md).

The four software projects are MIT licensed. The book is available under CC BY 4.0. Pick a [good first issue](https://github.com/search?q=org%3Aipto-ai+is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22&type=issues) or share a use case in [Discussions](https://github.com/orgs/ipto-ai/discussions).

## What we believe

People who create useful data should have a say in who uses it, understand how it is used and share in the value it creates. People relying on data should be able to trace it back to the source.

[The Human Data Rights Movement](https://www.ipto.ai/articles/human-data-rights-movement) · [Articles](https://www.ipto.ai/articles) · [Partnerships and contact](https://www.ipto.ai)
