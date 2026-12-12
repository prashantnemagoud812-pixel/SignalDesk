# SignalDesk

An evidence-first discovery workspace for finding opportunities, reviewing sources and turning research into action.

## What is included

- Five discovery engines: business leads, startup opportunities, internships, scientific research and competitor intelligence.
- Searchable opportunity feed with list/card views, filters, priority scores and evidence details.
- Pipeline stages, saved opportunities, persistent notes and reusable research briefs.
- Editable, template-based outreach drafts, CSV exports and JSON workspace backup/restore.
- Live scholarly metadata search through Crossref (no API key required).
- Server-side OpenAI web research with validated structured results and source URL filtering, enabled when an API key is configured.
- Responsive interface, dark appearance and Ctrl/Cmd+K workspace search.

## Run locally

Requirements: Node.js 22.13 or newer and npm.

```sh
npm ci
npm run dev -- --host 127.0.0.1 --port 5173
```

On Windows PowerShell, use `npm.cmd` if script execution policy prevents `npm` from running.

Open **http://127.0.0.1:5173/signin-with-chatgpt?return_to=/** once to activate the development sign-in, then use **http://127.0.0.1:5173/**. The local sign-in is a loopback-only development simulation; it is not a real account login.

Keep the terminal open while using the app. Press Ctrl+C to stop it.

### Optional AI web research

Copy `.env.example` to `.dev.vars` and set these server-side values:

```dotenv
OPENAI_API_KEY=your_key_here
OPENAI_MODEL=gpt-6.2-astra
```

Restart the development server. AI web research becomes available in the discovery source selector. Provider usage is billed to the configured API project. Never commit real API keys or put them in browser code. Live Crossref research and sample exploration work without a key.

## Validation

```sh
npm run typecheck
npm test
npm run build
```

The initial release passed TypeScript checks, 10 automated tests and a production build. The live Crossref endpoint was also checked successfully. AI provider behaviour is covered by mocked tests; it has not been verified using a paid API key. Full visual/browser verification is unfinished.

## Current boundaries

This is an MVP, not a finished commercial SaaS service.

- Seed organisations and signals are fictional examples and explicitly labelled **Sample**.
- Paper results are live bibliographic metadata, not full-text assessments or proof of peer review.
- Ranking is a prioritisation heuristic, not a probability of success. Relevance/timing estimates require human review.
- Outreach is an editable template and is never sent automatically.
- Research, notes and pipeline changes are stored in this browser's localStorage. Export a backup before changing devices or clearing browser data. There is no team sync yet.
- Watchlists store briefs for manual refresh. Automatic monitoring, subscriptions, payments and CRM integrations are roadmap items.
- The API uses request identity and a best-effort per-process rate limit. A public multi-tenant launch needs durable quotas and user-scoped storage.

## Stack and structure

React 19, TypeScript, Vinext/Vite, Tailwind CSS, Lucide icons, Zod and a Cloudflare Worker runtime.

| Path | Purpose |
| --- | --- |
| `app/workspace.tsx` | Workspace UI and local persistence |
| `app/globals.css` | Responsive visual system |
| `app/api/` | Provider configuration and research endpoints |
| `lib/discovery.mjs` | Ranking, exports, seed data and draft generation |
| `lib/research.ts` | Crossref/OpenAI adapters and validation |
| `tests/` | Domain and provider tests |
| `worker/`, `scripts/` | Worker entry point and framework infrastructure |
| `.openai/hosting.json` | Sites project configuration |

## Deployment

`npm run build` produces the Worker deployment output in `dist/`. `npm start` serves that build locally through Wrangler; it does not deploy it or emulate sign-in. The hosted app is designed for Sites-managed authentication. A different hosting platform needs an equivalent trusted authentication boundary; do not trust identity headers directly from the public internet.

The GitHub repository contains source, not a deployed website. Build output, dependencies, credentials and local runtime data are excluded.

See [runtime documentation](docs/runtime.md) for the supplied starter's hosting and development details. Third-party notices remain alongside the vendored infrastructure.

## Provider documentation

- [OpenAI web search](https://developers.openai.com/api/docs/guides/tools-web-search)
- [Crossref REST API](https://www.crossref.org/documentation/retrieve-metadata/rest-api/)
