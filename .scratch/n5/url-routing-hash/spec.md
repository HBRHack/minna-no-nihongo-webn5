# Spec: URL Routing (Hash) — N5

Status: **selesai diimplementasikan** (2026-12-01)

## Masalah

Sebelumnya seluruh navigasi Studio N5 hanya mengubah `state.view` di memori.
Akibatnya: URL tidak pernah berubah, halaman tidak bisa di-bookmark/dibagikan,
dan tombol Back browser langsung keluar dari situs (bukan kembali ke Peta Bab).

## Keputusan

| Aspek | Keputusan | Alasan |
| :--- | :--- | :--- |
| Gaya URL | **Hash** (`#/…`) | Semua aset memakai path relatif (`./data/...`). Path bersarang `/bab/12` akan membuat `./data/...` resolve ke `/bab/data/...` (404). Hash juga tidak menyentuh server, jadi Netlify, `serve.py`, dan Service Worker tidak perlu diubah, serta deep link tetap jalan offline. |
| Cakupan | **PC + Mobile** | Deep link dari PC yang dibuka di HP harus mendarat di tab yang masuk akal, bukan halaman kosong. |
| Kedalaman | **Sampai tab utama** | Langkah soal, indeks kartu, pencarian, modal, tema, audio, dan profil **tidak** masuk URL supaya Back tidak berisik. |
| Mekanisme | `history.pushState` / `replaceState` + listener `popstate`/`hashchange` (dedupe) | `location.hash = …` memicu `hashchange` sehingga render bisa terjadi dua kali. |
| Query | Selalu dipertahankan | `?mode=desktop` dan `?diagnostik=1` tidak boleh hilang saat berpindah halaman. |

## Peta Rute

### PC (`web/app.js`)

| Hash | State |
| :--- | :--- |
| `#/` | `view=overview` |
| `#/bab/12` | `view=chapter`, `selectedNum=12`, `activeTab=materi` |
| `#/bab/12/kuis` · `/kaiwa` | `activeTab` |
| `#/kana` · `#/kana/atur…` | `view=kana`, `kanaTab` (`hiragana` implisit) |
| `#/kotoba/<scope>/<mode>` | `view=kotoba`, `kotobaScope`, `kotobaMode` (`flip`/`quiz`/`recall`/`final`) |
| `#/ref/<id>` · `#/ref/<id>/kuis` | `view=references`, `selectedRefId`, `refTab` |
| `#/ref/mix/kuis` | Kuis acak 20 soal semua kategori referensi |
| `#/tes-akhir` | `view=final_exam` (fase tidak di-encode) |

### Mobile (`web/mobile/mobile.js`)

| Hash | State |
| :--- | :--- |
| `#/kotoba` | `tab=kotoba` |
| `#/kquiz` | `tab=kquiz` |
| `#/modul/12` | `tab=mquiz`, `mquizBab=12` |
| `#/kaiwa/5` | `tab=kaiwa`, `kaiwaBab=5` |
| `#/ref/<id>` · `#/ref/<id>/kuis` | `tab=refs`, `refId`, `refTab` |
| `#/kana` | `tab=kana` |

Rute asing ditoleransi: `#/bab/N/kuis` → `#/modul/N`, `#/bab/N/kaiwa` → `#/kaiwa/N`,
`#/kotoba/*` → `#/kotoba`, `#/tes-akhir` → `#/kotoba` (Tes Akhir khusus PC).

## Berkas

| Berkas | Perubahan |
| :--- | :--- |
| `web/router.js` | **Baru.** `MNN_ROUTER`: `parse`, `build`, `canonical`, `same`, `push`, `replace`, `init`, `onChange`, `current`. Murni urusan URL; pemetaan state tetap di tiap app. |
| `web/app.js` | `buildRouteFromState`, `applyRoute`, `syncRoute`, integrasi `init`, opsi `{ fromHistory }` pada `openChapter`/`openKana`/`openKotobaFlashcard`/`openReferences`/`openFinalExam`, helper `openRefMixQuiz`, dan guard Back saat Tes Akhir berjalan. |
| `web/mobile/mobile.js` | Layer rute setara + `goTab` + `clampBabRoute` + `syncRoute` di `renderCurrentTab`/`renderRefsTab`; `goPcDesktop` membawa hash. |
| `web/index.html` | Gate HP/tablet membawa `location.hash`; muat `router.js`; versi aset naik. |
| `web/mobile/index.html` | Muat `../router.js`; versi aset naik. |
| `web/sw.js` | `router.js` masuk precache; `CACHE_VERSION` naik. |
| `tools/test-router.mjs` | **Baru.** Uji kontrak router (`node tools/test-router.mjs`). |
| `README.md` | Menambah penjelasan URL routing. |

## Jebakan yang ditangani

1. **Progress kuis hilang saat Back.** `openChapter` selalu `resetQuiz()`; sekarang dilewati bila `fromHistory` dan bab tidak berubah.
2. **Back saat Tes Akhir = jalan pintas keluar.** Popstate saat `isFinalExamActive()` mem-push rute `#/tes-akhir` kembali (bukan replace, agar entri tujuan tidak tertimpa) lalu memunculkan modal konfirmasi yang sudah ada.
3. **Render ganda.** Hanya `pushState`/`replaceState`; `popstate` dan `hashchange` didedupe lewat `lastSeen`.
4. **Entri history menumpuk.** `push`/`replace` tidak melakukan apa pun bila hash sama, sehingga klik menu yang sama berulang tidak menambah entri.
5. **`?diagnostik=1` hilang.** Semua URL dibangun dari `pathname + search + hash`.
6. **Deep link kuis Kana/Referensi tanpa sesi.** `openKana('kuis')` membangun kuis bila belum ada objek kuis; rute `#/ref/.../kuis` membangun ulang sesi bila perlu.
7. **Cache PWA lama.** `CACHE_VERSION` dan semua `?v=` dinaikkan.

## Verifikasi

- `node tools/test-router.mjs` → 11 pemeriksaan lulus.
- Smoke test browser (Chrome headless via CDP, 2026-12-01):
  - PC 17/17: boot `#/`, klik bab, tab kuis, Back/Forward, Kana sub-tab, Kotoba, Referensi, Tes Akhir, Peta Bab, reload deep link `#/bab/7/kaiwa`, rute tak dikenal.
  - Tes Akhir 12/12: Back selama ujian tertahan + modal, "Lanjut" tetap di tes, konfirmasi keluar → `#/`, query `?diagnostik=1` bertahan, klik tab sama tidak menambah history.
  - Mobile 16/16: boot `#/kotoba`, tab Kuis Modul, pilih bab, Back, Kaiwa bab, Referensi kategori, Kana, deep link PC→Mobile.

## Di luar cakupan

- Clean path (`/bab/12/kuis`) — butuh `<base href>`, aturan redirect, fallback di `serve.py`, dan penyesuaian SW.
- N4/N3/N2 — belum memakai routing; bisa mengadopsi `router.js` yang sama.
