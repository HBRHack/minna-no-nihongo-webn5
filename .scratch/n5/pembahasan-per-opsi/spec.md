# Spec: Pembahasan per Opsi (`quickAnswer` + `optionExplains`) — N5

Status: **100% terisi** — 2.125 dari 2.125 soal (2026-12-04; menunggu Fase 6 smoke test UI & README)

## Masalah

Bank soal N5 sudah punya `explain` (satu paragraf) di semua soal, tetapi
pembahasan **per opsi** awalnya hanya ada di sebagian kecil soal. Kini seluruh
**2.125 soal (100%)** telah dilengkapi `quickAnswer` + 4 `optionExplains`:

| | Jumlah | Sudah | Bolong |
| :--- | ---: | ---: | ---: |
| Total bank | 2.125 | 2.125 (100%) | **0** |
| Non-kosakata (pola/partikel/konjugasi) | 1.756 | 1.756 (100%) | **0** |
| Kosakata | 369 | 369 (100%) | **0** |

Akibatnya UX kuis tidak konsisten: soal yang punya `optionExplains` menampilkan
umpan balik A–D, soal sebelahnya hanya menampilkan `explain`. Aplikasi tetap
aman karena `web/shared-core.js` punya fallback ke `explain`, tetapi pengalaman
belajarnya tambal-sulam.

Sebaran bolongnya semula tidak merata: Bab 16, 21, 22, 23, 25 **nol** soal
ber-pembahasan (Fase 1 tuntas + kosakata dilengkapi = 100/100 per bab); Bab 18–19
semula hanya 4 (Fase 2 tuntas + kosakata dilengkapi = 100/100 per bab); Bab 1–6
semula hanya 4 per bab (Fase 3 tuntas + audit kualitas + 52 kosakata dilengkapi = 50/50 per bab);
Fase 4 (Bab 07–15, 17, 20, 24) telah diaudit & dipoles beserta Fase 5 (+159 kosakata) sehingga **seluruh 25 bab kini 100% terisi (0 bolong)**.

## Keputusan

| Aspek | Keputusan | Alasan |
| :--- | :--- | :--- |
| Prioritas | **Non-kosakata dulu, tuntas per bab** | Pola, partikel, dan konjugasi paling butuh penjelasan kenapa opsi lain salah. |
| Kosakata | **Pendek saja**, dikerjakan terakhir | Penjelasan opsi kosakata berpola (`SALAH: artinya X, bukan Y`); tidak perlu esai. |
| Cakupan | **100% soal** (1.885 sisa) | Menghilangkan bolong, bukan menambah sampel acak. |
| Urutan | Per **fase/gelombang**, di dalamnya per bab | Bab kosong dulu agar tidak ada bab yang terlihat "belum digarap". |
| Commit | **Satu commit per bab**, tanpa push | Diff kecil, mudah di-review dan di-revert. |
| Sumber kebenaran | `explain` tiap soal + aturan Minna no Nihongo N5 | Pembahasan opsi tidak boleh bertentangan dengan `explain`. |

### Aturan isi

1. `optionExplains` wajib **tepat sebanyak `options`** (4 string), urut sesuai opsi.
2. Soal biasa: indeks `answer` diawali `BENAR: `, sisanya `SALAH: `.
   Soal "manakah yang salah/benar": `KUNCI: ` / `BUKAN KUNCI: `.
3. Non-kosakata: sebut alasannya (kelompok kata kerja, perubahan bunyi, fungsi partikel, konjugasi).
4. Kosakata: satu klausa per opsi, tanpa esai.
5. **Dilarang kanji telanjang** di `quickAnswer`/`optionExplains` — pakai kana atau `漢字[かな]`.
6. Dilarang kosakata Edisi 1 yang ada di `OBSOLETE_ED1_WORDS` (`tools/validate-bank.mjs`).
7. Jangan mengubah `options`, `answer`, `explain`, atau field lain.

## Fase

| Fase | Isi | Soal | Issue |
| :--- | :--- | ---: | :--- |
| 1 | Bab kosong: 16, 21, 22, 23, 25 | 414 | `issues/01-…` |
| 2 | Bab tipis: 18, 19 | 172 | `issues/02-…` |
| 3 | Bab 01–06 | 224 | `issues/03-…` |
| 4 | Sisa bab Tier S/A: 07–15, 17, 20, 24 | 778 | `issues/04-…` |
| 5 | Kosakata semua bab (pendek) | 297 | `issues/05-…` |
| — | Verifikasi akhir & dokumentasi | — | `issues/06-…` |

## Protokol per bab

1. Kumpulkan soal di bab itu yang belum punya `quickAnswer` + 4 `optionExplains`.
2. Tambahkan entri ke `tools/enrich-bab-<NN>.mjs` (atau `tools/enrich-option-explains.mjs`).
3. Jalankan script → `node tools/validate-bank.mjs --bab=<NN>` harus OK.
4. Spot-check 5 soal acak: pastikan analisis gramatiknya benar, bukan sekadar lolos validator.
5. `node tools/build-bank.mjs` (regenerasi `bab-<NN>.js`).
6. Commit `feat(n5): pembahasan per opsi bab <NN>` — **jangan push**.
7. Update checklist di issue fase terkait.

## Berkas

| Berkas | Perubahan |
| :--- | :--- |
| `web/data/bank/bab-*.json` | Sumber data; tambah `quickAnswer` + `optionExplains`. |
| `web/data/bank/bab-*.js` | Hasil generate `tools/build-bank.mjs` — jangan edit manual. |
| `tools/enrich-bab-<NN>.mjs` / `tools/enrich-option-explains.mjs` | Tabel `id → quickAnswer + optionExplains`, idempoten. |
| `tools/validate-bank.mjs` | Validator; tidak diubah kecuali ada aturan baru. |

## Verifikasi

- `node tools/validate-bank.mjs --all` → 0 error, `upgradedCount` = 2.125.
- Setiap soal ber-`quickAnswer` punya `optionExplains.length === options.length`.
- Prefiks benar/kunci konsisten dengan indeks `answer`.
- Spot-check manual per bab (minimal 5 soal).

## Di luar cakupan

- Bank N4, N3, N2 — konteks terpisah, jangan dicampur.
- Perubahan UI/mobile/sw N5 yang belum di-commit — bukan bagian spec ini.
- Menerjemahkan `explain` lama; fokus hanya menambah field baru.
