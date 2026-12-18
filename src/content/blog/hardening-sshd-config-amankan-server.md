---
title: "Hardening SSH: Mengamankan sshd_config Server di Internet"
description: "Langkah-langkah mengunci server SSH yang terpapar internet: mematikan password, membatasi pengguna, fail2ban, dan daftar praktik terbaik yang siap diterapkan."
date: 2026-08-27
category: "Security"
tags: ["ssh", "hardening", "sshd", "fail2ban", "security"]
image: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=800&h=400&fit=crop"
author: "Alif Afriza"
series: "ssh-dari-nol"
seriesOrder: 4
---

Server yang terpapar internet akan dihantam percobaan login terus-menerus oleh bot. Mengamankan SSH bukan opsional, tapi wajib, terutama setelah kunci publik terpasang. Artikel ini menyusun hardening dari yang paling berdampak ke yang lanjutan.

## Prinsip Dasar Hardening

Hardening SSH bertujuan memperkecil permukaan serangan: sedikit cara login, sedikit pengguna yang boleh masuk, sedikit algoritma yang lemah, dan deteksi untuk percobaan mencurigakan. Semua dimulai dari satu file: `sshd_config`.

## Langkah 1: Matikan Login Password

Setelah kunci publik terpasang dan terverifikasi di semua perangkat, matikan password:

```
PasswordAuthentication no
```

Pastikan benar-benar bisa login dengan kunci **sebelum** reload, dan tetap punya akses konsol langsung (misal dari dashboard VPS/proxmox) sebagai pintu darurat. Mematikan password menghapus serangan brute force utama: bot yang menebak password.

## Langkah 2: Batasi Pengguna dan Root

Larang login root langsung dan batasi pengguna yang boleh SSH:

```
PermitRootLogin no
AllowUsers alif deployserver admin
```

`AllowUsers` mendaftar pengguna yang diizinkan. Semua akun lain ditolak sejak awal autentikasi. Untuk pola wajib, gunakan `AllowGroups ssh-users`.

Jangan izinkan root dengan `PermitRootLogin yes` kecuali ada alasan kuat; untuk tugas administratif gunakan `sudo`.

## Langkah 3: Batasi Protokol dan Alat

Beberapa perangkat lama mendukung SSH versi lama. Pastikan hanya SSH versi baru yang aktif:

```
Protocol 2
```

Batasi juga kemampuan forwarding yang tidak dipakai, supaya sesi tidak bisa disalahgunakan menjadi pintu masuk:

```
AllowAgentForwarding no
AllowTcpForwarding no
```

Aktifkan kembali hanya saat dibutuhkan (misal tunnel port), karena keduanya bisa menjadi jalur akses ke jaringan internal.

## Langkah 4: Kunci yang Kuat Saja

Batasi jenis kunci host dan kunci klien ke algoritma modern:

```
HostKeyAlgorithms ssh-ed25519
KexAlgorithms curve25519-sha256
Ciphers chacha20-poly1305@openssh.com,aes256-gcm@openssh.com
```

Jangan menyalin daftar cipher dan KEX dari artikel acak tanpa memahami. OpenSSH versi saat ini sudah memilih algoritma aman secara default; batasan manual paling berguna untuk melarang algoritma tersisa yang sudah tua.

## Langkah 5: Antisipasi Brute Force dengan fail2ban

fail2ban memantau log dan memblokir IP yang berulang kali gagal login:

```
sudo apt install fail2ban
```

Buat `/etc/fail2ban/jail.local`:

```
[sshd]
enabled = true
port = ssh
maxretry = 5
bantime = 3600
findtime = 600
```

Setelah 5 percobaan gagal dalam 10 menit, IP diblokir 1 jam. Kalau kamu login berkali-kali dari IP yang berubah-ubah (misal rumah dinamis), sesuaikan `maxretry` supaya tidak mengunci dirimu sendiri.

## Langkah 6: Pindah Port? Pertimbangkan Dulu

Memindah `Port` dari 22 ke nomor lain (misal 2222) berhasil meredam sebagian besar serangan bot, karena bot memindai port 22. Tapi ini bukan pengaman: penyerang yang menargetkanmu akan menemukan port barunya dengan cepat. Anggap pindah port sebagai pengurang kebisingan, bukan pengaman utama.

## Langkah 7: Notebook yang Aman di sisi Server

Bahkan serangan tidak lebih berbahaya dari kunci yang bocor. Catat kemungkinan risiko dari sisi server:

- Rotasi kunci secara berkala (buat pasangan baru, hapus yang lama).
- Audit `authorized_keys` dan sesi aktif berkala.
- Pantau `journalctl -u ssh` untuk pola login mencurigakan.
- Aktifkan MFA untuk admin jika memungkinkan (misal modul pam_google_authenticator atau yakopfh).

## Menutup

Hardening SSH adalah standar minimum untuk server apa pun di internet: password dimatikan, root dilarang, pengguna dibatasi, kegagalan dipantau. Dengan langkah-langkah ini, kebisingan serangan bot jauh berkurang dan sisa masalah berpindah ke pengelolaan kunci yang benar.

**Lanjutan kurikulum:** koneksi aman siap digunakan untuk [tunneling dan port forwarding](/blog/ssh-tunneling-port-forwarding/), salah satu kemampuan SSH yang paling berguna.

## Referensi

- Man page `sshd_config(5)`, OpenSSH.
- OpenSSH FAQ, openssh.com/faq.html (bagian rekomendasi keamanan dan konfigurasi).
- EOF Tools, *SSH best practices*, sshconfig.dev (kumpulan praktik aman terverifikasi komunitas).
- Dokumentasi fail2ban, fail2ban.org/wiki/index.php/Fail2ban.
- SSH, The Secure Shell: The Definitive Guide, O'Reilly Media (bab keamanan dan hardening).