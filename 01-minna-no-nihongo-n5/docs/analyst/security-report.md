# Security Assessment & SBOM — Studio Minna no Nihongo I (JLPT N5)

**Generated:** 2026-11-26 | **Target:** `01-minna-no-nihongo-n5/` + `netlify.toml`

## 1. SBOM (Software Composition Analysis)

**Source:** Tidak ada manifest/lockfile (`package.json`, `package-lock.json`, `requirements.txt`, dll.) di root maupun `01-minna-no-nihongo-n5/` (`observed`).

| Package / Asset | Version | Direct/Transitive | License | Known CVE | Status |
|-----------------|---------|-------------------|---------|-----------|--------|
| Native Python 3 stdlib (`http.server`, `socket`, `pathlib`) | Runtime Python 3 | Direct (Dev server only) | PSF-2.0 | — | ✅ |
| Native Node.js ESM stdlib (`node:fs`, `node:path`, `node:url`, `node:vm`) | Runtime Node.js | Direct (CLI build/validator only) | MIT | — | ✅ |
| Google Fonts CSS (`JetBrains Mono`, `Newsreader`, `Noto Sans JP`, `Plus Jakarta Sans`) | Dynamic CDN (`fonts.googleapis.com`) | External `<link>` | OFL-1.1 / Apache-2.0 (`[inferred]`) | — (No SRI hash) | ⚠️ |

### SCA Summary
- **Total dependencies:** 0 third-party npm/pip packages (`0` direct / `0` transitive lockfile packages)
- **Known CVEs:** 0 dalam kode lokal (`UNKNOWN` untuk runtime Node/Python host yang belum diaudit versinya)
- **Outdated major versions:** 0
- **License risks:** 0 copyleft (`GPL`/`AGPL`); Google Fonts CDN eksternal perlu di-inline/self-host bila target offline total di lingkungan tanpa internet awal

## 2. Enam Permukaan Keamanan (`SECURITY-CHECKLIST.md`)

| Surface | Status | Severity | Findings & Evidence |
|---------|--------|----------|---------------------|
| **1. Authentication** | `NOT_APPLICABLE` | INFO | Aplikasi 100% client-side tanpa login/password/JWT. Catatan: Mode Diagnostik memakai gerbang UI ringan (`?diagnostik=1` / 5× tap di `web/app.js:439,6001`) — bukan kontrol akses rahasia. |
| **2. Authorization** | `NOT_APPLICABLE` | INFO | Data bersifat lokal per origin browser (`localStorage`). Tidak ada endpoint server multi-tenant. |
| **3. Input Validation & XSS** | `PASS` (with note) | LOW | Seluruh teks user/data dirender via `esc()` (`web/app.js:1111-1117`). Pada import JSON (`web/app.js:5858-5895`), field `imported.name` tidak ikut ditimpa dan field lain dibersihkan/dibatasi; namun jika user memodifikasi `localStorage` atau file JSON manual lalu properti tak ter-`esc()` dirender di tempat baru, `innerHTML` berpotensi berisiko DOM-XSS (`web/app.js:1359,5554`). |
| **4. Data Protection** | `PASS` | INFO | Zero hardcoded API keys/secrets. Seluruh progres tersimpan di `localStorage` (`mnn_profiles_v3`, `mnn_prefs_v3`). Backup `.json` diekspor lewat `Blob` lokal (`web/app.js:5838`). |
| **5. Configuration** | `WARNING` | LOW | `netlify.toml:12-13` sudah memasang `X-Content-Type-Options: nosniff` dan `Referrer-Policy`, tetapi **belum ada `Content-Security-Policy` (CSP)** dan link Google Fonts di `web/index.html:19` tidak memakai `integrity` (SRI). `serve.py:76` bind ke `0.0.0.0` (sengaja untuk LAN HP, `serve.py:51`), aman hanya di jaringan tepercaya; `Status: UNKNOWN` untuk konfigurasi edge/TLS produksi Netlify di luar `netlify.toml`. |
| **6. Dependencies (SCA)** | `PASS` | INFO | Zero third-party package lockfile (`0` CVE dari dependensi). |

## 3. Rekomendasi untuk Adaptasi N4 & N3

1. Tambahkan header `Content-Security-Policy` di `netlify.toml` (`script-src 'self' 'unsafe-inline'` jika tetap ada inline init script, atau pindahkan inline `<script>` di `index.html:193` ke file `.js` terpisah agar `script-src 'self'` bersih).
2. Sanitasi eksplisit tipe data setiap kunci pada import backup `.json` (atau paksa lewat validator skema terpusat sebelum merge ke state).
3. Self-host font atau pastikan fallback font sistem bekerja mulus saat offline 100%.
