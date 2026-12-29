# Cloud Scout — VPS pricing for humans and AI assistants

Independent, evidence-linked VPS selection data. Find a short list of suitable servers without mistaking introductory or annual prices for actual monthly bills.

**Snapshot: 2026-12-29 UTC** · 37 offer observations · 11 providers · 5 other candidates. Not live inventory or a checkout service. Sources are provider-owned pricing and documentation pages; no affiliate links are active.

## Use the data
- [offers.json](offers.json) is readable by humans, search tools and AI assistants. Each record includes currency, base monthly equivalent, payment/contract term, known initial/renewal prices, CPU, RAM, storage, IPv4 status, region examples, official source URLs and date.
- Run the offline selector with Node.js 20+ (no packages, credentials, network or API keys).

```sh
node select.mjs --currency USD --max-monthly 3 --max-term 12 --min-ram 1 --ipv4
node select.mjs --currency USD --max-monthly 3 --max-initial 25 --max-term 12 --min-ram 1 --ipv4
node --test select.test.mjs
```

Strict constraints exclude unknown values. Without a currency, monetary ceilings are rejected; no silent FX conversion. Starting prices are excluded by default. Results are ordered by monthly base price within currency, **not by commissions**. These are candidate records, not a performance recommendation.

## Example AI workflow (no account or tool integration needed)
A user asks for a lightweight server under $3/month equivalent, with at least 1 GB RAM and public IPv4, and accepts a 12-month term. Filter the JSON or use the selector. The results currently include three annual prepaid quotes. Explicitly disclose the amount due upfront and unknown renewal/checkout charges. Verify the final price, actual availability, region, tax, public IP, egress, backup, cancellation and term on the provider's own site. Present a short list with source links; the **human makes the purchase**. No automatic checkout or deployment.

## Data quality
The public offers are a manually checked snapshot, with original currencies and the provider's GB/GiB notation. Annual and multi-year effective monthly prices are not monthly-billed prices. An unknown value is `null` and must not be interpreted as zero. Region groups describe stated product coverage; they do not guarantee SKU inventory or latency. Conditional free resources are separate from paid offers. No supplier endorsement or benchmark claims.

## Maintenance
Check each provider's official price page and record the date, preserve currency/term/renewal distinctions, and submit an issue with source URL and quoted plan if a record is stale. Do not add affiliate tags to sources. If any approved affiliate links are introduced later, disclose them and keep provider price evidence and ranking independent.

This is an experimental public-reference dataset, not a verified live buying service. No formal redistribution license has been selected for the code at this stage; provider names and material remain subject to their rights.
