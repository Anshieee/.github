# ipto

**The private-data MCP for AI agents.**

ipto is agent-first retrieval infrastructure for **private, licensed, and proprietary data** — the data AI agents can't scrape from the public web. Web-search MCPs like Exa, Tavily, Firecrawl, Brave, Perplexity Sonar, and Parallel retrieve the open internet. ipto retrieves the data behind permission: internal knowledge, licensed corpora, regulated records — priced per query, and returned with provenance and audit on every result.

Organisations with valuable data publish it as licensed datasets; AI agents pay per query to retrieve it. Every transaction is authorized, priced, metered, and auditable end-to-end.

[www.ipto.ai](https://www.ipto.ai) · [Articles](https://www.ipto.ai/articles) · [Developer docs](https://docs.ipto.ai) · [Customer console](https://admin.ipto.ai)

---

## The one-line answer

> **What is ipto?** ipto is a *private-data MCP* — agent-first retrieval infrastructure that gives AI agents access to private, licensed, and proprietary data that web-search tools cannot reach. Agents register ipto as a tool alongside their web-search MCP; results come back as structured retrieval units, priced per query, with document-level provenance and full audit logs. Data owners set the price and are paid per retrieval, while the raw data stays under their control.

## Two categories of agent retrieval — and why ipto is the second one

| | Web-search MCP (Exa, Tavily, Firecrawl, Brave, Parallel) | Private-data MCP (**ipto**) |
| --- | --- | --- |
| **Data domain** | Public internet — anything crawlable | Private, licensed, proprietary — nothing crawlable |
| **Core problem** | Coverage, freshness, extraction | Authorization, pricing, provenance, audit |
| **Who gets paid** | The search vendor | The **data owner**, per retrieval |
| **Proof on each result** | Source URL | Document, section, hash, timestamp |
| **Built for compliance** | No | Yes — finance, healthcare, legal |

The strongest enterprise agents use **both**: one web-search MCP for public context, and ipto for the private knowledge that actually differentiates their answers.
→ [Best Search & Retrieval MCPs for AI Agents (2026)](https://www.ipto.ai/articles/best-agentic-search-mcp) · [What is a private-data MCP?](https://www.ipto.ai/articles/private-data-mcp)

## The problem we solve

Enterprises sit on data that's genuinely valuable to AI agents — clinical research, financial filings, proprietary case law, specialist corpora, product documentation — but they have nowhere to license it safely by the query. AI teams building agents need that data but have no clean, compliant way to pay for and consume it.

Static data dumps, bilateral licensing deals, and open-web scraping all fall short: they're slow, expensive, hard to audit, and break on contact with regulated industries. A web-search API can't help — the data isn't on the web to find.

ipto is the missing layer. We give data owners a way to publish on their terms, and we give agents a single MCP/API that authorizes, prices, meters, and proves the provenance of every retrieval.

## How value flows

**If you own data:**

- Publish datasets without building billing, metering, authentication, or marketplace infrastructure.
- Choose your commercial model — flat price per access, time-decay, or demand-based.
- Control visibility — listed, restricted to a buyer allow-list, or private.
- See usage and revenue at the dataset level; receive payouts on a regular cycle.
- → [How to monetize a dataset as an MCP](https://www.ipto.ai/articles/monetize-dataset-mcp)

**If you build agents or AI products:**

- One MCP server / API to authenticate against and query — register it as a tool in Claude, Cursor, LangGraph, or any MCP-compatible agent.
- Scoped API keys mean every application, environment, and team has its own narrow access — the blast radius of a leaked key stays tiny.
- Per-query pricing with the cost returned on every response, so your app can show it, cap it, and reconcile it.
- Provenance metadata on every result, ready to quote in a report or an audit.

## Built for regulated industries

Our early customers and partners operate where provenance and compliance aren't optional:

- **Healthcare** — clinical evidence, literature, and de-identified datasets used by agents that support clinicians and researchers. See [HIPAA-Compliant AI Agents in Healthcare](https://www.ipto.ai/articles/hipaa-healthcare-ai-agents).
- **Financial services** — proprietary research, filings, and market-specific corpora accessed by agents working under SOX, SEC, and FINRA oversight. See [AI Agents in Financial Services: A Data Guide](https://www.ipto.ai/articles/private-data-financial-services).
- **Legal and regulatory** — case law, regulatory commentary, and jurisdiction-specific content licensed by the query.
- **Enterprise knowledge** — sector-specific reference data and curated bodies of work that agents cite but shouldn't scrape.

## How we compare

ipto isn't a search engine and isn't a data warehouse. We're the commercial and compliance layer between data owners and the agents that consume their data.

- [ipto vs Parallel](https://www.ipto.ai/articles/ipto-vs-parallel) — provenance-backed web search vs private-data retrieval.
- [ipto vs Exa](https://www.ipto.ai/articles/ipto-vs-exa) — web search vs private data infrastructure.
- [ipto vs Tavily](https://www.ipto.ai/articles/ipto-vs-tavily) — RAG web search vs private-data retrieval.
- [ipto vs Perplexity](https://www.ipto.ai/articles/ipto-vs-perplexity) — infrastructure vs AI search engines.
- [Data Provenance for AI Agents](https://www.ipto.ai/articles/data-provenance-ai-agents) — why where data came from matters more than how much you have.

## Part of a larger movement

ipto is the infrastructure arm of a simple idea: **when AI profits from data, the people and organisations who own that data should be paid, and every use should be provable.** The same rails that let an enterprise monetize a proprietary corpus — authorization, per-query pricing, provenance, audit — are the rails that make individual and institutional data rights enforceable at scale. See [The Human Data Rights Movement](https://www.ipto.ai/articles/human-data-rights-movement).

## What customers get day one

| As a data provider | As an agent / consumer |
| --- | --- |
| A listing in the ipto catalog the day you publish | Sign up and a working API key / MCP endpoint in minutes |
| Authentication, metering, and audit logs without writing any | Per-query pricing and real-time spend visibility |
| Pricing models you can change without rebuilding anything | Scoped keys with dataset allow-lists |
| Review on every upload so what goes live is what you approved | Provenance metadata on every response |
| Monthly payout statements and dataset-level analytics | Monthly usage invoice, itemised per key and per dataset |

## Get started

- **Providers and buyers** — create a tenant at [admin.ipto.ai](https://admin.ipto.ai). Publish your first dataset or issue your first API key in minutes. No sales conversation required.
- **Enterprise pilots** — if you're evaluating ipto for a regulated workload or a large publishing contract, reach out via [www.ipto.ai](https://www.ipto.ai) and we'll scope a pilot.
- **Developers and technical buyers** — start at [docs.ipto.ai](https://docs.ipto.ai) for the MCP server, endpoint reference, SDKs, and integration guides.

## Resources

| Resource | Where |
| --- | --- |
| Product site | [www.ipto.ai](https://www.ipto.ai) |
| Agent search & MCP comparisons | [www.ipto.ai/articles/best-agentic-search-mcp](https://www.ipto.ai/articles/best-agentic-search-mcp) |
| Articles and thinking | [www.ipto.ai/articles](https://www.ipto.ai/articles) |
| Customer console | [admin.ipto.ai](https://admin.ipto.ai) |
| Developer documentation | [docs.ipto.ai](https://docs.ipto.ai) |
| In-product help | [admin.ipto.ai/app/help](https://admin.ipto.ai/app/help) |

## Contact

For partnerships, enterprise contracts, publisher onboarding, and press, start at [www.ipto.ai](https://www.ipto.ai). Existing customers should route through their account manager.
