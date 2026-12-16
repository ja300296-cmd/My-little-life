# My Little Life — Project handoff / checkpoint
Last updated: 2026-12-16

## User's non-negotiable direction
- Follow the user's original phase/specification document and linked prior conversations exactly; do not redesign, improvise, or change the visual identity.
- Preserve the established cozy pastel/lilac/sage watercolor aesthetic.
- Mira must remain the approved character: long dark hair (slightly straighter/less curly than the earlier reference), round glasses, burgundy cardigan. Do not substitute the bob-haired alternate design.
- Do not request approval for every step. Phase 4 items explicitly marked optional/approval-dependent remain out of scope until the user approves them.
- Offline-first PWA / Android-installable experience is a key requirement.
- Do not send interim ZIPs. Only deliver a testable package after verifying its contents, paths, icons, image loading, and offline behavior.
- Be candid about limitations. No background work continues after a chat/session ends; resume from this checkpoint when user returns.

## Repository
- GitHub: https://github.com/ja300296-cmd/My-little-life
- Branch: main
- Published PWA target (must verify before claiming live): https://ja300296-cmd.github.io/My-little-life/
- PWA source/build directory: docs/
- App entry: docs/index.html
- Service worker: docs/service-worker.js
- Manifest: docs/manifest.json

## Current verified repository state (2026-12-16)
Root media directory has 11 files:
- avatar_cardigan.webp
- hero_s1.jpg ... hero_s5.jpg
- room_s1.jpg ... room_s5.jpg

docs/ contains PWA files including index.html, service-worker.js, manifest.json, Lucide bundle, local fonts, and icon files. Existing docs/media directory exists but has not been verified to contain the required complete asset library.

The latest service worker source inspected during this session still declares VERSION = "v21". Its precache list includes many optional future paths, but the install handler tolerates missing files. This is not proof those assets exist or are integrated.

Previously identified implementation history (verify current branch before relying on it):
- Local calendar date handling and reminder date calculation.
- Home greeting uses profile name.
- Profile chapter timeline.
- Room object placement / wardrobe selection fixes.
- App has fallback behavior for missing artwork.
- Earlier deployment CI was reported successful, but latest live site must be checked.

## Required work remaining (from user's phase document; do not invent extra scope)
1. Art library:
   - 54 individual shop item illustrations, each as its own correctly named asset.
   - 10 outfit/avatar illustrations, correctly named and consistent with approved Mira.
   - 5 chapter room scenes and 5 chapter hero/portrait assets must be reviewed for correctness and dimensions.
   - 30 Focus scene illustrations: 6 activities × 5 chapters (read, study, write, cook, exercise, work), each distinct and Mira integrated into the scene, not merely an avatar overlay on a generic background.
2. Motion:
   - 30 distinct 4-second Focus loop videos (6 activities × 5 chapters), if an appropriate video-generation tool is available. Do not mislabel CSS effects or still images as MP4 videos. If video generation is unavailable, disclose the exact limitation and provide only an explicitly labeled alternative if the user accepts it.
3. Integration:
   - Match every generated asset to exact filenames/paths expected by docs/index.html and docs/service-worker.js.
   - Ensure all icons resolve locally (Lucide bundle and PWA icon files), all images load, no broken requests, and offline precache includes required assets.
   - Update service worker cache version whenever assets/code change.
4. Functional QA:
   - Audit all seven app sections against the original spec.
   - Test shop purchases/equipping, wardrobe/avatar changes, room item placement/persistence, Focus activities/timers/progress, tasks/calendar/chapter progression, reminders, profile, and offline reload.
   - Run syntax/build/workflow checks, then browser testing at desktop/mobile viewport if available.
   - Verify PWA installability and HTTPS deployment. Do not claim physical Android-device testing unless actually performed.

## Important integrity rules
- A generated collage/sprite sheet is NOT a substitute for individual image files unless properly sliced into individual assets and visually checked.
- Do not fill missing images with emoji or generic duplicates and claim completion.
- The two collages generated on 2026-12-16 were not integrated; they contain layout/text artifacts and should not be treated as finished application assets.
- The earlier ZIPs were incomplete. Do not resend them as final.
- The user's approved icon is described as a lavender cup with flowers/lavender sprigs on books and a trailing plant. The current repo docs icon files were not verified to match this; recover the exact user-approved source from prior conversation files before replacing.
- One previously encountered avatar file was corrupt. A replacement crop was recovered/generated locally in an earlier session, but verify the current committed file by decoding it before claiming fixed.

## Resume procedure for the next chat
1. Read this file first: PROJECT_HANDOFF.md.
2. Read the user's original phase document from Library / prior conversation; do not ask user to re-explain.
3. Fetch latest main branch and inspect docs/index.html, docs/service-worker.js, docs/media, docs icons, workflow files.
4. Build an explicit filename manifest from code/spec and inventory every required asset.
5. Continue work in small saved commits on main; after each meaningful batch, verify files exist and decode correctly.
6. Never deliver until the full asset manifest, integration, functional checks, and offline test pass. If any requirement is impossible with available tools, report it plainly rather than pretending it is complete.
