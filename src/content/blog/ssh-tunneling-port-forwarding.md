---
title: "SSH Tunneling dan Port Forwarding: Membuka Jaringan Sewenang-Wenang"
description: "Menggunakan SSH -L, -R, dan -D untuk meneruskan port dengan aman: tunnel ke database internal, akses layanan balik (reverse), dan tunnel SOCKS dinamis."
date: 2026-09-01
category: "Networking"
tags: ["ssh", "tunneling", "port-forwarding", "socks", "networking"]
image: "https://images.unsplash.com/photo-1571607388263-1044f9ea01dd?w=800&h=400&fit=crop"
author: "Alif Afriza"
series: "ssh-dari-nol"
seriesOrder: 5
---

SSH tunneling adalah salah satu alasan utama kenapa SSH disebut "jaringan sewenang-wenang". Dengan satu perintah, kamu bisa mengakses layanan yang seharusnya tertutup, dan melewati pembatasan jaringan dengan aman. Ini kekuatan lanjutan dari kurikulum kita.

## Konsep Dasar

Port forwarding (atau tunneling) meneruskan lalu lintas dari satu port ke port lain melewati koneksi SSH yang sudah terenkripsi. Manfaatnya: data bergerak aman, dan layanan yang terletak di jaringan pribadi bisa dijangkau tanpa membukanya ke internet.

SSH memiliki tiga jenis forwarding utama: local, remote, dan dynamic.

## Local Forwarding (-L)

Local forwarding mengarahkan port di mesin lokal ke suatu tujuan di sisi server. Contoh klasik: server database (misal MySQL) hanya mendengar di localhost di server internal, dan kamu ingin mengaksesnya dari laptop.

```
ssh -L 3306:localhost:3306 pengguna@server
```

Di mesin lokal sekarang port `3306` terhubung ke `localhost:3306` di server. Aplikasi yang memakai port tersebut tampak seperti berjalan lokal, padahal data lewat koneksi SSH.

Syntax umum: `-L <port-lokal>:<host-tujuan>:<port-tujuan>`.

## Remote Forwarding (-R)

Remote forwarding arahnya terbalik: port di server diteruskan ke layanan di mesin lokal. Berguna untuk layanan yang berjalan di laptop/lab tetapi ingin diakses dari server internet:

```
ssh -R 8080:localhost:3000 pengguna@server
```

Koneksi ke `server:8080` akan diteruskan ke `localhost:3000` di mesin lokal. Umum dipakai saat perlu meng-expose aplikasi development ke server untuk tes bersama.

## Dynamic Forwarding (-D) dan SOCKS

Dynamic forwarding menjadikan SSH sebagai **proksi SOCKS**: browser atau alat lain yang mengarahkan traffic ke port tersebut akan meneruskannya lewat server, tanpa perlu tahu tujuan pastinya.

```
ssh -D 1080 pengguna@server
```

Set browser memakai `SOCKS5 localhost:1080`, lalu semua request browsing melewati server. Ini menciptakan "VPN ringan": trafik internet terlihat berasal dari server, dan dienkripsi di perjalanan.

## Jump Host: Melompati Gerbang

Saat sebuah server hanya bisa diakses lewat satu titik gerbang (bastion/jump host), kamu bisa meneruskan lewat dua hop sekaligus:

```
ssh -J bastion pengguna@server-internal -L 8080:localhost:8080
```

Opsi `-J` (ProxyJump) didukung klien modern. Bahkan bisa dirangkai berurutan: `-J a,b,c`. Ini dibahas lebih dalam di artikel jump host.

## Amankan Tunnel: Konfigurasi Diperlukan

Hardening pada artikel sebelumnya mematikan `AllowTcpForwarding no`. Kalau kamu memakai tunnel, aktifkan:

```
AllowTcpForwarding yes
```

Ingat: setiap tunnel adalah jalur lain ke layanan. Jaga daftar `AllowUsers` tetap sempit, supaya tunnel hanya bisa dipakai orang yang boleh masuk.

## Men-debug Tunnel

Saat tunnel tidak bekerja, periksa dalam urutan:

1. Apakah koneksi SSH berhasil? (salah satu hop gagal di indikasi paling jelas)
2. Apakah port tujuan terbuka? Cek dari server: `ss -tlnp | grep 3306`.
3. Apakah host tujuan diinterpretasikan dari lokasi yang benar? Kekeliruan umum: `localhost` dalam tunnel diinterpretasikan dari server, bukan dari laptop.

## Menutup

Tunnel SSH mengubah satu koneksi biasa menjadi jalan raya terenkripsi ke layanan internal, proksi SOCKS, dan akses lintas firewall. Kuncinya hafal tiga jenis: local, remote, dynamic, plus jump host.

**Lanjutan kurikulum:** selanjutnya, transfer file aman lewat [scp, sftp, dan rsync over ssh](/blog/file-transfer-scp-sftp-rsync/).

## Referensi

- Man page `ssh(1)`, bagian `-L`, `-R`, `-D`, `-J` (OpenSSH).
- Man page `ssh_config(5)`, bagian `LocalForward`, `RemoteForward`, `DynamicForward`, `ProxyJump`.
- RFC 4254, *The Secure Shell (SSH) Connection Protocol*, rfc-editor.org/rfc/rfc4254 (channel dan forwarding).
- SSH, The Secure Shell: The Definitive Guide, O'Reilly Media (bab tunneling).