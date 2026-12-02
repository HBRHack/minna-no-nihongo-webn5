# 01 — Foundation: N4 PWA Shell, Storage Namespace, & Test Seams

**What to build:** Pondasi aplikasi N4 yang terisolasi penuh dari N5 — shell PWA offline (single `ASSET_VERSION`, precache JS saja tanpa duplikasi JSON), server lokal zero-cache (port default `8766`), kontrak store `mnn_n4_*` dengan penanganan `QuotaExceededError`, helper `upsertBestScore()`, serta 3 test seam awal (CLI validator runner, `node:test` domain engine, dan HTTP smoke check).

**Blocked by:** None — can start immediately.

**Status:** resolved

- [x] Server lokal menyajikan aplikasi web dengan header no-cache di port default `8766` (konfigurabel lewat argumen CLI)
- [x] Store profil & preferensi memakai namespace terisolasi `mnn_n4_profiles_v1`, `mnn_n4_prefs_v1`, `mnn_n4_theme_mode_v1`, ID profil memakai UUID/random-safe, dan `QuotaExceededError` memicu peringatan UI
- [x] Service Worker mem-precache aset shell + data JS saja dengan satu sumber `ASSET_VERSION`
- [x] Minimal 1 happy-path test dan 1 error-path test berjalan hijau melalui `node:test` pada seam domain/storage
- [x] Fondasi `/mobile/` paritas N5 v30: strict hard-override HP ke `/mobile/` (`route-guard.js` & `device.js`), Tablet/PC 2 mode, limitasi 6 tab (`kotoba`, `kquiz`, `mquiz`, `kaiwa`, `refs`, `kanji`), dual-shell `sw.js`, dan `_redirects`
- [x] Peringatan awal sekali saja sebelum menyentuh materi N4 (`prereq-gate.js`, `mnn_n4_prereq_n5_ack_v1`): menanyakan pemahaman materi N5 sebelumnya; jika belum paham, alihkan ke `https://minna-no-nihongo-n5.netlify.app`

## Comments

- Foundation N4 selesai dibangun di `02-minna-no-nihongo-n4/` (`serve.py`, `web/core/{config,device,edition,furigana,route-guard,store,theme-boot}.js`, `web/{index.html,styles.css,app.js,sw.js,manifest.webmanifest,_redirects}`, `web/mobile/{index.html,mobile.css,mobile.js,manifest.webmanifest}`, `web/data/bootstrap.js`, `tools/{build-bank,validate-bank,validate-kaiwa,check-version-sync}.mjs`, `tests/{core,smoke-http}.test.mjs`).
- Kebijakan Wajib Edisi 2 (`第2版`) & isolasi materi Edisi 1 (`ed: [1]` / `legacyOnly: true`, hanya diuji jika `includeLegacyEdition: true`) ditegakkan di ADR-0002, `edition.js`, `store.js`, `app.js`, `mobile.js`, serta `validate-bank.mjs` & `validate-kaiwa.mjs`.
- Strict `/mobile/` & Limitasi Fitur HP (paritas N5 v30) ditegakkan di ADR-0003, `route-guard.js`, `device.js`, `mobile/{index.html,mobile.js}`, dan dual-shell `sw.js`.
- Verifikasi: `node --test tests/core.test.mjs tests/smoke-http.test.mjs` (6/6 pass), `check-version-sync.mjs` OK (desktop 7 ref, mobile 6 ref, bebas `.json`), `validate-bank.mjs --allow-empty` OK, `validate-kaiwa.mjs --allow-empty` OK.

