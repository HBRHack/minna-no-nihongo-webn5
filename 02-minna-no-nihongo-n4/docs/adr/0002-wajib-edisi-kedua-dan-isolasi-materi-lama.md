# ADR-0002: Wajib Edisi Kedua (第2版) & Isolasi Materi Edisi Lama

**Status:** Accepted (2026-11-28) | **Context:** `02-minna-no-nihongo-n4/`

## Decision
1. **Wajib Edisi Terbaru (`第2版` / 2nd Edition):** Seluruh materi utama *Minna no Nihongo Shokyuu II* (Kotoba, Bunpou, Kaiwa, Kanji, dan 100 soal/bab Bab 26–50) **wajib mengacu pada Edisi ke-2 (`第2版`)** melalui riset internet tepercaya.
2. **Isolasi Materi Edisi Lama (`初版` / 1st Edition):** Kosakata, contoh, atau butir yang hanya ada pada Edisi 1 (`ed: [1]` / `legacyOnly: true`) **hanya dicatat sebagai referensi** (`Ref. Ed. 1`) dan **dilarang masuk ke pool kuis/ujian secara default**.
3. **Trigger Eksplisit User:** Materi Edisi 1 baru boleh masuk ke sesi kuis/ujian apabila pengguna secara sadar mengaktifkan preferensi **`includeLegacyEdition: true`** (*"Uji Materi Edisi Lama"*), yang default-nya **`false`**.
4. **Kontrak Data (`ed`):** Setiap item konten wajib mendeklarasikan field `ed` (`[2]` baru di Ed. 2, `[1, 2]` ada di kedua edisi, `[1]` khusus Ed. 1 dengan `legacyOnly: true`). Item tanpa tag `ed` yang valid tidak boleh masuk ke pool uji (fail-closed).
