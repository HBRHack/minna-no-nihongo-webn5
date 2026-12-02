# Use Cases — BAB-5 Kaiwa & Audio TTS

```mermaid
flowchart LR
    subgraph SYS["BAB-5: Kaiwa & Audio TTS"]
        UC16(["UC-016: Putar Kaiwa Auto-Play & Shadowing"])
        UC17(["UC-017: Resolve Suara 3-Layer Voice Router"])
        UC18(["UC-018: Validasi Data Kaiwa CLI"])
    end
    Pelajar(["Pelajar"])
    Maintainer(["Maintainer CLI"])
    SpeechAPI(["Web Speech API (ja-JP)"])
    Pelajar --- UC16
    Maintainer --- UC18
    SpeechAPI --- UC17
    UC16 -.->|"&lt;&lt;include&gt;&gt;"| UC17
```

## UC-016: Putar Kaiwa Auto-Play & Latihan Shadowing
Memutar dialog Bab 1–25 (241 baris) berurutan dengan Intro/Outro narator CD, jeda *Listen & Repeat* 4 detik, sembunyikan terjemahan, dan bisukan salah satu peran (`male`/`female` → jeda hening 2,6 detik).
**Provenance:** Basis: `observed` · Source: `web/app.js:1589-1918`
- **Business Rules:** `BR-201`, `BR-202` | **Entities:** `KAIWA_DIALOG`, `KAIWA_ROLE`, `KAIWA_LINE`

## UC-017: Resolve Suara 3-Layer Voice Router & TTS
Memilih suara `ja-JP` terbaik untuk tombol `🔊` dan Kaiwa lewat 3 lapisan (regex/manual URI → multi-voice pair → pitch/rate fallback) serta memasang timeout pengaman `15..45` detik.
**Provenance:** Basis: `observed` · Source: `web/app.js:544-944,1583-1587`
- **Business Rules:** `BR-203`, `BR-204` (`[inferred]`) | **Entities:** `APP_PREFERENCES`, `KAIWA_ROLE`

## UC-018: Validasi Data Kaiwa via CLI
Memeriksa kelengkapan narator, peran, baris unik, konsistensi `gender` & `tempo` di `kaiwa-*.js` menggunakan Node `vm`.
**Provenance:** Basis: `observed` · Source: `tools/validate-kaiwa.mjs:1-223`
- **Business Rules:** `BR-205` | **Entities:** `KAIWA_DIALOG`, `KAIWA_ROLE`, `KAIWA_LINE`
