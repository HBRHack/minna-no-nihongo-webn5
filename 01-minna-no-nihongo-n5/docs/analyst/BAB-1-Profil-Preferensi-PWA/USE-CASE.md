# Use Cases — BAB-1 Profil, Preferensi & PWA

> **Standar Notasi (GLOBAL-00):** Use Case Diagram memakai Mermaid `flowchart LR` + `subgraph`.

```mermaid
flowchart LR
    subgraph SYS["BAB-1: Profil, Preferensi & PWA"]
        UC1(["UC-001: Boot PWA & Server Lokal"])
        UC2(["UC-002: Kelola Multi-Profil & Mode"])
        UC3(["UC-003: Export & Import Backup JSON"])
        UC4(["UC-004: Reset Progres Profil"])
    end

    Pelajar(["Pelajar"])
    Maintainer(["Maintainer CLI"])
    Browser(["Browser Storage & SW"])

    Pelajar --- UC2
    Pelajar --- UC3
    Pelajar --- UC4
    Maintainer --- UC1
    Browser --- UC1
    UC2 -.->|"&lt;&lt;extend&gt;&gt;"| UC3
```

---

## UC-001: Boot PWA & Server Lokal Zero-Cache
Memuat shell HTML, skrip data `window.*`, Service Worker offline, atau melayani lokal via `serve.py`.
**Provenance:** Basis: `observed` · Source: `web/app.js:5938-5953,6248-6289`, `web/sw.js:49-99`, `serve.py:28-97`
- **Actors:** Pelajar, Maintainer CLI, Browser Runtime.
- **Main Flow:** (1) `serve.py` / Netlify menyajikan `web/index.html`; (2) Browser memuat 44 `<script>` data lalu `app.js` `init()`; (3) `init()` memuat tema, preferensi, profil, voice list, lalu `initPwa()` mendaftarkan `./sw.js`.
- **Business Rules:** `BR-001` | **Entities:** `APP_PREFERENCES`, `PROFILE_STORE`

## UC-002: Kelola Multi-Profil, Preferensi & Mode Diagnostik
Membuat, mengganti, menghapus profil di `localStorage`, serta mengatur tema, kecepatan TTS, Romaji, dan mode tampilan.
**Provenance:** Basis: `observed` · Source: `web/app.js:254-331,439-450,5685-5813,5999-6012`
- **Actors:** Pelajar.
- **Main Flow:** (1) Buka modal Profil; (2) Buat profil baru (`p_${Date.now()}`, `userMode: "teman"`), ganti profil aktif, atau hapus profil non-aktif; (3) Ubah tema / `speechRate` / `showRomaji`; (4) Sistem menyimpan ke `mnn_profiles_v3` & `mnn_prefs_v3` lalu me-render ulang view aktif.
- **Alternative Flow:** 5× tap judul modal atau `?diagnostik=1` membuka toggle Mode Diagnostik (`perbaikan`).
- **Business Rules:** `BR-002`, `BR-003` | **Entities:** `PROFILE_STORE`, `PROFILE`, `APP_PREFERENCES`

## UC-003: Export & Import Backup JSON
Mencadangkan seluruh profil aktif + preferensi ke file `.json` dan memulihkannya kembali di perangkat lain.
**Provenance:** Basis: `observed` · Source: `web/app.js:5815-5902`
- **Main Flow (Export):** Klik Export → bangun payload `{ app, version: 3, exportedAt, profile, prefs }` → unduh via `Blob`.
- **Main Flow (Import):** Pilih `.json` → `FileReader` parse JSON → validasi `imported.chapters` bertipe `object` → timpa state profil aktif & `prefs` → `persistProfiles()`.
- **Exception Flow:** JSON rusak atau tanpa `chapters` menampilkan pesan gagal tanpa mengubah data tersimpan.
- **Business Rules:** `BR-004` | **Entities:** `PROFILE`, `APP_PREFERENCES`

## UC-004: Reset Progres Profil Aktif
Menghapus seluruh skor & riwayat profil aktif kembali ke 0% dengan konfirmasi 2 langkah.
**Provenance:** Basis: `observed` · Source: `web/app.js:5904-5929`
- **Main Flow:** Klik pertama set `confirmResetArmed = true`; klik kedua mengosongkan `chapters`, `kana`, `refs`, `kotoba`, `finalExam`, `wrongBank`, `seenBankIds` → `persistProfiles()`.
- **Business Rules:** `BR-005` | **Entities:** `PROFILE`
