---
title: "File Transfer Aman dengan scp, sftp, dan rsync over SSH"
description: "Seluruh cara memindah file antar server secara aman: scp, sftp interaktif, dan rsync untuk sinkronisasi besar, lengkap dengan perbandingan dan praktik terbaik."
date: 2026-09-06
category: "Sysadmin"
tags: ["ssh", "scp", "sftp", "rsync", "file-transfer"]
image: "https://images.unsplash.com/photo-1587019158091-1a103c5dd17f?w=800&h=400&fit=crop"
author: "Alif Afriza"
series: "ssh-dari-nol"
seriesOrder: 6
---

Memindah file antar server adalah pekerjaan harian administrator. Tiga alat utama memakai SSH untuk itu: **scp**, **sftp**, dan **rsync**. Semuanya terenkripsi serta terautentikasi oleh SSH yang sudah kamu amankan di artikel sebelumnya.

## scp: Menyalin File dengan Simpel

scp (secure copy) menyalin file dalam sekali jalan:

```
scp file.txt pengguna@server:/home/pengguna/
scp -r folder/ pengguna@server:/home/pengguna/
```

`-r` untuk folder. Opsi berguna lain: `-P <port>` (ubah port), `-p` (pertahankan waktu modifikasi). Operasi `scp` paling cocok untuk sekali salin yang ringan.

## sftp: Transfer Interaktif ala FTP Tapi Aman

sftp memberi sesi interaktif, mirip FTP tapi terenkripsi:

```
sftp pengguna@server
```

Perintah di dalam sesi mirip shell kuno: `get file` (ambil dari server), `put file` (kirim ke server), `cd`, `ls`, `mkdir`. Daftar berjalan dengan `?`. Untuk satu file tanpa interaksi:

```
sftp pengguna@server:file.txt ./
```

## rsync: Sinkronisasi Efisien dan Incremental

Ketika perlu memindah banyak data atau menyinkronkan berkali-kali, rsync unggul: hanya mentransfer selisih (delta), dan bisa dikompresi. Over SSH cukup menambahkan `-e ssh` (atau memakai ssh default):

```
rsync -avz -e ssh folder/ pengguna@server:/home/pengguna/folder/
```

- `-a` archive (rekursif + pertahankan metadata)
- `-v` verbose
- `-z` kompresi transfer
- `--delete` hapus file di tujuan yang tidak ada di sumber

Hati-hati `--delete`: arah salah bisa menghapus data di sisi tujuan. Jalankan `-n` (dry run) dulu untuk melihat apa yang akan dilakukan:

```
rsync -avzn -e ssh folder/ pengguna@server:/tmp/tes/
```

## Mode Checksum dan Resume

Evaluasi data yang sudah sama:

```
rsync -avz --checksum -e ssh folder/ pengguna@server:/target/
```

Untuk transfer besar yang bisa terputus, rsync dengan checkpoint dan partial membuat transfer bisa dilanjutkan dari posisi terputus:

```
rsync -av --partial --append-verify -e ssh bigfile.iso pengguna@server:/backup/
```

## Autentikasi pada Semua Alat Ini

Ketiga alat ini memakai mekanisme SSH yang sama, jadi kunci publik yang sudah terpasang berlaku langsung. Untuk otomasi, pastikan kunci dipakai non-interaktif (tanpa passphrase, atau dengan agent). Jauhkan kunci privat dari repo atau skrip publik.

Saat port SSH berbeda, sampaikan lewat `-P` (scp/sftp) atau `-e "ssh -p PORT"` (rsync):

```
scp -P 2222 file.txt pengguna@server:/tmp/
rsync -avz -e "ssh -p 2222" folder/ pengguna@server:/tmp/
```

## Perbandingan Singkat

| Alat | Terbaik untuk | Catatan |
|------|---------------|---------|
| scp | Salin sekali, kecil | Sederhana, tak ada resume |
| sftp | Sesi interaktif | Perintah manual |
| rsync | Sinkronisasi, backup, transfer besar | Effisien, ada dry-run |

Pilih sesuai kebutuhan, bukan kebiasaan. Untuk backup rutin, rsync adalah pilihan utama.

## Menutup

Kamu sekarang bisa memindah file ke server dengan aman dan efisien. Tiga alat, satu fondasi: SSH. Dari artikel berikutnya kita belajar mengelola seluruh konfigurasi lewat `~/.ssh/config` dan agent supaya hidup semakin rapi.

**Lanjutan kurikulum:** selanjutnya [mengelola konfigurasi klien dengan ~/.ssh/config dan ssh-agent](/blog/ssh-config-dan-ssh-agent/).

## Referensi

- Man page `scp(1)`, `sftp(1)`, OpenSSH.
- Man page `rsync(1)`, proyek rsync (opsi dan mode sinkronisasi).
- Dokumentasi rsync, rsync.samba.org/documentation.html.
- SSH, The Secure Shell: The Definitive Guide, O'Reilly Media (bab file transfer).