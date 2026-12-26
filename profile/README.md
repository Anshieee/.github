<div align="center">
  <h1>IPTO</h1>
  <p><strong>A data network for people, organizations and AI.</strong></p>
  <p>Contribute data on your terms. Find data you have permission to use. Trace each result to its source.</p>
  <p>
    <a href="https://www.ipto.ai">Explore IPTO</a> ·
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
| **Build an application or agent** | Use the [API or Model Context Protocol (MCP)](https://docs.ipto.ai) to retrieve authorized data and surface sources and costs in your product. |
| **Check local files with an agent** | [Install DMT CLI](https://github.com/ipto-ai/dmt-cli#install) and connect its [local MCP server](https://github.com/ipto-ai/dmt-cli#mcp-over-stdio) to inspect a file you select. |
| **Help shape the network** | Join [GitHub Discussions](https://github.com/orgs/ipto-ai/discussions). Tell us what you collect, what you need to know or which permissions matter to you. |

## DMT for desktop, mobile and the command line

All three **alpha** tools use the same offer format. You can draft an offer on your phone, review it on desktop and verify the delivered file from a script.

![dmt desktop assessing a synthetic coastal temperature dataset](https://raw.githubusercontent.com/ipto-ai/.github/main/profile/dmt-library.png)

- **[dmt](https://github.com/ipto-ai/dmt)** is the desktop workspace. Inspect files locally, review CSV quality, run an optional local model with Mullama, prepare an offer and verify a delivered file.
- **[dmt-mobile](https://github.com/ipto-ai/dmt-mobile)** works offline after setup. [Open the phone app](https://ipto-ai.github.io/dmt-mobile/) to check files, write notes, draft offers and verify deliveries. To send an item to your desktop, scan its temporary QR code over Tailscale or a trusted local network.
- **[dmt-cli](https://github.com/ipto-ai/dmt-cli)** is a Rust command-line tool for scripts and AI agents. Profile local files, validate or draft offers and verify deliveries with JSON results. [Download a package](https://github.com/ipto-ai/dmt-cli/releases) or [set up the Agent Skill](https://github.com/ipto-ai/dmt-cli#agent-skill).

### Try a delivery check

With `dmt-cli` on your PATH, run this from the extracted native package or [CLI repository](https://github.com/ipto-ai/dmt-cli):

```sh
dmt-cli verify examples/observations-offer.json examples/observations.csv
```

The sample returns `{"matches":true,"reason":"match"}`. This confirms that the file fingerprint, size and table statistics agree with the offer. Check seller identity and usage rights separately.

**Saving a file or drafting an offer does not publish it.** The desktop owner approves each paired upload. Contributors share offers directly and arrange payment and delivery independently. Network publishing and metered queries use the IPTO console and developer interfaces.

All three projects are open source under the MIT license. Pick a [good first issue](https://github.com/search?q=org%3Aipto-ai+is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22&type=issues) or share a use case in [Discussions](https://github.com/orgs/ipto-ai/discussions).

## What we believe

People who create useful data should have a say in who uses it, understand how it is used and share in the value it creates. People relying on data should be able to trace it back to the source.

[The Human Data Rights Movement](https://www.ipto.ai/articles/human-data-rights-movement) · [Articles](https://www.ipto.ai/articles) · [Partnerships and contact](https://www.ipto.ai)
