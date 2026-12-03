# 06 — Fase 6: Verifikasi Akhir & Dokumentasi

**What to build:** Pastikan seluruh 2.125 soal N5 punya `quickAnswer` + 4 `optionExplains`, tidak ada regresi, dan dokumentasikan hasilnya.

**Blocked by:** 05 — Fase 5

**Status:** ready-for-agent

## Checklist

- [ ] `node tools/validate-bank.mjs --all` → 0 error, `upgradedCount` = 2.125
- [ ] Cek struktural: setiap `optionExplains.length === options.length`
- [ ] Cek prefiks: indeks `answer` = `BENAR:`/`KUNCI:`, sisanya `SALAH:`/`BUKAN KUNCI:`
- [ ] `node tools/build-bank.mjs` → `bab-*.js` sinkron dengan JSON
- [ ] Smoke test UI: buka kuis beberapa bab (desktop + mobile), pastikan panel A–D tampil
- [ ] Update `README.md` bagian bank soal (angka cakupan 2.125)
- [ ] Update spec ini: Status → **selesai**, tanggal
- [ ] Commit dokumentasi, tanpa push

## Catatan

- Verifikasi dilakukan setelah semua fase, bukan per fase, agar angka akhir pasti.
- Jika ada soal yang ternyata ambigu, perbaiki penjelasannya — jangan dihapus.
