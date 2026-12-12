# Architecture and deployment

[README](../README.md) · [User guide](USER_GUIDE.md) · [Roadmap](ROADMAP.md)

## Application shape

SignalDesk has a React client workspace and a small research API. The client manages records and local persistence. The server calls research providers and validates results.

~~~mermaid
flowchart TB
    UI[React workspace] <--> LS[Browser localStorage]
    UI --> CFG[GET /api/config]
    UI --> API[POST /api/discover]
    API --> POLICY[Runtime policy and input validation]
    POLICY --> CR[Crossref metadata API]
    POLICY --> OA[Private OpenAI Responses API]
    CR --> NORMAL[Normalised opportunity records]
    OA --> NORMAL
    NORMAL --> UI
~~~

There is no active database-backed workspace service. Drizzle and database example files are retained scaffolding rather than an implemented sync layer.

## UI and persistence

`app/workspace.tsx` contains the feed, navigation, drawers, pipeline, notes, saved briefs and settings. Shared helpers live in `lib/discovery.mjs`.

The workspace uses the `signaldesk.workspace.v1` localStorage key. Its state includes opportunities, recent runs, watchlists, workspace settings and appearance. Run history is capped at 100 entries. Browser storage is scoped to the origin and does not move automatically between the Sites URL, Vercel URL and localhost.

Backup import replaces state after basic validation. It is not a migration engine or a multi-user conflict resolver.

## Research API

`POST /api/discover` validates the brief and provider choice, limits request size, checks the origin when supplied, applies a best-effort in-memory rate limit and invokes the selected provider. Returned research is normalised for the workspace.

The public runtime shares a Crossref rate-limit bucket. Each server instance counts up to 10 requests per minute independently. This limit resets when the process restarts. Private mode uses the authenticated user identifier for its in-process bucket.

The API applies the following rules using `lib/runtime-policy.mjs` and the request handler.

- `VERCEL=1` or `SIGNALDESK_PUBLIC_DEMO=1` enables public-demo mode.
- Public mode allows live scholarly requests without platform identity.
- Paid AI research is rejected in public mode even if an API key is configured.
- Outside public mode, the route requires the original Sites trusted identity.
- A private AI request also requires a server-side API key.

Origin checks are not authentication. The original Sites identity adapter must not be treated as a standalone Vercel login system. Add a real authentication integration and durable quotas before exposing paid AI on another runtime.

### Example request

From a terminal, run the following command against the public deployment. On Windows PowerShell, use `curl.exe` for the curl executable or the PowerShell example below.

~~~sh
curl -sS https://signaldesk-brown-one.vercel.app/api/discover \
  -H 'Content-Type: application/json' \
  --data '{"query":"battery recycling hydrometallurgy","mode":"Scientific research","provider":"crossref"}'
~~~

~~~powershell
$brief = @{
    query = 'battery recycling hydrometallurgy'
    mode = 'Scientific research'
    provider = 'crossref'
} | ConvertTo-Json
$result = Invoke-RestMethod -Uri 'https://signaldesk-brown-one.vercel.app/api/discover' -Method Post -ContentType 'application/json' -Body $brief
$result.items | Select-Object name, url, score
~~~

A successful response contains `provider`, `mode` and an `items` array. An empty array means no usable matches were found. Invalid briefs return HTTP 400, public AI requests return 403 and requests over the current limit return 429. The API returns an `error` string with a message for the caller.

## Providers

The **Crossref** integration queries bibliographic metadata, retains usable titles and DOI links, and returns up to 12 records. DOI-derived IDs make repeated records relatively stable. The integration processes only metadata.

The **OpenAI** integration uses the Responses API with web search and a structured result schema. Zod checks the returned data. Source URLs are retained only when they appear in returned web sources or annotations. Records without supported sources are discarded. The request asks for up to eight findings and uses `store: false`.

The provider integration cannot guarantee factual correctness. The paid path is covered with mocked tests and has not been exercised with a real paid key in this release.

The upstream AI timeout is 120 seconds while the route declares `maxDuration=60`. A future Vercel AI deployment must reconcile provider deadlines and platform function limits, alongside authentication and quotas. Paid AI is disabled on the current Vercel release.

## Ranking and merging

Priority is rounded from 55% fit, 25% timing and 20% evidence coverage. Coverage is source count multiplied by 25, capped at 100. This ranks records for review. It does not evaluate source credibility.

Merging records with matching IDs preserves user work. Crossref's stable DOI IDs help repeated searches. AI-generated IDs do not provide reliable deduplication across runs. A future version could match records by canonical URL or another stable identifier.

## Two build targets

| Target | Development | Build | Hosting model |
| --- | --- | --- | --- |
| Standalone Vercel | `npm run dev:vercel` | `npm run build:vercel` | Next.js pages and server functions |
| Original Sites | `npm run dev` | `npm run build` | Vinext/Vite and Cloudflare Worker |

`scripts/run-next.mjs` enables the public-demo policy for standalone local development and production serving. Vercel supplies its own runtime marker. `vercel.json` selects the Next.js build and `.next` output. The deployed baseline is Node 22.

The initial Vercel deployment was submitted directly through the Vercel plugin. The repository is published separately to GitHub. Automatic Git deployments require linking the GitHub account and repository in Vercel.

## Configuration

| Variable | Purpose |
| --- | --- |
| `OPENAI_API_KEY` | Private, server-side research provider key. |
| `OPENAI_MODEL` | Model selection for the private provider integration. |
| `SIGNALDESK_PUBLIC_DEMO` | Forces the no-paid-AI standalone mode when set to `1`. |
| `VERCEL` | Vercel sets this value to activate public mode. |

The private Cloudflare local runtime reads `.dev.vars`. Never commit real environment files. The public Vercel release requires no research secrets.

## Validation and current limits

Run `npm run typecheck`, `npm test` and `npm run build:vercel`. Tests cover discovery helpers, provider normalisation and validation, source filtering, and runtime access policy.

Before a multi-user commercial launch, add authenticated accounts, user-scoped durable storage, persistent quotas, source identity resolution, observability, recovery workflows and an end-to-end browser suite. Add migrations only when the database becomes an active part of the application.

The current release does not implement cloud sync, scheduled research, billing, team permissions, a CRM connection or automatic outreach.
