# AI Atlas on Next.js

Run `npm install` and `npm run dev` for development. For the production preview, run `npm run build` and `npm run start -- -H 127.0.0.1 -p 3130`.

Open [Atlas](https://atlas.beyondmarks.ai/) and select **Enter Atlas** to start a canvas. The library includes the AI Atlas course. Lesson deep links use `/#/<lesson-id>/<scene>`. The reviewed first-lesson implementation is also available at `/review/llm-basics`.

Open **Question canvas** at `/#/canvas` to follow an everyday example or browse the shared workflow library. Each completed lesson has a title and can be opened by anyone using this server. A browser cookie identifies a visitor’s unfinished requests. New AI requests use the signed-in Beyond Marks account and its GPT-6.2 Astra entitlement. A new workflow costs 15 credits, a subtopic 5, a chat question 1, and prompt enhancement 1. Drafting, review, and retries for the same paid diagram share its charge. Browsing and replaying published lessons are free. Saved diagrams live in `.canvas/diagrams.sqlite3`. Set `CANVAS_DB_PATH` to a persistent file when hosting the server.

## Production

Hostinger builds the Next.js app from the GitHub main branch using Node.js 22 and the build script. Set `CANVAS_SERVICE_URL` and `CANVAS_SERVICE_TOKEN` in the Hostinger Node.js environment. The matching token is an Azure Container Apps secret. The Python entry point is `automation/canvas_service.py`. Release Python changes separately to the Azure app `atlas-canvas-api`. On-demand canvas inference uses the dashboard /api/atlas gateway and shared credit ledger. The canvas service keeps the session in request memory for the duration of the job.

The API scales from zero to one replica. Keep this limit while SQLite uses the mounted Azure Files share. The mount uses `nobrl`, and `CANVAS_DB_PATH` points to `/data/diagrams.sqlite3`.

## Implementation

- `app/` hosts the Next.js routes. `atlas/runtime/` adapts the published AI Atlas frontend components to the project’s React runtime and Next.js lazy chunks.
- `atlas/lessons/` contains 159 local lesson definitions. Course navigation, the search index, playground templates and practice banks are bundled locally.
- `public/course-audio/` contains one recording and caption timing file per scene. The player loads the current scene on demand. A user can also select an installed browser voice.
- The service worker caches visited course assets. Progress, appearance and playground drafts are stored in the browser.
- Certification syllabi are local. Registration, proctored exams and credential verification open the original issuer’s service.

The original diffusion lesson at [How AI Generates Images](/#/image-generation/1) adds seven narrated scenes and two illustrated runs to the local catalog. The base course, illustrations, branding and public frontend originate from [AI Atlas by Code First Technologies](https://aiatlas.codefirsttech.ai/). Font license notices are included with the assets.

## Verification

With the local production server running, use Python with Playwright and Microsoft Edge to run `docs/evidence/Concepts/artifacts/check_full_catalog.py` and `check_full_flows.py`. The catalog check opens every scene through the browser. The flow check covers selected end-to-end interactions.

# Concepts

The [Azure company-case generator](automation/README.md) supports batch publication. The public canvas generates lessons on request.

For new company workflows, the canvas uses the Firecrawl CLI branding scrape and stores logo image bytes by domain in its SQLite database. On a new host, install the Firecrawl CLI on the worker PATH and authenticate it with FIRECRAWL_API_KEY or firecrawl login. Library views serve stored images locally. If branding is unavailable, the card displays company initials.
