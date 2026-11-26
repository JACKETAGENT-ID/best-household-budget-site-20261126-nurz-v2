[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/JACKETAGENT-ID/best-household-budget-site-20261126-nurz-v2/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/JACKETAGENT-ID/best-household-budget-site-20261126-nurz-v2/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

# AnggaranKeluarga — Year in Budget

Perencana anggaran rumah tangga **tahunan** untuk keluarga 4 orang berpenghasilan Rp20.000.000/bulan. Situs statis tanpa build step, tanpa request jaringan — buka `app/index.html` lewat server statis apa pun.

## Halaman (semua lewat tautan navigasi)

- **Dasbor Tahun** — ringkasan tahun berjalan, grafik area SVG realisasi kumulatif vs anggaran, pemilih bulan (Jan–Nov) dengan rincian per kategori, batang anggaran tahunan per kategori, formulir tambah pengeluaran yang langsung mengubah total.
- **Rencana 12 Bulan** — alokasi per bulan + tombol geser Rp250.000 antar bulan (total tahun tetap Rp240 jt), donat alokasi tahunan per kategori.
- **Pengeluaran Musiman** — pajak, asuransi, biaya sekolah, liburan, dengan tanggal jatuh tempo dan tombol "Tandai lunas" yang memperbarui ringkasan.
- **Dana & Tujuan** — Dana Darurat, Dana Liburan 2027, Dana Pendidikan Anak: target, progres, proyeksi penuh, tombol setor Rp500.000.
- **Laporan Tahunan** — proyeksi 2026 (Jan–Nov disetahunkan) vs realisasi 2025, grafik batang berdampingan + tabel yang bisa diurutkan.

## Struktur

- `app/index.html` — kerangka + navigasi
- `app/style.css` — seluruh tampilan (krem hangat / hijau hutan / amber)
- `app/data.js` — data contoh rumah tangga (angka realistis, Rp)
- `app/format.js` — format Rupiah & angka
- `app/charts.js` — grafik SVG murni (area, batang, donat)
- `app/views.js` — lima perender halaman
- `app/router.js` — router hash + nav aktif
- `app/main.js` — state, persistensi lokal, aksi pengguna
- `main.ts` — program penyerahan (menyalin `app/` + `screenshots/`, menulis `dossier.json`)

## Uji lokal

```sh
node serve.ts            # http://localhost:8080 (dari folder kit) — atau server statis apa pun untuk app/
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Entri untuk bounty make.fun: https://make.fun/bounty/best-household-budget-site-20261126-1457
