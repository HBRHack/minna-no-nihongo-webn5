# Data Dictionary — Studio Minna no Nihongo I (JLPT N5)

Definisi teknis lengkap atribut entitas dan Value Lists resmi (Mode B: menyertakan `Basis` dan `Source` untuk Gate #2 dan Gate #6).

## Entities

### PROFILE (`mnn_profiles_v3.profiles[id]`)

Menyimpan state belajar terisolasi per profil pengguna di `localStorage`.

| Attribute | Type | Required | Default | Validation | Description | Basis | Source |
|-----------|------|----------|---------|------------|-------------|-------|--------|
| id | string | Yes | `"default"` | unique key | ID unik profil (`"default"` atau `p_{timestamp}`) | `observed` | `web/app.js:256,322,5715` |
| name | string | Yes | `"Belajar Saya"` | `slice(0, 32)`, non-empty on create | Nama profil tampilan | `observed` | `web/app.js:257,5713` |
| userMode | string | Yes | `"teman"` | Enum `UserMode` | Mode UI (`teman` vs `perbaikan`) | `observed` | `web/app.js:258,311` |
| chapters | object | Yes | `{}` | map `1..25 -> ScoreRecord` | Progres kuis tata bahasa per bab | `observed` | `web/app.js:259,1022` |
| kana | object | Yes | `{}` | map `KanaSet -> ScoreRecord` | Skor kuis Kana | `observed` | `web/app.js:260,979` |
| refs | object | Yes | `{}` | map `refId -> ScoreRecord` | Skor kuis Referensi | `observed` | `web/app.js:261,992` |
| kotoba | object | Yes | object | `{ masteredIds, reviewIds, bestStreak, totalPlayed, chapterScores, wrongIdsByScope }` | Progres flashcard & kuis kotoba | `observed` | `web/app.js:262,284-294` |
| finalExam | object | No | `null` | `ScoreRecord \| null` | Skor terbaik Tes Akhir gabungan | `observed` | `web/app.js:263,1005` |
| wrongBank | object | Yes | `{}` | map `scopeKey -> string[]` | Daftar ID soal yang sedang salah | `observed` | `web/app.js:264,958` |
| seenBankIds | object | Yes | `{}` | map `babNum -> string[]` | Riwayat ID soal bank yang pernah dikerjakan | `observed` | `web/app.js:265,1042` |

### APP_PREFERENCES (`mnn_prefs_v3`) & THEME (`mnn_theme_mode_v1`)

Konfigurasi global per browser yang dibagikan lintas profil (dan ikut terbawa dalam backup JSON).

| Attribute | Type | Required | Default | Validation | Description | Basis | Source |
|-----------|------|----------|---------|------------|-------------|-------|--------|
| theme | string | Yes | `"dark"` | Enum `ThemeMode` | Mode tema CSS `data-theme` | `observed` | `web/app.js:484-510` |
| showRomaji | boolean | Yes | `true` | boolean | Toggle tampilan teks Romaji | `observed` | `web/app.js:216,234` |
| speechRate | number | Yes | `1.0` | Enum `SpeechRate` (`0.75 \| 1.0`) | Kecepatan dasar TTS `ja-JP` | `observed` | `web/app.js:217,235` |
| sortMode | string | No | `null` | Enum `SortMode` | Urutan daftar bab di sidebar | `observed` | `web/app.js:218,236` |
| kotobaEmojiSize | string | Yes | `"large"` | `large \| normal \| off` | Ukuran emoji pada kartu Kotoba | `observed` | `web/app.js:219,237` |
| kotobaRomajiMode | string | Yes | `"on"` | `on \| back \| off` | Aturan tampil romaji di flashcard | `observed` | `web/app.js:220,238` |
| kotobaQuizCount | int | Yes | `20` | `1..50` | Jumlah soal per sesi kuis kotoba | `observed` | `web/app.js:195-198,239` |
| kotobaBatchSize | string | Yes | `"5"` | `5 \| 10 \| 15 \| all` | Ukuran gelombang kartu flip | `observed` | `web/app.js:200-203,240` |
| voiceSwapGender | boolean | Yes | `false` | boolean | Tukar slot suara Pria ↔ Wanita | `observed` | `web/app.js:226,244` |
| finalSetup | object | Yes | `defaultFinalSetup()` | `sanitizeFinalSetup` | Konfigurasi Tes Akhir Bab 1–25 | `observed` | `web/app.js:152-193,229` |

### QUESTION_ITEM (`web/data/bank/bab-XX.json`)

Skema tunggal soal pilihan ganda bank soal per bab (total 2.125 soal).

| Attribute | Type | Required | Default | Validation | Description | Basis | Source |
|-----------|------|----------|---------|------------|-------------|-------|--------|
| id | string | Yes | — | regex `^b{bab}-{nn}$` | ID soal berurutan per bab | `observed` | `tools/validate-bank.mjs:75-76` |
| bab | int | Yes | — | `1..25` sesuai nama file | Nomor bab | `observed` | `tools/validate-bank.mjs:77` |
| type | string | Yes | `"mcq"` | literal `"mcq"` | Tipe pertanyaan | `observed` | `tools/validate-bank.mjs:81` |
| badge | string | Yes | — | non-empty string | Label topik singkat soal | `observed` | `tools/validate-bank.mjs:83-87` |
| prompt | string | Yes | — | non-empty, unik per bab, JP check | Kalimat soal bahasa Jepang | `observed` | `tools/validate-bank.mjs:83,115-125` |
| promptRomaji | string | Yes | — | non-empty string | Transliterasi romaji prompt | `observed` | `tools/validate-bank.mjs:83-87` |
| sub | string | Yes | — | non-empty string | Instruksi / terjemahan Indonesia | `observed` | `tools/validate-bank.mjs:83-87` |
| options | array | Yes | — | length === 4, `{jp, romaji}`, `jp` unik | 4 opsi jawaban | `observed` | `tools/validate-bank.mjs:89-108` |
| answer | int | Yes | — | integer `0..3` | Indeks jawaban benar | `observed` | `tools/validate-bank.mjs:110-112` |
| explain | string | Yes | — | non-empty string | Penjelasan aturan tata bahasa | `observed` | `tools/validate-bank.mjs:83-87` |
| section | string | Conditional | — | `^[ABCD]\s+·` khusus Bab 17 | Filter 4 tema Bab 17 | `observed` | `tools/validate-bank.mjs:78-80` |

### KAIWA_DIALOG (`window.MNN_KAIWA[bab]`)

Struktur dialog percakapan per bab untuk pemutar audio & validator `validate-kaiwa.mjs`.

| Attribute | Type | Required | Default | Validation | Description | Basis | Source |
|-----------|------|----------|---------|------------|-------------|-------|--------|
| bab | int | Yes | — | `1..25` | Nomor bab kaiwa | `observed` | `tools/validate-kaiwa.mjs:101` |
| title | string | Yes | — | non-empty string | Judul percakapan | `observed` | `tools/validate-kaiwa.mjs:102` |
| scene | string | Yes | — | non-empty string | Konteks adegan | `observed` | `tools/validate-kaiwa.mjs:103` |
| intro / outro | object | Yes | — | `{speaker, gender, tempo?, jp, romaji, id}` | Narasi pembuka/penutup CD | `observed` | `tools/validate-kaiwa.mjs:74-89,104-105` |
| roles | array | Yes | — | length >= 2, unique `id`, valid `gender`/`tempo` | Daftar tokoh dialog | `observed` | `tools/validate-kaiwa.mjs:107-133` |
| lines | array | Yes | — | length >= 7, unique `jp`, valid `speakerId` | Baris dialog terurut | `observed` | `tools/validate-kaiwa.mjs:135-187` |
| tips | array | Yes | — | length >= 2, non-empty strings | Tips budaya/percakapan | `observed` | `tools/validate-kaiwa.mjs:195-203` |

## Value Lists (Acuan Gate #6)

### UserMode (`profile.userMode`)
| Code | Label | Description | Source |
|------|-------|-------------|--------|
| `teman` | Mode Teman (Bersih) | Urutan bab 1–25, label prioritas netral | `web/app.js:258,447-450` |
| `perbaikan` | Mode Diagnostik | Urutan zona merah→hijau, tampil skor lama | `web/app.js:258,449,5805` |

### ZoneCode (`ch.zone`)
| Code | Label | Description | Source |
|------|-------|-------------|--------|
| `red` | Zona Merah (0/4) | Rank 1 prioritas diagnostik | `web/app.js:19` |
| `orange` | Zona Oranye (1/4) | Rank 2 prioritas diagnostik | `web/app.js:20` |
| `amber` | Zona Kuning (2/4) | Rank 3 prioritas diagnostik | `web/app.js:21` |
| `green` | Zona Hijau (3–4/4) | Rank 4 prioritas diagnostik | `web/app.js:22` |

### VoiceGender & TempoKeys (`KAIWA` & `TTS`)
| List | Allowed Values | Description | Source |
|------|----------------|-------------|--------|
| `Gender` | `male`, `female`, `neutral` (runtime only) | Validator Kaiwa hanya izinkan `male` / `female` | `tools/validate-kaiwa.mjs:83,126,175`, `web/app.js:724` |
| `TempoKeys` | `berwibawa`, `tenang`, `normal`, `lincah` | Faktor kecepatan bicara per tokoh | `tools/validate-kaiwa.mjs:19`, `web/app.js:587-598` |
| `FinalTimerMode` | `none`, `per_q`, `total_60` | Mode timer Tes Akhir | `web/app.js:145,176` |
| `FinalCorrectionMode` | `drill`, `end` | Koreksi langsung vs di akhir ujian | `web/app.js:148,179` |
| `KotobaMode` | `flip`, `quiz`, `recall`, `final` | Mode latihan Kotoba | `web/app.js:354` |

## Data Flow Summary

| Source | Target | Data | Frequency | Method |
|--------|--------|------|-----------|--------|
| `web/data/bank/bab-XX.json` | `web/data/bank/bab-XX.js` | Array `QUESTION_ITEM` | Build-time (manual CLI) | `node tools/build-bank.mjs` |
| `web/data/*.js` | `window.*` globals → `app.js` | Modul, Kotoba, Kana, Kaiwa, Ref, Bank | On page load | `<script defer/sync>` |
| `web/app.js` state | `localStorage` | `PROFILE_STORE`, `APP_PREFERENCES`, `THEME` | On user action | `persistProfiles()`, `persistPrefs()` |
| `PROFILE` + `APP_PREFERENCES` | File `.json` (Blob download / FileReader) | Full backup JSON v3 | On-demand | `btnExportJson` / `importInput` |
