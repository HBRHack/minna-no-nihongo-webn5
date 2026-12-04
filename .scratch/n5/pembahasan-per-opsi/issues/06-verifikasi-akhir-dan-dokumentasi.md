# 06 — Fase 6: Verifikasi Akhir & Dokumentasi

**What to build:** Pastikan seluruh 2.125 soal N5 punya `quickAnswer` + 4 `optionExplains`, tidak ada regresi, dan dokumentasikan hasilnya.

**Blocked by:** 05 — Fase 5

**Status:** done

## Checklist

- [x] `node tools/validate-bank.mjs --all` → 0 error, `upgradedCount` = 2.125
- [x] Cek struktural: setiap `optionExplains.length === options.length`
- [x] Cek prefiks: indeks `answer` = `BENAR:`/`KUNCI:`, sisanya `SALAH:`/`BUKAN KUNCI:`
- [x] `node tools/build-bank.mjs` → `bab-*.js` sinkron dengan JSON
- [x] Smoke test UI terotomasi (`shared-core.js` renderer mode Desktop `opt-exp` & Mobile `m-opt-exp` pada 2.125 soal + `test-router.mjs` + `node --check` 4 skrip UI; klik langsung di Chrome belum dijalankan karena `DevToolsActivePort` tidak aktif)
- [x] Update `README.md` bagian bank soal (angka cakupan 2.125)
- [x] Update spec ini: Status → **selesai**, tanggal
- [x] Commit dokumentasi, tanpa push

## Catatan

- Verifikasi dilakukan setelah semua fase, bukan per fase, agar angka akhir pasti.
- Jika ada soal yang ternyata ambigu, perbaiki penjelasannya — jangan dihapus.

## Comments

**2026-12-04 — selesai.** Seluruh pemeriksaan akhir Fase 6 lulus tanpa error:
- `node 01-minna-no-nihongo-n5/tools/validate-bank.mjs --all`: `Diperiksa: 25 file, 2125 soal (2125 soal dilengkapi quickAnswer + 4 optionExplains). OK: semua file yang diperiksa valid.`
- Cek struktural & sinkronisasi 25 bab (`bab-01..25.json` ↔ `bab-01..25.js` / `window.MNN_BANK[1..25]`): `2125/2125` soal valid, `optionExplains.length === options.length`, prefiks `BENAR:`/`KUNCI:` tepat pada indeks `answer`, `0` error.
- Cek sintaks & router UI: `node --check` pada `shared-core.js`, `app.js`, `mobile/mobile.js`, dan `router.js` lulus; `node tools/test-router.mjs` (`11/11` lulus).
- Smoke test renderer UI terotomasi lewat `window.MNN_SHARED` (`shuffleQuestionOptions`, `getQuestionQuickAnswer`, `renderOptionBreakdownHtml` mode Desktop `opt-exp` dan Mobile `m-opt-exp`) terhadap seluruh **2.125/2.125** soal: `0` error, `0` fallback, tepat 4 kartu opsi A–D & 1 badge `is-correct` di setiap soal. *(Catatan transparan: subagent browser Chrome DevTools gagal terhubung karena `DevToolsActivePort` belum aktif di Chrome user, sehingga klik interaktif langsung di jendela Chrome dapat dicoba terpisah bila diinginkan.)*
- `01-minna-no-nihongo-n5/README.md` dan `spec.md` (`Status: selesai — 2.125 dari 2.125 soal`) telah diperbarui dan di-commit lokal tanpa push.
