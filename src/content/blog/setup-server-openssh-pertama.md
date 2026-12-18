---
title: "Menyiapkan Server OpenSSH Pertama dengan Benar"
description: "Panduan praktis instalasi dan konfigurasi OpenSSH server di Linux: menyiapkan sshd_config, port, dan langkah verifikasi koneksi pertama yang aman."
date: 2026-08-17
category: "Sysadmin"
tags: ["ssh", "openssh", "linux", "sysadmin", "debian"]
image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=800&h=400&fit=crop"
author: "Alif Afriza"
series: "ssh-dari-nol"
seriesOrder: 2
---

Setelah memahami apa itu SSH, sekarang saatnya menyiapkan server OpenSSH pertama di mesin Linux. Artikel ini mengikuti praktik standar: instalasi, konfigurasi minimum yang aman, dan verifikasi bahwa server benar-benar bekerja.

## Instalasi OpenSSH Server

Di Debian dan Ubuntu, paket server SSH disebut `openssh-server`. Instal dengan:

```
sudo apt update
sudo apt install openssh-server
```

Setelah instalasi, layanan `sshd` otomatis berjalan. Periksa status:

```
systemctl status ssh
```

Firewall perlu dibuka untuk port SSH (standar 22):

```
sudo ufw allow ssh
sudo ufw enable
```

## File Konfigurasi Utama

Konfigurasi server SSH berada di `/etc/ssh/sshd_config`. Sebagian besar distro juga memiliki folder `/etc/ssh/sshd_config.d/` untuk tambahan konfigurasi per-file, yang lebih rapi untuk dikelola.

Konfigurasi minimum yang disarankan untuk mesin pribadi atau lab:

```
Port 22
PermitRootLogin no
PasswordAuthentication yes
PubkeyAuthentication yes
```

- `PermitRootLogin no`: melarang login sebagai root langsung lewat SSH. Masuk sebagai pengguna biasa dulu, lalu `sudo` untuk naik hak akses.
- `PasswordAuthentication yes`: mengizinkan login password, nyaman untuk pertama kali. Setelah kunci publik terpasang, sebaiknya dimatikan (dibahas di artikel hardening).
- `PubkeyAuthentication yes`: mengizinkan autentikasi kunci publik, standar keamanan terbaik.

Setiap perubahan `sshd_config` berlaku setelah reload:

```
sudo systemctl reload ssh
```

Penting: perintah reload tidak memutus sesi yang sedang berjalan, konfigurasi hanya berlaku untuk koneksi baru.

## Tes Konfigurasi Sebelum Reload

OpenSSH menyediakan alat pemeriksa konfigurasi:

```
sudo sshd -t
```

Jika tidak ada output dan exit code 0, konfigurasi valid. Output error akan menunjuk baris bermasalah. Biasakan menjalankan `sshd -t` sebelum reload, supaya typo tidak membuat server SSH mati total dan server kehilangan akses jarak jauh.

## Verifikasi Koneksi Pertama

Dari mesin lain, coba login:

```
ssh pengguna@alamat-server
```

Saat pertama kali, SSH menampilkan fingerprint server dan menanyakan konfirmasi. Jawab `yes`, ketik password, dan kamu masuk ke shell server.

Untuk memastikan konfigurasi terbaca, jalankan di server:

```
systemctl status ssh
ss -tlnp | grep ssh
```

Output `ss` menunjukkan sshd mendengarkan di port yang dikonfigurasi.

## Menangani Masalah Umum

Beberapa kasus yang sering membingungkan pemula:

1. **"Connection refused"** berarti port belum terbuka atau sshd tidak berjalan. Periksa `systemctl status ssh` dan firewall.
2. **Timeout koneksi** biasanya karena firewall memblokir di tengah jalan.
3. **Permission denied** saat password: pastikan `PasswordAuthentication yes` di sisi server (jika pakai password), atau kunci belum terdaftar (untuk kunci publik).
4. **Config tak terbaca**: cek urutan include `sshd_config.d/` dan pastikan tidak ada direktif ganda yang bertentangan.

Untuk diagnosis yang lebih jelas, jalankan klien dengan mode verbose:

```
ssh -v pengguna@alamat-server
```

Outputnya memperlihatkan tahap mana koneksi berhenti: DNS, TCP, pertukaran kunci, atau autentikasi.

## Mengamankan dari Langkah Pertama

Sebelum membuka server ke internet, biasakan:

- Login dengan ssh port non-standar di jaringan publik (buat meredam bot yang memindai port 22).
- Segera pasang kunci publik dan matikan login password.
- Jangan pernah mengizinkan `PermitRootLogin` dengan password.

Kunci dan hardening akan dibahas di artikel berikutnya, tapi prinsip sejak awal sudah harus benar.

**Lanjutan kurikulum:** selanjutnya pasang [autentikasi kunci publik dengan ssh-keygen](/blog/autentikasi-kunci-publik-ssh-keygen/) untuk menggantikan password.

## Referensi

- Man page `sshd_config(5)`, OpenSSH (referensi resmi semua direktif).
- Dokumentasi OpenSSH, openssh.com/manual.html (panduan server dan klien).
- Debian Wiki, *SSH*, wiki.debian.org/SSH (praktik instalasi dan konfigurasi Debian).
- Ubuntu Server Guide, *OpenSSH Server*, ubuntu.com/server/docs/openssh-server.
- NIST SP 800-52 Rev 2, *Guidelines for the Selection, Configuration, and Use of Transport Layer Security (TLS) Implementations* (acuan praktik kriptografi terkait).