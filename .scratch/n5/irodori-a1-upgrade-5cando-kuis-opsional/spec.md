# Spec: Upgrade Irodori A1 N5 — 5 Soal Uji Can-Do, Bank 20 Soal/Bab & Kuis Akhir Opsional

**Status:** `done` *(2026-12-28 — seluruh Tiket 01–07 selesai; **395** Uji Can-Do + **360** Kuis Bab = **755** soal total)*  
**Context:** `01-minna-no-nihongo-n5/web/irodori/` (terisolasi ketat dari N4 A2, N3 B1, dan data Minna no Nihongo I Ed. 2)  
**Cakupan Level:** **Khusus N5 — Irodori A1 Nyuumon** (N4 A2 yang sudah 5 soal/Can-Do dan N3 B1 tidak disentuh)  
**Baseline Saat Ini:**
- Uji Can-Do: **79 Can-Do × 2 soal = 158 soal** (`type-answer: 59`, `audio-choice: 61`, `reading-choice: 38`); salah 1 soal langsung stop paksa.
- Kuis Bab: **18 Bab = 97 soal** (`Bab 1–9, 11–12`: 5 soal; `Bab 10, 13–18`: 6 soal).
- Kuis Hub (`#/quiz-hub`): 6 preset kaku tanpa mode kustom / simulasi ujian akhir.

---

## 1. Tujuan

Meningkatkan kedalaman evaluasi dan fleksibilitas latihan di **Irodori A1 N5**:

1. Menaikkan seluruh **79 Uji Can-Do** dari 2 soal menjadi **5 soal seimbang** (**158 → 395 soal**, **+237 soal**) dengan alur lanjut sampai soal ke-5, **KKM 4/5 (80%)**, dan **badge khusus Sempurna 5/5 (100%)**.
2. Memperluas bank **Kuis Per Bab** dari 5–6 soal menjadi **20 soal/bab** (**97 → 360 soal**, **+263 soal**) dengan default sesi **10 soal paling jarang keluar (`0/N`)** dan opsi `10 / 20`.
3. Menambahkan **Kuis Kustom / Ujian Akhir Irodori** ala Ujian Akhir Minna N5 di `#/quiz-hub` tanpa menghapus 6 preset cepat yang sudah ada.

---

## 2. Tiga Pilar Desain Terkunci (`/grill-me`)

### Pilar 1 — Uji Can-Do `2 → 5` Soal (`79` Can-Do · `158 → 395` soal)
- **Komposisi wajib per Can-Do:** **3 soal pilihan** (`audio-choice` / `reading-choice`, adaptif terhadap keterampilan Can-Do) + **2 soal isian aktif** (`type-answer` / blok kana + forgiveness romaji).
- **Preservasi data lama:** 2 soal existing (`cXX-a`, `cXX-b`) dipertahankan; tambahkan 3 soal baru (`cXX-c`, `cXX-d`, `cXX-e`) agar genap `3` pilihan + `2` `type-answer`.
- **Alur sesi & aturan kelulusan:**
  - **Tidak lagi stop paksa saat salah 1 soal** — sesi berjalan sampai soal ke-5.
  - Di akhir sesi, tampil skor akhir, daftar review soal yang salah beserta jawaban benar, audio, dan `explain`.
  - **Lulus Teruji (`verified`):** skor **≥ 4/5 (KKM 80%)**.
  - **Badge/tanda khusus Sempurna:** skor **5/5 (100%)** (tetap kompatibel mundur dengan rekaman store lama seperti `score: "2/2"`).
  - **Belum lulus (`< 4/5`):** tercatat di `candoTestLog` sebagai `test_fail` lengkap dengan skor + ringkasan salah + tombol **Coba Ulang**.

### Pilar 2 — Bank Kuis Per Bab `5–6 → 20` Soal (`18` Bab · `97 → 360` soal)
- Setiap bab di `bab-01-06.js`, `bab-07-12.js`, dan `bab-13-18.js` diperkaya hingga tepat **20 soal unik**.
- Di `#/bab/X/quiz`, sesi default mengambil **10 soal dari 20** dengan prioritas **paling jarang keluar (`0/N`)** lewat `orderLeastSeen`.
- Tambah pemilih jumlah sesi: **`10 soal` (default)** / **`20 soal` (lengkap)** (di-clamp otomatis bila bank bab belum penuh selama pengerjaan bertahap).
- Layar review akhir menampilkan **seluruh opsi A/B/C/D** dengan tanda jawabanmu vs jawaban benar, audio, dan `explain`.

### Pilar 3 — Kuis Akhir / Hub Opsional ala Ujian Akhir Minna N5 (`#/quiz-hub`)
- **6 preset cepat** yang sudah ada (`wave-1`, `wave-2`, `wave-3`, `all-10`, `all-20`, `wrong`) tetap dipertahankan.
- Tambah tab/panel **"⚙️ Kuis Kustom / Ujian Akhir Irodori"**:
  - **Cakupan Bab:** centang bebas per bab (`Bab 1–18`), shortcut per Gelombang (`Gelombang 1 / 2 / 3`), atau Semua (`1–18`).
  - **Jumlah Soal:** `10 / 20 / 30 / 50 / Semua` (di-clamp ke ukuran pool, prioritas `0/N`).
  - **Sumber Soal:**
    - `Skenario Bab` (pool akhir 360 soal)
    - `Soal Pilihan Can-Do` (`audio-choice` + `reading-choice`, pool akhir 237 soal)
    - `Campuran` (Skenario Bab + Pilihan Can-Do)
    - `Bank Salah`
  - **Mode Sesi:**
    - **Santai:** pembahasan langsung per soal.
    - **Simulasi Ujian Akhir:** timer opsional (atau tanpa timer), navigator nomor soal, **tandai ragu-ragu**, **modal konfirmasi selesai** (posisi aman), dan **pembahasan lengkap A/B/C/D di akhir**.

---

## 3. Standar Konten & Review

1. **Kana Murni** (kebijakan Irodori A1 Nyuumon: **0 Kanji** pada teks Jepang prompt/opsi/jawaban/audio).
2. **Romaji opsional:** isi `optionRomajis` / `answerRomaji` dengan rapi agar toggle `R: ON/OFF` bekerja di seluruh soal.
3. **Audio TTS aman:** teks `audio` menggunakan kana murni `ja-JP` tanpa simbol aneh.
4. **Format pembahasan:** tampilkan semua opsi **A/B/C/D** (tanda jawabanmu vs jawaban benar) + tombol audio + `explain` tajam yang menjelaskan alasan jawaban benar dan jebakan utama (tidak mewajibkan migrasi `optionExplains` per opsi agar file tetap ringan dan konsisten dengan 97 soal lama).

---

## 4. Ringkasan Kuantitatif Per Gelombang

| Gelombang | Bab | Can-Do | Soal Can-Do (`lama → target`) | Tambahan Can-Do | Kuis Bab (`lama → target`) | Tambahan Kuis |
|---|---|---|---|---|---|---|
| Gelombang 1 | Bab 1–6 | `01–25` (25) | `50 → 125` | **+75** (~44 pilihan, ~31 ketik) | `30 → 120` | **+90** (+15/bab) |
| Gelombang 2 | Bab 7–12 | `26–51` (26) | `52 → 130` | **+78** (~46 pilihan, ~32 ketik) | `31 → 120` | **+89** (Bab 10: +14; lainnya: +15) |
| Gelombang 3 | Bab 13–18 | `52–79` (28) | `56 → 140` | **+84** (~48 pilihan, ~36 ketik) | `36 → 120` | **+84** (+14/bab) |
| **Total** | **18 Bab** | **79** | **`158 → 395`** | **+237** | **`97 → 360`** | **+263** |

---

## 5. Daftar Tiket & Dependensi

1. [01 — Upgrade Engine UI: Uji Can-Do 5 Soal (4/5), Kuis Bab 10/20 & Kuis Akhir Opsional](./issues/01-engine-ui-uji-cando-5soal-kuis-bab-dan-kuis-akhir-opsional.md) — **`done`** *(2026-12-28)*
2. [02 — Bank 5 Soal Uji Can-Do Gelombang 1 (Bab 1–6 / Can-Do 01–25)](./issues/02-bank-5-soal-cando-gelombang-1-bab-01-06.md) — **`done`** *(2026-12-28; 125 soal)*
3. [03 — Bank 5 Soal Uji Can-Do Gelombang 2 (Bab 7–12 / Can-Do 26–51)](./issues/03-bank-5-soal-cando-gelombang-2-bab-07-12.md) — **`done`** *(2026-12-28; 130 soal)*
4. [04 — Bank 5 Soal Uji Can-Do Gelombang 3 (Bab 13–18 / Can-Do 52–79) + Final Gate](./issues/04-bank-5-soal-cando-gelombang-3-bab-13-18.md) — **`done`** *(2026-12-28; 140 soal — **Final Can-Do Gate 395/395 PASS**)*
5. [05 — Bank 20 Soal Kuis Bab Gelombang 1 (Bab 1–6)](./issues/05-bank-20-soal-kuis-bab-gelombang-1-bab-01-06.md) — **`done`** *(2026-12-28; 120 soal, `5/5/5/5`)*
6. [06 — Bank 20 Soal Kuis Bab Gelombang 2 (Bab 7–12)](./issues/06-bank-20-soal-kuis-bab-gelombang-2-bab-07-12.md) — **`done`** *(2026-12-28; 120 soal, `5/5/5/5`)*
7. [07 — Bank 20 Soal Kuis Bab Gelombang 3 (Bab 13–18) + Final Gate](./issues/07-bank-20-soal-kuis-bab-gelombang-3-bab-13-18.md) — **`done`** *(2026-12-28; 120 soal, `5/5/5/5` — **Final Quiz Bank Gate 360/360 PASS**)*

---

## 6. Guard & Pengujian Wajib

- `tools/validate-irodori-a1.mjs` (bertahap: kompatibel selama gelombang berjalan, lalu diketatkan ke exact `5` soal/Can-Do pada Tiket 04 dan exact `20` soal/bab pada Tiket 07).
- `tools/test-cando-verified.mjs` (KKM `>= 4/5`, badge `5/5`, backward compatibility rekaman lama `"2/2"`).
- `tools/test-global-kotoba-search.mjs` (tidak ada regresi pada pencarian Irodori A1).
- `node --check` pada `web/irodori/irodori.js`, `web/irodori/irodori-tools.js`, dan semua file data yang diubah.
- Mobile Zero-JFT Policy tetap terjaga (`0` kemunculan `/\bjft\b|linkJftN5/i` di `web/mobile/`).
- Perbarui skeleton N5: `codemap.py update . && codemap.py check-update` berstatus `FRESH`.
