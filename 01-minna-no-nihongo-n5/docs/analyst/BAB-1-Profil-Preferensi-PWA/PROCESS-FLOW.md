# Process Flows — BAB-1 Profil, Preferensi & PWA

## PF-001: Bootstrap Aplikasi, Migrasi Profil & PWA Cache

**Trigger:** Browser memuat `web/index.html` (`DOMContentLoaded`).
**Goal:** Menyiapkan state siap pakai (termasuk migrasi kunci legacy) dan mengaktifkan Service Worker offline.

```mermaid
flowchart TD
    START(("Start")) --> S1["[1] loadTheme() + loadPrefs() + loadProfileStore()"]
    S1 --> G1{"Ada mnn_profiles_v3?"}
    G1 -->|"Ya"| S2["[2a] Sanitasi tiap profil (ensureProfileKotoba)"]
    G1 -->|"Tidak"| S3["[2b] loadLegacyChapters() & buat profil default"]
    S2 --> S4["[3] init(): applyTheme, detectJaVoices, pruneBankWrongBank, renderOverview"]
    S3 --> S4
    S4 --> S5["[4] initPwa(): register ./sw.js & bind beforeinstallprompt"]
    S5 --> END1(("End"))
```

## PF-002: Export, Import & Reset Cadangan Profil JSON

**Trigger:** Pelajar menekan Export, Import, atau Reset di modal Profil (`web/app.js:5815-5929`).
**Goal:** Memindahkan atau mereset state profil secara aman tanpa korupsi `localStorage`.

```mermaid
flowchart TD
    START(("Start")) --> G1{"Aksi?"}
    G1 -->|"Export"| E1["Serialisasi {version:3, profile, prefs} ke Blob .json"]
    G1 -->|"Import"| I1["FileReader baca .json & JSON.parse"]
    I1 --> G2{"imported.chapters === object?"}
    G2 -->|"Ya"| I2["Salin state ke activeProfile() & persistProfiles()"]
    G2 -->|"Tidak"| I3["Tampilkan pesan error & batal"]
    G1 -->|"Reset"| R1["Klik 1: confirmResetArmed = true -> Klik 2: kosongkan skor"]
    E1 --> END1(("End"))
    I2 --> END1
    I3 --> END1
    R1 --> END1
```
