# 10 — Vertical Slice Web: Kaiwa Auto-Play Bab 26–50, Strip Furigana TTS, & Voice Router

**What to build:** Pemutar Kaiwa interaktif (Intro/Outro narator, *Listen & Repeat* jeda 4 detik, mute gender hening 2,6 detik, sembunyikan terjemahan) pada Desktop & `/mobile/` (tab `kaiwa`), **3-Layer Voice Router** (`ja-JP`) dengan `stripFuriganaForTts()` / override `tts`, serta verifikasi lintas 25 skenario (`validate-kaiwa.mjs --all`) dari data `kaiwa-*.js` hasil Isu 02–06 Tahap 2.

**Blocked by:** 01 — Foundation: N4 PWA Shell, Storage Namespace, & Test Seams; 02–06 (Tahap 2 skrip `kaiwa-*.js`); 07 — Vertical Slice Web: Peta Bab 26–50, Furigana Parser, & Lab Konjugasi N4.

**Status:** resolved

- [x] Pembersih teks TTS menghapus `<rt>` / `{Kanji|kana}` → `Kanji` atau memprioritaskan field `tts` sebelum `SpeechSynthesisUtterance`
- [x] 3-Layer Voice Router menangani override manual, tukar gender, slot multi-aktor, pitch/rate fallback, dan safety timeout 15–45 detik
- [x] Validator CLI Kaiwa memverifikasi seluruh Kaiwa **Edisi 2 (`第2版`, `ed` memuat `2`)** Bab 26–50 tanpa error (item Edisi 1 hanya referensi bila ada)
- [x] Unit test memverifikasi strip furigana TTS dan resolusi tier Voice Router terhadap mock voice list
