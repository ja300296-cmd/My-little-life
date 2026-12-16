# Asset and implementation audit — 2026-12-16

Source of truth: Pasted text.txt (Library file id file_00000000339481f58eedc2312ac0a5b9), sections 9–15.

## Verified current code state
- docs/index.html contains a Shop array with 25 entries, not the required 54.
- Shop cards currently render Lucide symbols, not the required item illustration images.
- Focus exposes 7 activities (read, study, write, cook, exercise, work, rest) but each activity currently uses one of five room JPG backgrounds and overlays the same avatar_cardigan.webp. This does not meet the required 30 activity-by-chapter scene illustrations.
- No activity-specific *_scene_s*.jpg or *_loop_s*.mp4 references were found in the current Focus implementation.
- docs/media currently contains avatar_cardigan.webp, hero_s1.jpg through hero_s5.jpg, and room_s1.jpg through room_s5.jpg (11 files total).
- Lucide bundle is local (lucide.min.js, v0.460.0) and the app calls lucide.createIcons() after rendering. Missing icons should be checked against icon names and actual browser console/network errors rather than assumed to be a missing dependency.
- Existing Shop renderer currently has an icon fallback area; it needs to load media/<id>.webp first and retain the vector icon only as a fallback.

## Exact asset requirements from source document
- 54 shop objects: media/<id>.webp, 512x512, transparent background, exact ids in section 9.
- 10 full-body outfit avatars: media/avatar_<id>.webp (cardigan, casual, raincoat, floral, labcoat, sundress, blazer, whitesuit, dress, trench), 768x960 transparent.
- 5 empty rooms: media/room_s1.webp ... room_s5.webp, 1080x1188.
- 5 chapter hero portraits: media/hero_s1.webp ... hero_s5.webp, 4:5.
- 30 Focus scenes: media/<activity>_scene_s<chapter>.jpg, activities read, study, write, cook, exercise, work; chapters s1..s5; 960x540. Rest reuses read.
- 30 loops: media/<activity>_loop_s<chapter>.mp4, 4 seconds, H.264, silent, seamless.
- Icons: icon-192.png, icon-512.png, maskable-192.png, maskable-512.png, apple-touch-icon.png (180).

## Next implementation sequence
1. Add all 54 catalog records exactly as listed in section 9, keeping prices, categories, unlock levels, and item ids.
2. Update Shop and Room renderers to load media/<id>.webp with a graceful vector fallback; do not use emoji as a substitute for final art.
3. Implement exact Focus scene/video lookup chain by activity and chapter; use the existing chapter scene as fallback and retain reduced-motion support.
4. Create and integrate the 10 outfit portraits and 54 transparent shop objects; validate alpha channel, dimensions, file size, and decode.
5. Create and integrate 30 Focus stills and 30 loops; validate codecs, duration, dimensions, seamless endpoints.
6. Audit all 7 tabs and the checklist in section 15, then verify HTTPS PWA installability and airplane-mode reload.

## Integrity note
This audit is not a completion claim. The required image/video assets are still missing; do not package or describe the app as final until every required file exists and passes validation.
