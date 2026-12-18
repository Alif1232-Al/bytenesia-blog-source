---
title: "Pengantar SSH: Apa Itu, Cara Kerja, dan Kenapa Semua Server Menggunakan"
description: "Memahami SSH dari nol: sejarah singkat, protokol transport dan kriptografi, perbedaan dengan telnet, serta langkah login pertama ke server jarak jauh."
date: 2026-08-13
category: "Networking"
tags: ["ssh", "networking", "openssh", "protocol", "security-basics"]
image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&h=400&fit=crop"
author: "Alif Afriza"
series: "ssh-dari-nol"
seriesOrder: 1
---

SSH (Secure Shell) adalah protokol paling penting yang kamu pakai setiap hari saat menyentuh Linux, server, atau perangkat jaringan, tanpa sadar. Artikel ini adalah titik mulai kurikulum SSH dari nol sampai tingkat lanjut.

## Masalah yang Dipecahkan SSH

Sebelum SSH ada, administrator server menggunakan telnet dan rlogin. Keduanya memiliki kelemahan fatal: semua data, termasuk password, dikirim dalam teks biasa (plaintext). Siapa pun yang berdiri di jalur jaringan bisa membaca isi sesi login hanya dengan memantau paket.

Tahun 1995, peneliti Tatu Ylönen membangun protokol yang mengamankan semua komunikasi tersebut. Hasilnya adalah SSH: sesi konsol yang terenkripsi dari awal sampai akhir, dan menjadi standar de facto pengelolaan server jarak jauh.

## Lapisan-Lapisan Protokol SSH

SSH bukan satu fungsi, melainkan tiga lapisan protokol yang bekerja bersama:

- **Transport layer**: membuat koneksi terenkripsi antara dua mesin, menegosiasikan algoritma pertukaran kunci (key exchange), autentikasi host, dan menghasilkan kunci simetris untuk sesi.
- **Authentication layer**: membuktikan identitas pengguna, dengan password atau kunci publik.
- **Connection layer**: memultipleks beberapa channel di atas satu koneksi terenkripsi, termasuk channel untuk shell interaktif, eksekusi perintah tunggal, dan port forwarding.

Pemisahan ini penting: satu koneksi SSH bisa membuka banyak hal sekaligus, seperti sesi terminal, tunnel ke port database, dan perpindahan file, dalam satu saluran terenkripsi.

## Kriptografi Inti SSH

SSH menggunakan tiga jenis kriptografi dalam satu sesi:

1. **Kunci asimetris** untuk pertukaran kunci (misal Curve25519 atau RSA) dan autentikasi.
2. **Enkripsi simetris** untuk data sesi (misal AES-256-GCM / ChaCha20-Poly1305), setelah kunci disepakati.
3. **Message Authentication Code (MAC)** untuk memastikan data tidak diubah dan benar-benar datang dari lawan bicara.

Prinsip dasarnya: kunci sesi dibuat bersama (perfect forward secrecy) lalu data mengalir terenkripsi dengan cipher cepat, dan setiap paket ditandai dengan MAC supaya tidak bisa diubah di tengah jalan.

## Port 22 dan Default-nya

SSH menggunakan **TCP port 22** sebagai standar. Angka 22 dipilih karena mudah diingat. Server SSH menunggu koneksi di port ini, dan pengguna menghubunginya dengan sintaks:

```
ssh pengguna@alamat-server
```

Jika port server berbeda, tambahkan `-p`:

```
ssh -p 2222 pengguna@alamat-server
```

## Login Pertama: Verifikasi Host

Saat pertama kali terhubung, SSH menanyakan apakah kamu mengenali "fingerprint" server. Ini adalah sidik jari kunci publik milik server, identitas permanennya. Risiko yang dicegah adalah serangan man-in-the-middle: penyerang yang menyamar sebagai server.

Sesuaikan saja apakah fingerprint itu cocok dengan yang disebar pemilik server. Setelah kamu terima, catatan host disimpan di `~/.ssh/known_hosts` dan peringatan tidak akan muncul lagi untuk mesin yang sama.

## Yang Bisa Dilakukan SSH Selain Terminal

SSH bukan hanya konsol. Beberapa turunannya:

- **scp / sftp**: transfer file terenkripsi.
- **Port forwarding**: membuka akses aman ke layanan jarak jauh (dibahas detail di artikel lanjutan).
- **rsync over ssh**: sinkronisasi data antar mesin.
- **X11 forwarding**: menjalankan aplikasi grafis dari server, ditampilkan di komputer lokal.

Setiap fungsi tersebut tetap melewati saluran SSH yang sama, jadi keamanannya setara dengan sesi terminal.

## Menutup

SSH adalah fondasi pengelolaan server: semua yang kamu lakukan di atas mesin jarak jauh, terenkripsi dan terverifikasi. Memahami lapisan protokol dan peran kriptografinya membuat kamu tidak lagi "memakai SSH tanpa tahu", dan siap melanjutkan ke konfigurasi server sungguhan.

**Lanjutan kurikulum:** setelah memahami dasar, langkah berikutnya adalah [menyiapkan server OpenSSH pertama](/blog/setup-server-openssh-pertama/) dengan aman.

## Referensi

- RFC 4253, *The Secure Shell (SSH) Transport Layer Protocol*, rfc-editor.org/rfc/rfc4253 (transport layer dan key exchange).
- RFC 4252, *The Secure Shell (SSH) Authentication Protocol*, rfc-editor.org/rfc/rfc4252 (autentikasi pengguna).
- RFC 4251, *The Secure Shell (SSH) Protocol Architecture*, rfc-editor.org/rfc/rfc4251 (arsitektur tiga lapisan).
- Man page `ssh(1)` dan `sshd(8)` dari OpenSSH (panduan sintaks dan opsi resmi).
- Daniel J. Barrett dan Richard E. Silverman, *SSH, The Secure Shell: The Definitive Guide*, O'Reilly Media (buku referensi mendalam protokol SSH).