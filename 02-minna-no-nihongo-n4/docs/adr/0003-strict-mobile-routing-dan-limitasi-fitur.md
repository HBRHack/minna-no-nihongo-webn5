# ADR-0003: Strict Mobile Routing (/mobile/) & Limitasi Fitur HP

**Status:** Accepted (2026-11-28) | **Context:** `02-minna-no-nihongo-n4/` (Paritas arsitektur N5 v30)

## Decision
1. **Hard-Override HP Strictly ke `/mobile/`:** Perangkat yang terdeteksi sebagai HP (`isPhoneUa || (pointer: coarse && minScreen <= 640)`) **WAJIB** diarahkan ke `/mobile/` sebelum render body, meskipun pengguna mengaktifkan *Desktop Site* atau query `?mode=desktop`. Tombol pindah ke PC (`💻 PC`) disembunyikan dan `canSwitchToDesktop()` mengembalikan `false`.
2. **Tablet & PC 2 Mode:** Tablet (default `/mobile/`) dan PC (default Desktop) diizinkan beralih mode via query `?mode=desktop|mobile` dan `localStorage` (`mnn_n4_ui_mode`).
3. **Limitasi Fitur Khusus `/mobile/`:** Mode Mobile hanya memuat 6 tab ringan *touch-first*: **Kotoba**, **Kuis Kotoba**, **Kuis Modul (Flash/Rapid)**, **Kaiwa**, **Referensi**, dan **Kanji N4**. Fitur berat (**Materi Pembahasan Tata Bahasa Lengkap**, **Lab Konjugasi**, **Rumus Cepat**, & **Tes Akhir Gabungan Bab 26–50**) dibatasi khusus **Versi PC / Desktop**.
4. **Dual-Shell Service Worker:** `sw.js` me-route navigasi `/` ke `./index.html` dan `/mobile/` ke `./mobile/index.html` dengan precache JS/shell tanpa duplikasi `.json`.
