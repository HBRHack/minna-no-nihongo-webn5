# Data Dictionary Excerpt — BAB-1 Profil, Preferensi & PWA

> **Excerpt dari [`00-Global/DATA-DICT-MASTER.md`](../00-Global/DATA-DICT-MASTER.md) — sumber kebenaran ada di master.**

## Entities

### PROFILE (`mnn_profiles_v3.profiles[id]`)

| Attribute | Type | Required | Default | Validation | Description | Basis | Source |
|-----------|------|----------|---------|------------|-------------|-------|--------|
| id | string | Yes | `"default"` | unique key | ID unik profil (`"default"` atau `p_{timestamp}`) | `observed` | `web/app.js:256,322,5715` |
| name | string | Yes | `"Belajar Saya"` | `slice(0, 32)`, non-empty on create | Nama profil tampilan | `observed` | `web/app.js:257,5713` |
| userMode | string | Yes | `"teman"` | Enum `UserMode` | Mode UI (`teman` vs `perbaikan`) | `observed` | `web/app.js:258,311` |

### APP_PREFERENCES (`mnn_prefs_v3`) & THEME (`mnn_theme_mode_v1`)

| Attribute | Type | Required | Default | Validation | Description | Basis | Source |
|-----------|------|----------|---------|------------|-------------|-------|--------|
| theme | string | Yes | `"dark"` | Enum `ThemeMode` | Mode tema CSS `data-theme` | `observed` | `web/app.js:484-510` |
| showRomaji | boolean | Yes | `true` | boolean | Toggle tampilan teks Romaji | `observed` | `web/app.js:216,234` |
| speechRate | number | Yes | `1.0` | Enum `SpeechRate` (`0.75 \| 1.0`) | Kecepatan dasar TTS `ja-JP` | `observed` | `web/app.js:217,235` |
| sortMode | string | No | `null` | Enum `SortMode` | Urutan daftar bab di sidebar | `observed` | `web/app.js:218,236` |
| voiceSwapGender | boolean | Yes | `false` | boolean | Tukar slot suara Pria ↔ Wanita | `observed` | `web/app.js:226,244` |

## Value Lists (Bab Ini)

| Code | Label | Description | Source |
|------|-------|-------------|--------|
| `teman` | Mode Teman (Bersih) | Urutan bab 1–25, label prioritas netral | `web/app.js:258,447-450` |
| `perbaikan` | Mode Diagnostik | Urutan zona merah→hijau, tampil skor lama | `web/app.js:258,449,5805` |
| `dark` / `light` | ThemeMode | Tema antarmuka | `web/app.js:484-510` |
