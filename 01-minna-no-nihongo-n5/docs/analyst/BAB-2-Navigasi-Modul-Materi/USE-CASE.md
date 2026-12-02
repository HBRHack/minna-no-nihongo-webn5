# Use Cases — BAB-2 Navigasi, Modul & Materi

```mermaid
flowchart LR
    subgraph SYS["BAB-2: Navigasi, Modul & Materi"]
        UC5(["UC-005: Lihat Peta Bab & Filter Zona"])
        UC6(["UC-006: Baca Materi, Lab Bab 17 & Rumus Cepat"])
        UC7(["UC-007: Toggle Romaji Global"])
    end
    Pelajar(["Pelajar"])
    Pelajar --- UC5
    Pelajar --- UC6
    Pelajar --- UC7
```

## UC-005: Lihat Peta Bab, Filter Zona & Sort
Menampilkan ringkasan skor 25 bab, progres ketuntasan (`≥80%`), filter sidebar (`all`, `1-12`, `13-25`, `done`, `todo`), dan urutan buku/prioritas.
**Provenance:** Basis: `observed` · Source: `web/app.js:1084-1096,1164-1461`
- **Business Rules:** `BR-051`, `BR-052` | **Entities:** `CHAPTER_MODULE`, `CHAPTER_PROGRESS`

## UC-006: Baca Materi Bab, Lab Konjugasi Bab 17 & Rumus Cepat
Membuka tab 1 (*Rumus Cepat & Materi*), memutar audio contoh kalimat, membuka modal Rumus Cepat kontekstual, serta menjalankan Lab Konjugasi 14 kata kerja khusus Bab 17.
**Provenance:** Basis: `observed` · Source: `web/app.js:26-72,1463-1581,1919-2256,5471-5506`
- **Business Rules:** `BR-053` | **Entities:** `CHAPTER_MODULE`

## UC-007: Toggle Tampilan Romaji
Menyembunyikan/menampilkan seluruh blok `.romaji` lewat atribut `data-romaji` di `document.body` dan menyimpannya ke `mnn_prefs_v3`.
**Provenance:** Basis: `observed` · Source: `web/app.js:514-521,5975-5979`
- **Entities:** `APP_PREFERENCES`
