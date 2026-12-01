# Spec: URL Routing (Hash) — N4

Status: **selesai diimplementasikan** (2026-12-01)

## Masalah

Sebelumnya seluruh navigasi Studio N4 hanya mengubah `state.view` / `state.tab` di
memori. Akibatnya: URL tidak pernah berubah, halaman tidak bisa di-bookmark atau
dibagikan, dan tombol Back browser langsung keluar dari situs (bukan kembali ke
Peta Bab / tab sebelumnya).

## Keputusan

| Aspek | Keputusan | Alasan |
| :--- | :--- | :--- |
| Gaya URL | **Hash** (`#/…`) | Semua aset memakai path relatif (`./data/...`). Path bersarang `/bab/26` akan membuat `./data/...` resolve ke `/bab/data/...` (404). Hash juga tidak menyentuh server, jadi Netlify, `serve.py`, dan Service Worker tidak perlu diubah, serta deep link tetap jalan offline. |
| Cakupan | **PC + Mobile** | Deep link dari PC yang dibuka di HP harus mendarat di tab yang masuk akal, bukan halaman kosong. |
| Kedalaman | **Sampai tab utama** | Langkah soal, indeks kartu, pencarian, modal, tema, audio, dan profil **tidak** masuk URL supaya Back tidak berisik. |
| Mekanisme | `history.pushState` / `replaceState` + listener `popstate`/`hashchange` (dedupe) | `location.hash = …` memicu `hashchange` sehingga render bisa terjadi dua kali. |
| Query | Selalu dipertahankan | `?mode=desktop` dan parameter lain tidak boleh hilang saat berpindah halaman. |
| Modul | `web/core/router.js` (ESM) | Modul murni urusan URL; pemetaan rute <-> state tetap di `app.js` dan `mobile/mobile.js`. |

## Peta Rute

### PC (`web/app.js`)

| Hash | State |
| :--- | :--- |
| `#/` | `view=overview` |
| `#/bab/26` | `view=chapter`, `activeBab=26`, `chapterTab=materi` |
| `#/bab/26/kotoba` · `/kaiwa` · `/dokkai` · `/lab` · `/quiz` | `view=chapter`, `chapterTab` sesuai |
| `#/lab` | `view=lab` (Lab Konjugasi Global) |
| `#/kanji` | `view=kanji` |
| `#/refs` · `#/refs/<kategori>` | `view=refs`, `refCategory` (`all`/`rambu`/`administrasi`/`komunikasi`/`survive`) |
| `#/tes-akhir` | `view=final_exam` (fase ujian tidak di-encode) |

### Mobile (`web/mobile/mobile.js`)

| Hash | State |
| :--- | :--- |
| `#/kotoba/26` | `tab=kotoba`, `bab=26` |
| `#/kquiz/26` | `tab=kquiz`, `bab=26` |
| `#/modul/26` | `tab=mquiz`, `bab=26` |
| `#/kaiwa/26` | `tab=kaiwa`, `bab=26` |
| `#/refs` · `#/refs/<kategori>` | `tab=refs`, `refCategory` |
| `#/kanji` · `#/kanji/26` · `#/kanji/all` | `tab=kanji`, `kanjiBab` |

Rute PC ditoleransi di Mobile: `#/bab/N` → `#/kotoba/N`, `#/bab/N/kaiwa` →
`#/kaiwa/N`, `#/bab/N/quiz` → `#/modul/N`, `#/lab`/`#/tes-akhir` → `#/kotoba/N`.
Rute Mobile di PC dipetakan ke padanan terdekat (`#/modul/N` → tab `quiz`).

Nilai di luar jangkauan diklem: bab selalu 26–50, kategori referensi asing
menjadi `all`, dan tab asing menjadi `materi` (PC) atau tab saat ini (Mobile).

## Berkas

| Berkas | Perubahan |
| :--- | :--- |
| `web/core/router.js` | **Baru.** `parse`, `build`, `canonical`, `same`, `push`, `replace`, `init`, `onChange`, `current`, `currentHash`. |
| `web/app.js` | Import router, `CHAPTER_TABS`, `REF_CATEGORIES`, `applyingRoute`, `clampRouteBab`, `buildRouteFromState`, `syncRoute`, `applyRoute`; `renderWorkspace()` memanggil `syncRoute()`; opsi `{ fromHistory }` pada `openView()`; guard Back saat Tes Akhir berjalan. |
| `web/mobile/mobile.js` | Layer rute setara + `setBabRoute`, `goTab`, `syncRoute` di `renderTab()`; `goPcDesktop()` dan redirect `pageshow` membawa hash. |
| `web/core/route-guard.js` | Redirect HP/tablet ke `./mobile/` membawa `location.hash`. |
| `web/sw.js` | `router.js` masuk precache; `CACHE_VERSION` naik ke `20261201-n4-v7`. |
| `web/index.html`, `web/mobile/index.html` | Seluruh `?v=` naik ke `20261201-n4-v7`. |
| `tests/router.test.mjs` | **Baru.** 11 pemeriksaan kontrak router (`node --test tests/*.test.mjs`). |
| `README.md` | Menambah bagian URL routing + cara uji. |

## Jebakan yang ditangani

1. **Progress kuis/flashcard hilang saat Back.** `openView()` menghapus sesi setiap
   ganti bab; sekarang dilewati bila `fromHistory` dan bab tidak berubah.
2. **Back saat Tes Akhir = jalan pintas keluar.** Popstate saat
   `isFinalExamInProgress()` mem-push rute `#/tes-akhir` kembali (bukan replace,
   agar entri tujuan tidak tertimpa) lalu `openView()` memunculkan `window.confirm`
   yang sudah ada. Bila pengguna memilih bertahan, hash dipulihkan ke `#/tes-akhir`.
3. **Render ganda.** Hanya `pushState`/`replaceState`; `popstate` dan `hashchange`
   didedupe lewat `lastSeen`.
4. **Entri history menumpuk.** `push`/`replace` tidak melakukan apa pun bila hash
   sama, dan `applyingRoute` membuat render awal / popstate memakai `replace`.
5. **`?mode=desktop` hilang.** Semua URL dibangun dari `pathname + search + hash`.
6. **Gate HP membuang rute.** Redirect `route-guard.js` dan tombol "PC Mode"
   sekarang menyertakan hash.
7. **Cache PWA lama.** `CACHE_VERSION` dan semua `?v=` dinaikkan serentak
   (`node tools/check-version-sync.mjs` memverifikasinya).

## Verifikasi

- `node --test tests/*.test.mjs` → 24 tes lulus (termasuk 11 tes router).
- `node tools/check-version-sync.mjs` → versi sinkron `20261201-n4-v7`.
- Smoke test browser (Chrome headless via CDP, 2026-12-01) → **39/39 lulus**:
  - Desktop (23): boot `#/`, klik bab 26, tab kuis, Back/Forward, deep link
    `#/refs/rambu`, `#/kanji`, `#/lab`, `#/bab/31/kaiwa`, alur nyata
    `#/tes-akhir` → mulai ujian → Back tertahan `window.confirm` → hash pulih &
    ujian tetap jalan.
  - Mobile (16): `#/kotoba/26`, ganti tab Kaiwa, ganti bab 30, kategori refs,
    Kanji, Back, rute PC `#/bab/26/quiz` → `#/modul/26`, dan gate HP
    `/?mode=desktop#/bab/26` → `/mobile/#/kotoba/26`.

## Di luar cakupan

- Clean path (`/bab/26/kuis`) — butuh `<base href>`, aturan redirect, fallback di
  `serve.py`, dan penyesuaian SW.
- Langkah soal / sesi kuis individual di URL.
