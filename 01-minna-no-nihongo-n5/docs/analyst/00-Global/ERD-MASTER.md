# ERD-MASTER: Studio Minna no Nihongo I (JLPT N5)

Model data logis dari sistem berbasis `localStorage` + dataset statis `window.*` & JSON bank (`web/app.js`, `web/data/`).

## Entity Relationship Diagram

```mermaid
erDiagram
    PROFILE_STORE ||--|{ PROFILE : "menyimpan"
    PROFILE ||--o{ CHAPTER_PROGRESS : "melacak skor bab"
    PROFILE ||--o{ WRONG_BANK_ENTRY : "menyimpan salah"
    PROFILE ||--o{ SEEN_BANK_ENTRY : "melacak riwayat"
    PROFILE ||--o{ KOTOBA_PROGRESS : "melacak kata"
    PROFILE ||--o| FINAL_EXAM_SCORE : "skor terbaik"
    APP_PREFERENCES ||--|| FINAL_SETUP : "mengandung"
    CHAPTER_MODULE ||--|{ QUESTION_ITEM : "memiliki bank"
    CHAPTER_MODULE ||--o{ KOTOBA_ITEM : "memiliki kosakata"
    CHAPTER_MODULE ||--|| KAIWA_DIALOG : "memiliki dialog"
    KAIWA_DIALOG ||--|{ KAIWA_ROLE : "berperan"
    KAIWA_DIALOG ||--|{ KAIWA_LINE : "berisi baris"
    REFERENCE_CATEGORY ||--|{ QUESTION_ITEM : "kuis referensi"

    PROFILE_STORE {
        string active_id FK "ID profil aktif"
        json profiles_map "Map id -> PROFILE"
    }
    PROFILE {
        string id PK "e.g. default / p_timestamp"
        string name "Max 32 chars"
        string user_mode "teman | perbaikan"
    }
    APP_PREFERENCES {
        boolean show_romaji "Default true"
        float speech_rate "0.75 | 1.0"
        string sort_mode "book | priority | null"
        string theme "dark | light"
        boolean voice_swap_gender "Swap M/F TTS"
        string voice_male_uri "Manual override URI"
        string voice_female_uri "Manual override URI"
    }
    FINAL_SETUP {
        json selected_babs "Array int 1..25"
        int quota_per_bab "1..10"
        int total_desired "1..250"
        string sync_mode "quota | custom_total"
        string timer_mode "none | per_q | total_60"
        int per_q_seconds "5..300"
        string correction_mode "drill | end"
    }
    CHAPTER_PROGRESS {
        string profile_id FK "Ref PROFILE.id"
        int bab_num PK "1..25"
        int correct "Skor benar terbaik"
        int total "Total soal sesi"
        int best_pct "0..100 (>=80 tuntas)"
        int attempts "Jumlah percobaan"
    }
    WRONG_BANK_ENTRY {
        string profile_id FK "Ref PROFILE.id"
        string scope_key PK "ch_N | kana_* | ref_* | final_exam"
        string question_id PK "Ref QUESTION_ITEM.id"
    }
    SEEN_BANK_ENTRY {
        string profile_id FK "Ref PROFILE.id"
        int bab_num PK "1..25"
        string question_id PK "Ref QUESTION_ITEM.id"
    }
    KOTOBA_PROGRESS {
        string profile_id FK "Ref PROFILE.id"
        json mastered_ids "Array card_id"
        json review_ids "Array card_id"
        int best_streak "Streak tertinggi"
        int total_played "Total kartu dimainkan"
    }
    FINAL_EXAM_SCORE {
        string profile_id FK "Ref PROFILE.id"
        int correct "Skor terbaik"
        int total "Total soal"
        int best_pct "0..100"
        int attempts "Jumlah percobaan"
    }
    CHAPTER_MODULE {
        int num PK "1..25"
        string zone "red | orange | amber | green"
        string old_score "e.g. 0/4 .. 4/4"
        string title "Judul bab"
        int bank_size "50 | 75 | 100"
    }
    QUESTION_ITEM {
        string id PK "b{bab}-{nn} / fe_N"
        int bab FK "1..25"
        string type "mcq"
        string badge "Topik singkat"
        string prompt "Teks soal JP"
        string prompt_romaji "Romaji soal"
        string sub "Instruksi ID"
        json options "4 objek jp+romaji"
        int answer "0..3"
        string explain "Penjelasan aturan"
    }
    KOTOBA_ITEM {
        string id PK "k{bab}_{n}"
        int bab FK "1..25"
        string kana "Kana/bacaan"
        string kanji "Opsional"
        string romaji "Transliterasi"
        string arti "Makna Indonesia"
    }
    KAIWA_DIALOG {
        int bab PK,FK "1..25"
        string title "Judul kaiwa"
        string scene "Deskripsi adegan"
        json intro "Objek narator intro"
        json outro "Objek narator outro"
    }
    KAIWA_ROLE {
        int bab FK "Ref KAIWA_DIALOG.bab"
        string id PK "Slug tokoh"
        string name "Nama JP"
        string gender "male | female"
        string tempo "berwibawa | tenang | normal | lincah"
    }
    KAIWA_LINE {
        int bab FK "Ref KAIWA_DIALOG.bab"
        string speaker_id FK "Ref KAIWA_ROLE.id"
        string jp "Teks dialog"
        string tts "Override bacaan opsional"
        string romaji "Transliterasi"
        string id_trans "Terjemahan ID"
    }
    REFERENCE_CATEGORY {
        string id PK "warna | waktu | ..."
        string title "Judul kategori"
        json groups "Grup item referensi"
    }
```

## Entity Details (Master — Mode B Provenance)

### PROFILE_STORE & PROFILE (`localStorage: mnn_profiles_v3`)

| Attribute | Type | Required | Default | Description | Basis | Source |
|-----------|------|----------|---------|-------------|-------|--------|
| active_id | string | Yes | `"default"` | ID profil aktif saat ini | `observed` | `web/app.js:302,324` |
| id | string | Yes | `"default"` / `p_{ts}` | Identifier unik profil | `observed` | `web/app.js:256,5715` |
| name | string | Yes | `"Belajar Saya"` | Nama tampilan profil (max 32 char) | `observed` | `web/app.js:257,322` |
| user_mode | string | Yes | `"teman"` | Mode tampilan (`teman` vs `perbaikan`) | `observed` | `web/app.js:258,311` |
| chapters | map | Yes | `{}` | Map `bab_num -> CHAPTER_PROGRESS` | `observed` | `web/app.js:259,1022` |
| kana | map | Yes | `{}` | Map `kana_set -> ScoreRecord` | `observed` | `web/app.js:260,979` |
| refs | map | Yes | `{}` | Map `ref_id -> ScoreRecord` | `observed` | `web/app.js:261,992` |
| kotoba | object | Yes | empty object | Progres flashcard & skor kuis kotoba | `observed` | `web/app.js:262,284-294` |
| final_exam | object | No | `null` | Skor terbaik Tes Akhir gabungan | `observed` | `web/app.js:263,1005` |
| wrong_bank | map | Yes | `{}` | Map `scope_key -> string[]` ID soal salah | `observed` | `web/app.js:264,958` |
| seen_bank_ids | map | Yes | `{}` | Map `bab_num -> string[]` ID soal sudah dilihat | `observed` | `web/app.js:265,1042` |

### APP_PREFERENCES & FINAL_SETUP (`localStorage: mnn_prefs_v3` & `mnn_theme_mode_v1`)

| Attribute | Type | Required | Default | Description | Basis | Source |
|-----------|------|----------|---------|-------------|-------|--------|
| theme | string | Yes | `"dark"` | Tema UI (`dark` / `light`) | `observed` | `web/app.js:14,484-510` |
| show_romaji | boolean | Yes | `true` | Tampilkan romaji di seluruh materi/kuis | `observed` | `web/app.js:216,234` |
| speech_rate | float | Yes | `1.0` | Kecepatan TTS global (`0.75` atau `1.0`) | `observed` | `web/app.js:217,235` |
| sort_mode | string | No | `null` | Urutan bab (`book` / `priority` / `null`) | `observed` | `web/app.js:218,236` |
| kotoba_prefs | fields | Yes | defaults | `kotobaEmojiSize`, `kotobaRomajiMode`, `kotobaQuizCount`, `kotobaBatchSize`, `kotobaBatchByScope`, `kotobaAutoRequeue`, `kotobaAutoAudio` | `observed` | `web/app.js:219-225` |
| voice_prefs | fields | Yes | defaults | `voiceSwapGender`, `voiceMaleURI`, `voiceFemaleURI` | `observed` | `web/app.js:226-228` |
| final_setup | object | Yes | `defaultFinalSetup()` | Konfigurasi Tes Akhir (`selectedBabs`, `quotaPerBab`, `totalDesired`, `syncMode`, `timerMode`, `perQSeconds`, `correctionMode`) | `observed` | `web/app.js:137-193,229` |

### CHAPTER_MODULE & QUESTION_ITEM (`window.MNN_MODULES` + `BAB17_DATA` + `MNN_BANK`)

| Attribute | Type | Required | Default | Description | Basis | Source |
|-----------|------|----------|---------|-------------|-------|--------|
| num | int | Yes | — | Nomor bab (`1..25`) | `observed` | `web/data/modul-01-05.js:7`, `web/app.js:28` |
| zone | string | Yes | — | Zona diagnostik (`red` / `orange` / `amber` / `green`) | `observed` | `web/app.js:18-23` |
| id | string | Yes | — | ID soal (`b{bab}-{nn}`) | `observed` | `tools/validate-bank.mjs:75` |
| bab | int | Yes | — | Nomor bab pemilik soal (`1..25`) | `observed` | `tools/validate-bank.mjs:77` |
| type | string | Yes | `"mcq"` | Tipe soal (`"mcq"` wajib di bank JSON) | `observed` | `tools/validate-bank.mjs:81` |
| options | array | Yes | — | Tepat 4 objek `{ jp, romaji }` | `observed` | `tools/validate-bank.mjs:89-107` |
| answer | int | Yes | — | Indeks jawaban benar (`0..3`) | `observed` | `tools/validate-bank.mjs:110` |
| section | string | Conditional | — | Wajib `"A ·"`..`"D ·"` khusus Bab 17 | `observed` | `tools/validate-bank.mjs:78-80` |

### KOTOBA_ITEM & KAIWA_DIALOG (`MNN_KOTOBA` & `MNN_KAIWA`)

| Attribute | Type | Required | Default | Description | Basis | Source |
|-----------|------|----------|---------|-------------|-------|--------|
| kotoba.id | string | Yes | — | ID unik kata (`k{bab}_{n}`) | `observed` | `web/data/kotoba-1-25.js:5` |
| kotoba.kana | string | Yes | — | Teks kana utama + opsional variasi | `observed` | `web/data/kotoba-1-25.js:11` |
| kotoba.kanji | string | Yes | `""` | Bentuk Kanji (boleh kosong di N5) | `observed` | `web/data/kotoba-1-25.js:12` |
| kaiwa.intro / outro | object | Yes | — | `{ speaker, gender, tempo, jp, romaji, id }` | `observed` | `tools/validate-kaiwa.mjs:74-89` |
| kaiwa.roles | array | Yes | — | Minimal 2 peran `{ id, name, label, avatar, gender, tempo }` | `observed` | `tools/validate-kaiwa.mjs:107-133` |
| kaiwa.lines | array | Yes | — | Minimal 7 baris `{ speakerId, speaker, gender, jp, tts?, romaji, id, note? }` | `observed` | `tools/validate-kaiwa.mjs:135-187` |

## Relationship Summary

| From | Cardinality | To | Location | Description | Basis | Source |
|------|-------------|----|----------|-------------|-------|--------|
| `PROFILE_STORE` | `1:N` | `PROFILE` | `profiles[id]` | Satu origin browser menyimpan ≥1 profil belajar | `observed` | `web/app.js:300-313` |
| `PROFILE` | `1:N` | `CHAPTER_PROGRESS` | `profile.chapters[bab]` | Skor & percobaan per bab | `observed` | `web/app.js:1021-1028` |
| `CHAPTER_MODULE` | `1:N` | `QUESTION_ITEM` | `MNN_BANK[bab]` | 50 / 75 / 100 soal per bab | `observed` | `web/app.js:75-80`, `tools/validate-bank.mjs:20-24` |
| `CHAPTER_MODULE` | `1:1` | `KAIWA_DIALOG` | `MNN_KAIWA[bab]` | 1 skenario dialog per bab (Bab 1–25) | `observed` | `tools/validate-kaiwa.mjs:93-98` |
| `KAIWA_DIALOG` | `1:N` | `KAIWA_LINE` | `kaiwa.lines[]` | Baris dialog terikat ke `roles[].id` | `derived` | `tools/validate-kaiwa.mjs:160-173` |
