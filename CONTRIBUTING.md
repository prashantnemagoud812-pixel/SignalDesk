# Contributing to SignalDesk

Thanks for helping improve the project. Start with the [README](README.md), [architecture](docs/ARCHITECTURE.md) and [roadmap](docs/ROADMAP.md).

## Local development

Use Node 22.13 or newer, run `npm ci`, then `npm run dev:vercel`. Open http://localhost:3000. This starts the standalone public-demo experience with samples and live scholarly search.

Check the types, tests and production build before submitting a code change.

~~~sh
npm run typecheck
npm test
npm run build:vercel
~~~

If a change affects the original Sites runtime, also check `npm run build`.

## Useful contributions

Reproducible bug fixes, accessibility improvements, clearer provider errors, stronger source validation and better documentation are welcome. Discuss substantial architecture or product changes in an issue before implementing them.

Keep changes focused. Explain the problem, resulting behaviour and validation in the pull request. Add meaningful tests for changed logic. Avoid tests that simply repeat the implementation.

## Respect data boundaries

Never commit credentials, real environment files, private backups or contact lists. Keep samples visibly fictional. Do not describe inferred findings as verified facts. Retain the paid-provider guard unless a change also supplies reviewed authentication and durable usage controls.

Outreach remains a draft workflow. Any future sending integration needs explicit user control.

## Reporting a bug

Include reproduction steps, expected and actual behaviour, browser and runtime versions, and relevant sanitised error text. Do not attach secrets or personal workspace data. Use [GitHub Issues](https://github.com/prashantnemagoud812-pixel/SignalDesk/issues).
