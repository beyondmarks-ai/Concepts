# Company models on Azure

Started from 6b34730 with existing uncommitted course and Azure generator work. Updating the scheduled job, topic selection and company navigation.

- Written: separate Companies menu, responsive searchable directory, published-only filter, company profiles, business model, sources, Azure student lab and credit cleanup. Imported 8,004 deduplicated directory records from SEC tickers, S&P sector data, and curated global companies. Directory-only entries are marked.
- Deployed the two-hour Azure cron and updated the existing Astra job. Selection checks previous company IDs, exact normalized concepts, previous titles, semantic duplication and Microsoft Learn service grounding. Legacy daily feed records are compatible. Added robust inline XBRL extraction after the initial Apple filing had no usable HTML paragraphs; retested the Apple 10-K and observed 13,000 characters of business text.
- Observed cloud run concepts-ai-daily-gqoi3ax repair an overlong summary, pass its browser checks, and publish four scenes for Uber Eats. Same-slot run concepts-ai-daily-l7w63w1 succeeded; the feed still contained one company case and the existing beam-search lesson.
- Passed: production build, four compiler/schedule tests, live directory navigation and unpublished profile search on desktop and mobile, Uber profile and lab navigation, and the packaged pre-publication test with all four real Uber scenes on both viewports. Confirmed Azure provisioning state Succeeded and cron 0 */2 * * *.
- [Desktop](../artifacts/uber-profile-1440.png) · [Phone](../artifacts/uber-profile-390.png) · [Live UI check](../artifacts/check_company_menu.py). The generator is hosted in Azure; the frontend preview is local.
