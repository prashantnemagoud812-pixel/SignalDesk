<p align="center"><img src="docs/assets/signaldesk-banner.svg" alt="SignalDesk — Find the signal. Build the next move." width="100%" /></p>

<h1 align="center">SignalDesk</h1>
<p align="center"><strong>Turn a research question into a shortlist you can act on.</strong></p>

**[Open SignalDesk ↗](https://signaldesk-brown-one.vercel.app)** · [User guide](docs/USER_GUIDE.md) · [How it works](docs/ARCHITECTURE.md) · [Roadmap](docs/ROADMAP.md)

SignalDesk is a research workspace for people who need to decide which opportunities to pursue. Each finding has a place for the evidence, your notes and the next action. You can return to the same record as you move from a broad search to a shortlist, a proposal or a reading list.

**The public version runs in your browser without a login.** Try live paper search with Crossref, or explore the five discovery engines using fictional examples. The optional OpenAI provider needs an authenticated private deployment and a server key. The public app keeps paid AI calls disabled.

## Try a live search in two minutes

1. [Open the workspace](https://signaldesk-brown-one.vercel.app) and go to **Discover → Research**.
2. Under the brief, change **Sample discovery** to **Live papers · Crossref**.
3. Enter `battery recycling hydrometallurgy` and choose **Run discovery**.
4. Choose **Newest first** to bring the latest additions to the top. Open a result marked **Live source**, then choose **Evidence → Open source** to follow its DOI.
5. Use the bookmark icon to save the paper. Under **Notes**, write one question you want to answer after reading it. You can find the paper again under **Saved**.

The feed keeps records from previous runs alongside the samples. You can check the count for an individual search under **Research runs**. Your work stays in this browser. Use **Settings → Export backup** to take it with you.

## A worked example for a freelancer

Imagine you build websites for independent cafés in Bengaluru. In **Business leads**, open the sample record for **Terra & Thyme**. The suggested opportunity is an easier way for customers to book a table.

| Step | What to do in SignalDesk | What changes your decision |
| --- | --- | --- |
| Check the signal | Open **Evidence** and read what the record is based on. | A missing booking button alone tells you little about whether the café wants a new site. |
| Qualify the lead | In **Notes**, write down what to verify on the café's website and social profiles. | If there is already a working booking service, check how easily customers can find it. |
| Choose a next step | The sample begins in **Qualified**. Change **Pipeline stage** to **In progress** when you start investigating. | A record with a concrete question is easier to revisit than an unexplained bookmark. |
| Prepare outreach | Choose **Draft next move**, pick **Consultative** and edit the draft. | Ask about the café's actual process before proposing a solution. |

A first message might read, “How do you prefer guests to reserve a table today? If your team handles most bookings by phone, would a quick sketch of a mobile reservations page be useful?”

Terra & Thyme is fictional. The example shows how to practise the workflow. The draft tool uses templates and leaves sending to you.

## Who it is for

| Audience | How SignalDesk helps |
| --- | --- |
| Freelancers and agencies | Organise prospect research, review potential needs and prepare outreach drafts. |
| Founders and builders | Collect opportunity hypotheses, compare signals and track ideas worth investigating. |
| Students and early-career applicants | Explore internship discovery workflows and organise opportunities. |
| Researchers and curious readers | Search live scholarly metadata, follow DOI links and save notes alongside findings. |
| Small business and product teams | Structure competitor research and keep useful evidence in one place. |

## Five discovery engines

| Engine | Intended question | What a record helps you evaluate |
| --- | --- | --- |
| **Business leads** | Which businesses might benefit from my service? | Potential needs, context, supporting sources and an outreach angle. |
| **Startup opportunities** | Which problems are worth exploring? | Problem statements, market signals and reasons to investigate further. |
| **Internships** | Which opportunities fit my interests? | Roles, organisations, location and relevant context. |
| **Scientific research** | Which papers relate to this topic? | Titles, authors, publication metadata and DOI links. |
| **Competitor intelligence** | What should I investigate about a competitor? | Findings, evidence and possible implications for a business. |

All five have sample records. Live Crossref discovery serves scientific research. Optional AI web research supports the broader engines in a private authenticated environment.

## Working with your results

| Tool | What you can do |
| --- | --- |
| Discover | Switch between list and card views. Filter by location or search by name, category and signal. Sort by priority, name or date added. |
| Opportunity brief | Read the suggested next step, inspect the score, open original sources and add notes. Export one brief as JSON. |
| Pipeline | Move a record through Inbox, Qualified, In progress, Won and Archived using the stage selector. |
| Saved | Keep a shortlist across engines without changing pipeline stages. |
| Research runs and Watchlist | Reopen previous questions or save a brief for a manual refresh. |
| Draft next move | Choose a consultative, warm or direct template. Edit, copy or download the draft. |
| Export and backup | Export a filtered CSV for a spreadsheet or save the whole workspace as JSON. |
| Settings and shortcuts | Rename the workspace, switch to dark mode or press **Ctrl/Cmd+K** to find an opportunity or page. |

## How discovery works

~~~mermaid
flowchart LR
    A[Choose engine and write a brief] --> B{Select source}
    B --> C[Sample records]
    B --> D[Live Crossref metadata]
    B --> E[Optional private AI web research]
    C --> F[Review findings and source links]
    D --> F
    E --> F
    F --> G[Save, annotate and prioritise]
    G --> H[Move through pipeline]
    H --> I[Draft outreach or export work]
~~~

### Three sources, clearly separated

| Source | Access | Behaviour |
| --- | --- | --- |
| **Sample discovery** | Public without a key | Loads curated fictional examples for the selected engine. It does not run a live search for the words in your brief. |
| **Live papers · Crossref** | Public without a key | Queries scholarly metadata and returns up to 12 records with usable titles and DOI links. |
| **AI web research** | Authenticated private deployment and server-side API key | Requests up to eight structured findings with web search, validates their shape and filters source URLs against the provider's returned sources. |

Crossref provides publication details. Follow the DOI to evaluate the full paper and check its publication status. For AI results, the link filter checks that the research provider returned each URL. You still need to confirm that the source supports the claim.

### Understanding the priority score

SignalDesk combines three numbers to decide what appears first under **Highest score**.

~~~text
priority = round(0.55 × fit + 0.25 × timing + 0.20 × evidence coverage)
evidence coverage = min(source count × 25, 100)
~~~

For example, a record with **90** fit, **80** timing and **two sources** scores **80** after rounding. A fourth source could bring it to **90**, which would put it above the **High potential** threshold of 85.

For live papers, fit reflects the position Crossref returned and timing is based on publication year. Papers generally have a single DOI source. The score favours recent papers higher in the results, so a landmark older paper may rank lower. Check the source itself when judging credibility or relevance.

## Run on your computer

Use Node.js **22.13 or newer** and npm. The deployed version uses Node 22.

~~~sh
git clone https://github.com/prashantnemagoud812-pixel/SignalDesk.git
cd SignalDesk
npm ci
npm run dev:vercel
~~~

Open [localhost:3000](http://localhost:3000) and leave the terminal running. This starts the public demo with sample discovery and live paper search.

On Windows PowerShell, use `npm.cmd` in place of `npm` if PowerShell blocks the npm script.

You can also build and serve the production version locally.

~~~sh
npm run build:vercel
npm run start:vercel
~~~

If the browser says “refused to connect,” check that the server is still running and use the address printed by the terminal. The `127.0.0.1:5173` address belongs to the alternative local runtime below. The [hosted site](https://signaldesk-brown-one.vercel.app) works even when your computer is off.

### Original Sites / Cloudflare runtime

For development with the original Sites runtime, start Vinext on the loopback address.

~~~sh
npm run dev -- --host 127.0.0.1 --port 5173
~~~

For that local runtime only, open `http://127.0.0.1:5173/signin-with-chatgpt?return_to=/` once. The loopback sign-in simulates a development user for local testing only. The hosted Sites runtime uses trusted platform identity.

See [deployment and runtime details](docs/ARCHITECTURE.md) before choosing a production authentication setup.

## Deploy to Vercel

The repository includes `vercel.json` with the required Next.js build configuration.

| Setting | Value |
| --- | --- |
| Framework | Next.js |
| Root directory | Repository root |
| Node.js | 22.x |
| Install command | `npm ci` |
| Build command | `npm run build:vercel` |
| Output directory | `.next` |

The initial Vercel release was uploaded directly using the Vercel plugin. GitHub holds the source, but automatic deployment on Git pushes is **not connected** for this release. To enable it, connect the GitHub account in Vercel and link this repository in the project's Git settings.

The public demo needs no environment secrets. The server blocks paid research on Vercel even if a key is present. See the [runtime policy](docs/ARCHITECTURE.md#research-api) before adapting the private integration.

## Optional private AI research

The server integration is implemented in `lib/research.ts`. For the original authenticated private runtime, copy `.env.example` to `.dev.vars`, set `OPENAI_API_KEY` and choose an `OPENAI_MODEL` available to your API project. Restart the local runtime after changing configuration.

Keep real keys server-side and out of Git. Provider requests can incur charges. The paid provider path has automated mocked coverage, but has not been verified with a real paid API key in this release.

A commercial Vercel version needs real authentication, durable user quotas and storage before enabling the paid endpoint. Do not remove the public-demo guard and expose an unrestricted API key-backed route.

## Data and privacy

Records, notes, stages, saved briefs and workspace settings are kept in browser localStorage. They are not backed up to a server or shared across devices. JSON import replaces the current workspace, so download a backup first.

Live searches send the brief to the selected provider through the server. Source websites open outside SignalDesk. The OpenAI request uses `store: false`. Provider processing still follows the provider's terms. Avoid entering information you do not want to send to a research provider.

No message is sent by the outreach feature. There is no payment collection, contact harvesting or connected CRM in this release.

## Technology and code map

React 19, TypeScript, Next.js, Tailwind CSS, Lucide icons and Zod power the Vercel application. Vinext, Vite and the Cloudflare Worker files support the original Sites runtime.

| Path | Responsibility |
| --- | --- |
| `app/workspace.tsx` | Workspace interface and browser persistence |
| `app/globals.css` | Styling and responsive layout |
| `app/api/discover/route.ts` | Research requests, runtime access policy and input checks |
| `app/api/config/route.ts` | Available provider information |
| `lib/discovery.mjs` | Records, ranking, merge and export helpers |
| `lib/research.ts` | Crossref and optional OpenAI provider integration |
| `lib/runtime-policy.mjs` | Public-demo and paid-provider rules |
| `tests/` | Discovery, research and runtime-policy tests |
| `vercel.json` | Vercel build settings |
| `worker/` and `vite.config.ts` | Original Sites / Cloudflare build |

The included database scaffolding is not an active storage backend for the workspace.

## Validation

~~~sh
npm run typecheck
npm test
npm run build:vercel
~~~

The standalone release passed TypeScript checks, 12 automated tests and a Next.js production build. The original Vinext build also passed before the Vercel adaptation. Live Crossref access was checked separately. Paid OpenAI execution and complete browser/device coverage remain unverified.

## Where the project goes next

The [roadmap](docs/ROADMAP.md) explains the planned work on synced accounts, scheduled research and pricing. To suggest a change, start with the [contributing guide](CONTRIBUTING.md).

Maintained by [@prashantnemagoud812-pixel](https://github.com/prashantnemagoud812-pixel). Questions, reproducible bugs and suggestions can be shared through [GitHub Issues](https://github.com/prashantnemagoud812-pixel/SignalDesk/issues).
