# Pre-Coding Guardrails (Pencegahan Bug dari N5) — JLPT N3

> **Acuan Referensi:** `01-minna-no-nihongo-n5/docs/analyst/bug-report.md`

1. **Jangan salin field `promptRomaji` / `romaji` dari validator N5:** N3 melarang ketergantungan romaji; validator wajib menolak/mengabaikan keharusan romaji dan memeriksa kehadiran Hiragana/Katakana/Kanji.
2. **TTS Clean Text:** Selalu gunakan `line.tts || stripFurigana(line.jp)` sebelum `SpeechSynthesisUtterance`, krusial untuk kontraksi lisan Choukai (`～ちゃう`, `～なきゃ`) dan Kanji ber-furigana.
3. **Satu jalur bank soal & SW precache:** Precache `.js` saja di `sw.js`, tanpa duplikasi `.json` + `.js`.
4. **Satu helper `upsertBestScore()`:** Hindari duplikasi pencatatan skor lintas 4 pilar.
5. **Port Dev Terpisah:** Jalankan `serve.py` N3 di port default `8767` (N5=`8765`, N4=`8766`).
