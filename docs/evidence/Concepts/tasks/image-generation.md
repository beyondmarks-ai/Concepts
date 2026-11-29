# How AI generates images

Observed a clean working tree in D:\Concepts. Started creating an original diffusion lesson, its illustrations, catalog integration and browser checks.

- Written: authored seven scenes, generated and inspected two original boat illustrations using Azure image generation, converted them to local WebP pictures, created illustrated noise-to-image frames, wired the custom stage into the existing course player, catalog, search, offline manifest and text outlines. Seed identifiers label two teaching examples. The model did not return intermediate states.
- Observed: ran `node scripts/narration-cues.mjs` and the existing PowerShell narration renderer. All seven MP3 files had readable durations, matching cue counts and last offsets inside their recording.
- Passed: `npm.cmd run build` (exit 0, 200 offline assets). Restarted the local Next.js production server on port 3130.
- Passed: [lesson interaction check](../artifacts/check_image_generation.py) on desktop and mobile. Inspected the first phone capture, enlarged its images and controls, rebuilt and repeated the check. [Desktop](../artifacts/image-generation-1440-5.png) and [phone](../artifacts/image-generation-390-5.png).
- Passed: `py docs/evidence/Concepts/artifacts/check_full_catalog.py` opened 1,347 routes across 159 lessons; `check_full_flows.py` passed search, recording playback, themes, playground, practice and exam handoffs. Restored the prior lesson's three screenshots after the shared flow check regenerated them.
- Local working tree only. No publication requested for this lesson.

Animation revision started. Existing local lesson changes predate this revision. Replacing the independent slide layouts with the course's shared animated stage, packet routes and transitions.

Reworked all seven scenes to use the same isometric stage, camera, moving packets and transitions as the existing lessons. The first lesson-data authoring attempt stopped before writing because of a repeated option; corrected it and generated the seven scene graphs. Added per-hop payload changes and arrival callbacks to the renderer. Monitor nodes use the existing illustrative assets and update on arrival. Existing narration and text still apply.
- Passed production build and restarted localhost:3130. Passed Edge checks for native moving packet positions on all seven scenes, phrase and seed controls, arrivals, replay and decoding on desktop and phone. Both flat and isometric views passed. Inspected the phone denoising loop and simplified its routing. The updated full catalog check exercised 1,347 scene routes.
- Captured the [21-second animation](../artifacts/image-generation-flow.mp4) from the production player and observed update 24 at the end of the run.
