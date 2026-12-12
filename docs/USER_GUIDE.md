# Using SignalDesk

[Open the live website](https://signaldesk-brown-one.vercel.app) · [Back to README](../README.md)

SignalDesk is a workspace for moving from a research question to an informed next step. You can explore fictional examples immediately or search live scholarly metadata. The public version does not require an API key.

## Where to go

Use the navigation sidebar to switch work areas. On a smaller display, use the navigation control to open the sidebar.

| Area | Use it when you want to… |
| --- | --- |
| Overview | See qualified leads, work in progress and recent research activity. |
| Discover | Run a brief, explore results and filter the opportunity feed. |
| Pipeline | Review records by stage and decide what to progress. |
| Saved | Return to opportunities you bookmarked. |
| Research runs | Review the last 100 runs and select **Use brief** to reopen a question. |
| Watchlist | Store reusable briefs and refresh them manually. |
| Integrations | Check which discovery providers are available. |
| Settings | Change appearance or workspace name and manage backups. |

Open any opportunity to review its details. Use the overview and evidence information to understand the finding, then add your own notes. A source link opens the original material outside the app.

## Start with sample discovery

Choose an engine and the sample source, then run discovery. Sample records demonstrate the workspace without using a paid service. They are fictional and labelled as samples.

The sample source selects preset records for the engine. Changing the wording of a brief does not turn those records into real search results. Do not contact a sample organisation or treat sample figures as research.

Try selecting a record, saving it, adding a note and changing its stage. These actions are stored in the current browser.

## Search real papers

1. Under **Discover**, choose **Research**. The sidebar calls the same engine **Scientific research**.
2. Open the **Sample discovery** menu beneath the brief and choose **Live papers · Crossref**.
3. Enter a focused topic, such as “battery recycling hydrometallurgy”. A brief must contain 8 to 2,000 characters.
4. Choose **Run discovery**. Switch to **Newest first** and look for records labelled **Live source** in the list.
5. Open a title, select **Evidence**, then **Open source** to visit the publisher through the DOI.
6. Click the bookmark to save it and use **Notes** to record why it matters. Notes save automatically in this browser.

For example, if you want to compare recycling processes, record which battery chemistry each paper studied and how it measured recovery. A high recovery rate for one chemistry may tell you little about a different one. You can now compare papers on the same question when you return to **Saved**.

The provider returns up to 12 usable metadata records per request. Paper results are categorised as scientific research even if you started from another engine.

A metadata record can include a title, authors, publication venue and year. It does not mean the app has read the full paper or established the quality of the findings. Read the original work and check its context.

For more useful searches, vary one idea at a time. Compare a broad topic with a narrower method or application. If there are no usable results, simplify the terms and try again.

## Review before prioritising

The priority score combines fit, timing and the number of source links. It helps choose what to review first. It is not a probability that an opportunity is genuine or valuable.

Use these questions when a record looks promising.

- Does the source actually support the stated finding?
- Is the information recent enough for my decision?
- What do I still need to verify?
- What action would test this opportunity cheaply?

Use notes to distinguish the application's summary from your own observations.

## Use the pipeline

Open a card and use **Pipeline stage** to record your decision.

| Stage | Suggested meaning |
| --- | --- |
| Inbox | Newly discovered and awaiting review. |
| Qualified | Relevant enough to pursue. |
| In progress | You are researching, contacting or working on it. |
| Won | You achieved the outcome you were tracking. |
| Archived | You decided not to pursue it or it is no longer relevant. |

Changing the stage only updates your workspace. Marking a record Won has no effect on payments or external systems.

## Draft an outreach message

Open an appropriate record and select **Draft next move**. Choose a consultative, warm or direct tone, then edit the text before copying or downloading it.

The draft is assembled from a template and the record's context. It does not call the AI provider, find verified email addresses or send a message. Check every factual statement, customise the offer and use your own judgement before contacting anyone.

### A freelancer’s review process

1. Review a potential business need.
2. Verify the organisation and its current website.
3. Add notes on a specific improvement you can make.
4. Move the record to Qualified.
5. Prepare and edit an outreach draft.
6. Track follow-up in your own communication tools.

In the public demo, business leads are samples. Real business discovery belongs to the optional private AI workflow.

## Save a research brief

On **Discover**, write the question and choose **Save brief**. Later, select **Watchlist → Open brief**. This restores your question and engine. Choose the source again and press **Run discovery** to refresh it.

There is no background schedule, notification service or automatic alerting. A saved watchlist will not run after you close the app. New runs can preserve existing work when the same record ID is returned, but different AI-generated IDs may produce duplicate-looking records.

## Protect your workspace

Your records are local to the browser and website origin. The Vercel website, the older Sites website and a localhost instance each have separate storage.

- Choose **Settings → Export backup** before changing devices, clearing browser data or switching URLs.
- Use **Export** on **Discover** or **Saved** for a CSV of the filtered list. The **Export brief** button inside a record saves just that record as JSON.
- Use **Settings → Restore backup** with a complete workspace JSON file. Make a copy of the current workspace first because restore replaces it. A single exported brief cannot restore a workspace.
- Keep backups in a trusted location because they include your notes and records.

JSON imports are limited to 5 MB and perform basic format checks. CSV export protects cells that resemble spreadsheet formulas, but you should still review files before sharing them.

Private/incognito browsing may discard the workspace when the session closes. There is no account-based recovery or team sync yet.

## Provider availability

The integrations area reports source availability. The public Vercel demo enables Crossref and sample discovery. Its paid AI provider shows that private access is needed.

For the private Sites runtime, a server-side API key can enable AI research after authentication. Configuration alone does not enable paid AI on the public Vercel deployment.

## Troubleshooting

| Problem | What to do |
| --- | --- |
| `127.0.0.1` refuses to connect | Start the local server and leave its terminal open, or use the public website. |
| Public app's AI option is unavailable | This is expected. Use samples or live paper search. |
| Live search fails | Check connectivity and retry. The provider may be temporarily unavailable. |
| “Too many requests” | Wait about a minute and try again. Public research uses a shared, best-effort rate limit. |
| Saved items seem missing | Confirm you are using the same browser and website address, or restore a JSON backup. |
| Similar results appear more than once | Compare the source links and archive any duplicates. Different providers may assign different IDs. |
| An old brief has no new information | Saved briefs only run when you manually refresh them. |
| A result appears incorrect | Check the original source and record the uncertainty in notes. |

For a reproducible bug, [open an issue](https://github.com/prashantnemagoud812-pixel/SignalDesk/issues) with steps, the browser version and the expected behaviour. Do not include API keys or private workspace backups.
