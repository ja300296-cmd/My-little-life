# My Little Life — Project handoff / checkpoint
Last updated: 2026-12-16 (checkpoint after continued audit)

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

docs/ contains PWA files including index.html, service-worker.js, manifest.json, Lucide bundle, local fonts, and icon files. docs/media was inventoried via GitHub Contents API and contains exactly 11 files: avatar_cardigan.webp, hero_s1.jpg ... hero_s5.jpg, room_s1.jpg ... room_s5.jpg. There are no shop illustrations, outfit variations, Focus scene assets, or Focus videos in docs/media.

The docs service worker was re-inspected on 2026-12-16. It declared VERSION = "v9" (not v21) and its actual precache contains only the 11 media files listed above; optional assets are not integrated. The reminder date key used UTC via toISOString(), which could mislabel a local day. This was corrected in commit 137ac4bbf5acc362f14585d51acc1c15efc51531: cache VERSION is now v10 and reminder keys use the device local calendar date.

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


## Latest continued audit (2026-12-16)
- Read docs/index.html (100,227 bytes). It references only 11 media files: 5 hero JPGs, 5 room JPGs, and avatar_cardigan.webp.
- FocusScreen currently reuses chapter room JPGs as backgrounds and overlays the same avatar_cardigan.webp for every activity. This does NOT satisfy the 30 distinct integrated Focus illustrations.
- Shop cards still use icon/emoji-style fallback artwork; no 54 unique item illustrations are referenced in the current UI.
- docs/service-worker.js was updated to VERSION v10 and its reminder date key now uses local year/month/day instead of UTC ISO date. Commit: 137ac4bbf5acc362f14585d51acc1c15efc51531.
- Latest workflow run before the SW update: 49877121517 completed successfully on handoff commit 06769817d5e41d5be5b51b36c4c4d53aaf328561. A fresh workflow run for the SW fix still needs verification.
- Search of Library recovered the original visual direction references: Mira with long dark hair, round glasses, burgundy cardigan; pastel lilac/sage watercolor style. A reference screenshot mentions 54 items, 10 avatars, 30 Focus scenes and 30 videos, but those are target counts, not actual committed assets.
- Do not claim art/videos complete. The 30 MP4 videos require a suitable video-generation capability; do not fabricate MP4s by renaming stills.


## Progress saved (2026-12-16, continued)
- Restored the full 54-item Shop catalog in `docs/index.html` from section 9 of the user's original specification. The item IDs, English names, categories, coin prices, and unlock levels match that table; the catalog has 54 unique IDs.
- Added a per-item illustration loading path, `media/<id>.webp`, to each Shop card. When an image is absent or fails to load, the existing Lucide icon remains as a fallback. This is an integration hook only, not completion of the art.
- Shop catalog commit: `35ad0bb3add7bbd4834d38591b22215673d9fbc9`.
- Refreshed the offline cache version to `v11` and added `apple-touch-icon.png` to the precache list. Service worker commit: `47c94a0b42a2a7f44e06c6afe380a14d2b2480e0`.
- Verified current `docs/media` inventory: only 11 files are present (avatar_cardigan.webp, five hero JPGs, five room JPGs). All 54 Shop illustration files are still missing. No claim is made that the avatar decodes correctly or that the PWA has been physically tested on Android.
- Latest `docs/index.html` blob SHA after catalog commit: `ee4991e4f31db19a4c6bc9294476e342ab906fd3`. Latest service worker cache version: `v11`.
- Next: generate and integrate real individual shop art, then the 10 outfit assets and distinct Focus art; verify the existing icons and avatar, then continue the functional/offline QA. Keep the approved Mira design and the exact scope of the original spec.


## Additional Shop rendering refinement (2026-12-16)
- Shop image behavior now hides the Lucide fallback only after the matching item image successfully loads; on image error the icon remains visible. This avoids showing an icon on top of future artwork.
- Commit: `686c3baab08e3606d7d6f4a19cb9950dfd8bca5b`.
- Validation workflow for the catalog commit passed (`49879979877`). The latest validation workflow for the handoff update was still running at last check; GitHub Pages deployment for the latest commit was queued. Recheck before claiming publication.

## Continuación de desarrollo (2026-12-16, sesión de reanudación)
- Se recuperó el documento original de especificaciones de Library y las referencias visuales históricas. La hoja de Mira aprobada mantiene pelo oscuro largo (un poco menos rizado / más lacio que la referencia inicial), gafas redondas finas, cardigan burdeos, top oscuro, jeans y zapatillas. No se cambió su identidad.
- Se verificó que el despliegue y la validación de GitHub Actions del commit previo `e4e627fcd6a02120781aa2440caec885dd7643ab` terminaron con éxito. Eso valida la comprobación automática existente, no una prueba real en Android.
- Se encontró y corrigió el uso de UTC para la fecha de calendario dentro de la app: las claves de día y semana ahora se construyen usando fecha local del dispositivo.
- Integración preparada en `docs/index.html`:
  - Home, Room y Me seleccionan `avatar_<prenda>.webp` según la ropa equipada, con respaldo al cardigan inicial.
  - Room intenta cargar habitaciones WEBP y objetos WEBP reales, conservando las habitaciones JPG y los iconos como respaldo mientras falten assets.
  - Focus busca escena y vídeo por actividad y capítulo (`<actividad>_scene_s<n>.jpg`, `<actividad>_loop_s<n>.mp4`), con fallback a la habitación del capítulo y a la ilustración de Mira.
  - “Check app files” ahora revisa el inventario completo requerido: shell, iconos, fuentes, 54 objetos, 10 avatares, 5 habitaciones WEBP, 5 retratos WEBP, 30 escenas y 30 vídeos; enumera los archivos que falten en vez de declarar que solo el núcleo está completo.
- Se amplió el precache tolerante a ausencias del service worker para incluir todo el manifiesto esperado de medios. Cache version actual: `v12`.
- Commits de esta sesión:
  - `1e4e26549d621d57d32baa1a792165bd24c1e8ee` — integración de avatares según ropa, recursos por capítulo y auditoría de archivos.
  - `ceb011d3649280316239e0dfc202f0703f9c9bbd` — precache completo de medios requeridos y versión v12.
- **No se han generado ni integrado los recursos gráficos que faltan.** La carpeta `docs/media` sigue necesitando los 54 objetos WEBP, 9 avatares adicionales, habitaciones y retratos WEBP, 30 escenas Focus y 30 vídeos MP4. Los hooks de integración y las rutas de respaldo no cuentan como esos entregables.
- La generación de vídeo es posible mediante Canva, pero la herramienta exige seleccionar guía de producción y confirmar por cada vídeo; no se ha generado ningún MP4. No afirmar que hay loops reales hasta comprobarlos.
- Aún no se ha ejecutado un test de navegador real, modo avión, consola, auditoría Chrome Android ni instalación física. No entregar prototipo final hasta completar el arte y esas pruebas.

### Ajustes funcionales adicionales (2026-12-16)
- Se detectó un fallo importante de persistencia: el script cargaba la clave antigua `mll`, pero guardaba bajo `my-little-life-v4`. Ahora lee primero la clave versionada y migra el valor antiguo si existe. Commit: `a6e1710219dbe1193ec3a718233c9400a33fade9`.
- Se corrigió el botón de la bandeja “Place” para colocar el objeto comprado en su ranura de habitación y guardar su posición, en vez de mostrar un control sin manejador.
- Tras estos cambios se elevó el service worker a cache `v13`. Commit: `722fce10d9cc6fab331d88c202439873ce3183be`.
- La validación automática del HTML/JS y del service worker debe comprobarse de nuevo para el último commit; las validaciones anteriores pasaron para commits previos. Las pruebas de interacción real y modo offline siguen pendientes.
- Validación de CI del checkpoint más reciente (commit `96f0ab7c4b7b3bb633c3856fc42f44b1e53b9c51`) completada con éxito: sintaxis JavaScript, service worker, comprobaciones mínimas de archivos offline y manifest. La publicación Pages para ese mismo commit seguía en curso en la última consulta. Esta CI no sustituye las pruebas manuales en navegador/Android.


## Nueva dirección acordada por la usuaria (2026-12-16)
Esta sección sustituye las restricciones visuales anteriores cuando entren en conflicto:
- La usuaria autoriza libertad creativa para simplificar y mejorar la aplicación; prioridad actual: que se vea bien, sea coherente, usable y funcione en Android.
- Ya no es obligatorio reproducir exactamente cada detalle de la antigua referencia visual ni completar todos los recuentos de assets antes de mejorar la app. No introducir complejidad innecesaria.
- Mantener como núcleo: Home, Tasks, Days/calendario, Focus, Room, Shop y Me; persistencia local; PWA instalable; uso offline.
- Se puede elegir una dirección visual unificada y pulida basada en la paleta acogedora ya existente, pero no generar collages como sustitutos de assets funcionales.
- No entregar ZIPs parciales ni declarar terminado lo que no se haya integrado y probado. Ser transparente con límites.
- No hay trabajo en segundo plano entre sesiones; continuar desde este handoff cuando la usuaria vuelva.

## Auditoría real de repositorio (2026-12-16, después del cambio de dirección)
- Se volvieron a leer docs/index.html, docs/manifest.json y docs/service-worker.js desde la rama main.
- El HTML conserva una PWA con contenedor móvil de 400px, navegación y estilos; manifest define modo standalone, orientación portrait y tema lavanda.
- El service worker actual declara VERSION = v13 y su lista de precache incluye rutas previstas para 54 objetos, 10 avatares, 5 habitaciones WEBP, 5 retratos WEBP, 30 escenas y 30 MP4. El precache omite silenciosamente recursos ausentes; por tanto, que una ruta figure en la lista no significa que el archivo exista ni que esté disponible offline.
- El inventario documentado en el handoff antes de esta auditoría decía que docs/media contenía solo 11 archivos (1 avatar, 5 hero JPG y 5 room JPG). La nueva auditoría leyó los archivos de código, pero no ha verificado un inventario binario actualizado; comprobarlo antes de cualquier afirmación.
- manifest.json declara lang: en; revisar el idioma y la experiencia de uso como parte de la mejora, sin cambiar idioma por suposición si hay contenido o preferencia no confirmados.
- La CI previa pasó en el commit indicado en la sección anterior; todavía no hay prueba confirmada en navegador móvil real ni instalación física Android.


## Ajuste de usabilidad móvil (2026-12-16)
- La usuaria pidió continuar sin más preguntas y autorizó simplificar/mejorar la app para priorizar apariencia y funcionalidad.
- Se modificó docs/index.html: viewport-fit=cover; en pantallas de hasta 520px la app ocupa el viewport real (100dvh/100svh), elimina el marco externo, respeta safe areas del dispositivo, mejora el espacio inferior de navegación y ajusta alturas para teléfonos bajos. En pantallas mayores se conserva el marco tipo teléfono.
- Se elevó el cache del service worker de v13 a v14 para invalidar el shell anterior tras el cambio visual.
- Commits: ae298e691aaf291eb106495df4266288c8258479 (layout móvil), 8153da222ccf9415deb37a3bc815b5943191dbd5 (cache v14).
- No se ha podido confirmar aún una ejecución de CI para el commit final ni acceder al sitio publicado desde el navegador de esta sesión. No afirmar que el despliegue o las pruebas en Android han pasado.
- Próximo trabajo: revisar funcionalidad de pantallas e idioma/flujo de onboarding; ejecutar CI y comprobar despliegue; resolver rutas offline y prueba de instalación. Mantener prioridad: una PWA sencilla, bonita y usable, no perseguir cantidades de recursos no esenciales.
