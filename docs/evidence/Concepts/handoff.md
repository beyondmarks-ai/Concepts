# Full AI Atlas website
Open http://127.0.0.1:3130/. All six public learning paths, 158 lessons and 1,340 scenes are served by the local Next.js app. Use /#/playground, /#/exam or /#/practice/dsa. The previously reviewed player is at /review/llm-basics. Official registration and verification are handled by the issuer.
[Task log](tasks/full-atlas.md) · [Setup and architecture](../../../README.md) · [Home](artifacts/full-home.png) · [Playground](artifacts/full-playground.png) · [Mobile](artifacts/full-mobile.png)
Run npm run build then npm run start -- -H 127.0.0.1 -p 3130. The build also regenerates the offline asset manifest. Run npm run dev for development.
Checks passed in Edge: [entire catalog](artifacts/check_full_catalog.py), [interaction checks](artifacts/check_full_flows.py), [offline reload and audio ranges](artifacts/check_offline.py). The reviewed benchmark also passed its UI and audio checks.
The recordings and their cue offsets are bundled in public/course-audio. User data is browser-local. Visual checks sampled desktop and phone views. All scene routes were exercised, not individually compared pixel by pixel.

Published the application to [beyondmarks-ai/Concepts](https://github.com/beyondmarks-ai/Concepts) on main. [Push verification](tasks/github-publish.md)
