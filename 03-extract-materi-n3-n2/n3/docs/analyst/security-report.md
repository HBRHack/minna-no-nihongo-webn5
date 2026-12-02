# Security & SBOM Blueprint — JLPT N3 Learning Studio

> **Acuan Referensi:** `01-minna-no-nihongo-n5/docs/analyst/security-report.md`

- **SBOM Target:** Zero runtime npm/pip dependencies (Python 3 stdlib `serve.py`, Node.js ESM `tools/*.mjs`).
- **Hardening Wajib Saat Ngoding N3:**
  1. **Sanitasi `<ruby>` & Highlight Dokkai:** Panggil `esc()` pada seluruh teks wacana Dokkai & Bunpou **sebelum** parser internal menyisipkan tag `<ruby>` atau `<mark>` untuk penanda *setsuzokushi*.
  2. **CSP Bersih di `netlify.toml`:** Tanpa inline `<script>` di `index.html`.
  3. **Validasi JSON Import & Quota:** Validasi skema `jlpt_n3_profiles_v1` pada import dan tampilkan banner jika `QuotaExceededError`.
