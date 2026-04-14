# ipto

**Private data infrastructure for AI agents.**

ipto is a marketplace where data providers publish datasets and AI agents access them through authenticated, per-query-priced APIs with provenance and audit baked in.

[Website](https://www.ipto.ai) · [Developer docs](https://docs.ipto.ai) · [Articles](https://www.ipto.ai/articles) · [Console](https://admin.ipto.ai)

---

## What ipto does

ipto sits between organisations that hold valuable private data and the AI agents that need it on demand.

- **Providers** publish datasets — documents, images, video, audio — and configure how access is priced.
- **Consumers** (typically AI agents or the services that run them) generate scoped API keys and query those datasets in real time.
- **ipto** handles discovery, authentication, review, metering, audit logging, and payouts — so both sides can focus on their own work.

Every query is priced against the dataset's pricing model, authenticated against a scoped API key, and logged against both ends for audit.

## How it works

```mermaid
flowchart LR
  Provider([Data provider]) -->|upload + review| Dataset[(Dataset)]
  Dataset -->|published| Catalog[ipto catalog]
  Consumer([Agent / consumer]) -->|scoped API key| Catalog
  Catalog -->|authenticated query| Dataset
  Catalog -->|metered usage| Provider
  Catalog -->|cost + audit| Consumer
```

Uploads go through a review step before becoming queryable. Consumers see only datasets their key is allowed to reach. Providers see per-dataset usage; consumers see per-key spend.

## For data providers

Publish a dataset, upload content, and monetize access. Good fits include:

- Internal knowledge bases your partners and customers pay to query
- Specialist corpora (legal, medical, financial) where compliance and provenance matter
- Image, video, or audio collections that need access controls, not open distribution
- Any dataset you'd rather license per-use than ship as a dump

Start with:

- [For Data Providers — Overview](https://admin.ipto.ai/app/help/providers/intro)
- [Data Provenance for AI Agents](https://www.ipto.ai/articles/data-provenance-ai-agents)
- [HIPAA-Compliant AI Agents in Healthcare](https://www.ipto.ai/articles/hipaa-healthcare-ai-agents)
- [AI Agents in Financial Services: A Data Guide](https://www.ipto.ai/articles/private-data-financial-services)

## For agents and consumers

Build on a stable private-data layer with per-request pricing and provenance.

- **Scoped API keys** — narrow each key to specific datasets and specific operations
- **Transparent pricing** — every query returns its own cost alongside the result
- **Audit trails** — the platform logs every access for compliance and debugging
- **Provenance metadata** — responses carry dataset and object identifiers you can cite or verify

Start with:

- [For Agents & Consumers — Overview](https://admin.ipto.ai/app/help/consumers/intro)
- [Getting Started with the ipto.ai API](https://www.ipto.ai/articles/api-getting-started)
- [ipto.ai vs Perplexity: Infrastructure vs Search](https://www.ipto.ai/articles/ipto-vs-perplexity)
- [ipto.ai vs Exa: Private Data vs Web Search](https://www.ipto.ai/articles/ipto-vs-exa)

A typical query looks like:

```bash
curl -X POST https://api.ipto.ai/v1/datasets/$DATASET_ID/query \
  -H "Authorization: Bearer $IPTO_KEY" \
  -H "Content-Type: application/json" \
  -d '{"query": "your question here"}'
```

Full endpoint reference, SDKs, and worked examples live at [docs.ipto.ai](https://docs.ipto.ai).

## Recent writing

A sample of what we've been publishing on [ipto.ai/articles](https://www.ipto.ai/articles):

- [Data Provenance for AI Agents](https://www.ipto.ai/articles/data-provenance-ai-agents) — Why where data came from matters more than how much you have.
- [HIPAA-Compliant AI Agents in Healthcare](https://www.ipto.ai/articles/hipaa-healthcare-ai-agents) — Deploying agents that access protected health information without breaking compliance.
- [AI Agents in Financial Services: A Data Guide](https://www.ipto.ai/articles/private-data-financial-services) — Accessing proprietary data while maintaining SOX, SEC, and FINRA alignment.
- [ipto.ai vs Perplexity: Infrastructure vs Search](https://www.ipto.ai/articles/ipto-vs-perplexity) — AI-powered web search versus structured private-data retrieval with provenance.
- [ipto.ai vs Exa: Private Data vs Web Search](https://www.ipto.ai/articles/ipto-vs-exa) — Web-search excellence versus structured enterprise access with pricing and audit.
- [Getting Started with the ipto.ai API](https://www.ipto.ai/articles/api-getting-started) — A practical integration walk-through.

## Resources

| Resource | Where |
| --- | --- |
| Product site | [www.ipto.ai](https://www.ipto.ai) |
| Articles and guides | [www.ipto.ai/articles](https://www.ipto.ai/articles) |
| Developer documentation | [docs.ipto.ai](https://docs.ipto.ai) |
| Tenant console (sign up / sign in) | [admin.ipto.ai](https://admin.ipto.ai) |
| In-app Help Center | [admin.ipto.ai/app/help](https://admin.ipto.ai/app/help) |
| Frequently asked questions | [admin.ipto.ai/app/faq](https://admin.ipto.ai/app/faq) |

## Contact

For partnerships, pilots, enterprise contracts, or press enquiries, start at [www.ipto.ai](https://www.ipto.ai) or reach out via your existing account manager.

If you're here as a developer, the fastest path is to create a tenant on [admin.ipto.ai](https://admin.ipto.ai), generate an API key, and work through the [Getting Started](https://www.ipto.ai/articles/api-getting-started) guide.
