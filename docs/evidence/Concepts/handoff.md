# Full AI Atlas website
Open http://127.0.0.1:3130/. All six public learning paths, 158 lessons and 1,340 scenes are served by the local Next.js app. Use /#/playground, /#/exam or /#/practice/dsa. The previously reviewed player is at /review/llm-basics. Official registration and verification are handled by the issuer.
[Task log](tasks/full-atlas.md) · [Setup and architecture](../../../README.md) · [Home](artifacts/full-home.png) · [Playground](artifacts/full-playground.png) · [Mobile](artifacts/full-mobile.png)
Run npm run build then npm run start -- -H 127.0.0.1 -p 3130. The build also regenerates the offline asset manifest. Run npm run dev for development.
Checks passed in Edge: [entire catalog](artifacts/check_full_catalog.py), [interaction checks](artifacts/check_full_flows.py), [offline reload and audio ranges](artifacts/check_offline.py). The reviewed benchmark also passed its UI and audio checks.
The recordings and their cue offsets are bundled in public/course-audio. User data is browser-local. Visual checks sampled desktop and phone views. All scene routes were exercised, not individually compared pixel by pixel.

Published the application to [beyondmarks-ai/Concepts](https://github.com/beyondmarks-ai/Concepts) on main. [Push verification](tasks/github-publish.md)

The original [How AI Generates Images](http://127.0.0.1:3130/#/image-generation/1) lesson adds seven scenes to the local working tree. The updated catalog contains 159 lessons and 1,347 scenes. [Checks and screenshots](tasks/image-generation.md).

The image lesson now runs on the original isometric packet renderer. [Watch the denoising loop](artifacts/image-generation-flow.mp4).

Azure now publishes daily AI isometric lessons at 09:00 IST. The local Next.js app consumes the live feed. [Automation and pilot](tasks/ai-automation.md).

The two-hour company case schedule supersedes the daily schedule. [Company models](http://127.0.0.1:3130/#/companies) includes 8,004 directory entries and a live Uber Eats case. [Verification](tasks/company-models.md).

Company cases now run silently on a five-minute UTC schedule. [Interactive Uber experiment](http://127.0.0.1:3130/#/ai-lab-uber-eats-courier-departure-time/5) · [Checker and verification](tasks/visual-case-checker.md).

[Companies](http://127.0.0.1:3130/#/companies) opens a searchable concept table. Concept titles launch scene one directly. The full directory is at /#/companies/directory. [Verification](tasks/company-concept-table.md).

The published Uber case now has 14 scenes. Scene 5 varies the trip and scene 10 explores the fitted line. The linked notebook was verified locally. [Deep lesson and checks](tasks/detailed-uber.md).

Two Azure workers now publish 12–14-scene company lessons continuously. The first Home Federal publication and notebook passed live checks. The prior five-minute job is manual. [Deployment and verification](tasks/parallel-lessons.md).

Companies shows the live coverage ledger. Workers request targeted draft repairs and repeat all publication checks. Two workers are deployed on ready revision --0000003. [Ledger verification](tasks/coverage-ledger.md).

Four parallel writers now run on healthy revision --0000004, with one always-on replica totaling 4 vCPU and 8 GiB. Deployment defaults to four. [Verification](tasks/four-workers.md).

Finite 16-job burst in progress. Original four-worker app paused. [Ledger and run settings](tasks/two-hour-burst.md).

The burst has ended at the user's request to preserve credits. 36 company lessons were published in total (6 added); all 18 manual executions finished and the four-worker app is stopped. Burst model accounting USD 54.73, no outstanding calls. [Final verification](tasks/two-hour-burst.md).

Open /#/canvas to ask a question and replay a saved isometric lesson. The server stores diagrams in SQLite and associates each library with a browser cookie. The continuous worker remains stopped. [Implementation and verification](tasks/question-canvas.md)
Completed Question Canvas workflows now appear by title in a shared library on this server. The landing example follows Maya through her homework question. The existing Spotify Connect diagram and the updated desktop/mobile browser test verified shared access. [Evidence](tasks/question-canvas.md).
Question Canvas now uses Maya (learner) and Leo (guide) across the example, saved Spotify Connect workflow and new generation. Speaker metadata persists per scene. [Checks](tasks/question-canvas.md)
Canvas now fills the viewport with a question in the upper corner, speaker subtitles and footer navigation. Current production preview and both responsive sizes verified. [Evidence](tasks/question-canvas.md)
Question Canvas inherits Midnight ink correctly. Centered dialogue and transparent icon navigation verified in the saved Spotify workflow. [Evidence](tasks/question-canvas.md).
Dragging the board now suppresses native text selection. Desktop/phone-size browser checks passed. Azure GPT-5.4 mini is already deployed as gpt-5-4-mini-fast; current author and reviewer still use Astra.
One live Mini/Mini trial saved under c52406d6a0bc4f61af5443e6ef43ad10. Four Spotify Connect scenes, estimated USD 0.052 total inference including retries. Canvas now supports adaptive lengths; regular model default is Astra. [Verification](tasks/question-canvas.md)
Astra authors and reviews each new workflow. Validated length is 6–12 scenes and captions have a 22-word maximum. The public local Spotify Astra example has refreshed dialogue. [Verification](tasks/question-canvas.md).
Ask a question swaps subtitles for an animated rounded footer input. Verified desktop and mobile layouts, restored captions, white text and centered opening. [Evidence](tasks/question-canvas.md).
Netflix diagram a3146965da8a4755a1f84652e8516910 recovered on its existing link. Canvas failures distinguish rejected draft, review and declined question. [Checks](tasks/question-canvas.md).
Question input now has Enhance. Netflix opens with How does Netflix stream smoothly? Private canvas_events rows record automatic repair, transient retry and final status. Production preview restarted and checks passed. [Details](tasks/question-canvas.md).
Library opens a modal card grid filterable by Companies and Concepts. Netflix and Spotify logos are bundled; other identified brands use site icons. Local preview restarted and tested at 390px and 1440px. [Evidence](tasks/question-canvas.md).
New company workflows cache Firecrawl branding images in the canvas DB and serve them locally. Stripe verified live, including persistence after restart. [Evidence](tasks/question-canvas.md).
Razorpay remains failed after two runs with three reviewer rejections each. Diagnosed using read-only ledger and code inspection. [Findings](tasks/question-canvas.md).
Razorpay now ready at the original URL, eight scenes. Renderer-aware review, field-level patching and durable draft/checklist checkpoints active for new requests. [Checks](tasks/question-canvas.md).
Company cards now cache official standalone site icons. Razorpay, Stripe and PhonePe refreshed. [Preview](artifacts/library-brand-symbols.png).
Atlas entrance is available at the root and #/canvas, course home at #/, and the guided example at #/canvas/example. Build, desktop and phone-sized browser fixture, and restarted local preview checks passed. [Task](tasks/question-canvas.md).
Atlas now opens along the tilt of the approved wordmark, revealing the mounted question canvas. Local preview refreshed. [Animation](artifacts/atlas-enter-motion.webp).
Local canvas library includes a searchable AI Atlas tab. Build passed, and all 196 current catalog entries and opening scenes were verified in Edge. [Check](artifacts/check_canvas_catalog.py).
AI Atlas catalog entries use the fullscreen question canvas with compact module/chapter controls and Maya/Leo subtitles. Local preview and all 196 opening scenes checked. [Phone view](artifacts/catalog-canvas-phone.png).
Maya and Leo have distinct name badges across both canvas subtitle layouts. Production build and light/dark contrast checks passed. [Preview](artifacts/character-name-badges.png).
Catalog reader title uses a book icon and opens module and chapter navigation. Local build and mobile controls verified. [Preview](artifacts/canvas-title.png).
Canvas pan and wheel zoom now span the viewport, with stationary controls and keyboard-only focus indication. Local preview refreshed and Edge regression checks passed.
Toolbar New opens #/canvas/new directly. Build and desktop/mobile checks passed. [Task](tasks/question-canvas.md).
Ask Atlas is available on lesson and workflow canvases. Active block/chapter, private chat and shared subtopics verified locally. [Phone preview](artifacts/ask-atlas-phone.png).
Parent cards now show searchable nested Subtopics in the library. Local preview refreshed. [Phone preview](artifacts/library-subtopics-phone.png).
New lessons and subtopics use beginner-first author/review instructions. Four existing lessons have revised dialogue, and the catalog reader prioritizes available analogies and examples. Responsive chat checks passed at three viewport sizes. [Task](tasks/question-canvas.md).
Enhance preserves original intent through authoring, review and cache lookup. Verified live Instagram shopping ads lesson 1ed8c6bc101540ef9abb21601b10509e. [Task](tasks/question-canvas.md).
Root and #/ now open Enter Atlas. Removed the canvas exit to the legacy landing page. Build and desktop/mobile smoke checks passed.

Production runs at https://atlas.beyondmarks.ai. Hostinger serves Next.js from GitHub main. The Azure canvas service uses managed identity for inference and a persistent share for saved workflows and private chats. [Release and verification](tasks/hostinger-release.md).
Canvas header now switches light and dark using the saved Atlas palette. [Verification](tasks/header-theme.md).
Atlas interactive inference now bills the shared dashboard account. Production worker dashboardcredits1 routes model calls through /api/atlas. Public browsing remains free. [Release and checks](tasks/atlas-credits.md).
Fixed-action rates and the header credit box are covered by a desktop/mobile fixture test. [Action pricing evidence](tasks/atlas-action-prices.md).
