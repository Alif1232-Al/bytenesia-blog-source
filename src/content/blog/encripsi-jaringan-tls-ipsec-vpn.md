---
title: "TLS, IPsec, dan VPN: Enkripsi Lalu Lintas Jaringan"
description: "Cara kerja TLS, IPsec, dan VPN untuk melindungi data dalam perjalanan: handshake TLS, tunnel, kapan memakai apa, dan kesalahan umum di homelab."
date: 2026-09-21
category: "Networking"
tags: ["networking", "tls", "ipsec", "vpn", "enkripsi"]
image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop"
author: "Alif Afriza"
series: "keamanan-jaringan-dari-nol"
seriesOrder: 9
---

Enkripsi adalah pelindung isi data saat data lewat jaringan. Tiga nama yang paling sering muncul: TLS (untuk aplikasi seperti web), IPsec (untuk jaringan), dan VPN (sebagai layanan yang memanfaatkan teknologi di atasnya). Artikel ini menjelaskan cara kerja masing-masing dan kapan memakainya.

## TLS: Kunci Web Modern

**TLS (Transport Layer Security)** mengamankan komunikasi aplikasi, paling dikenal sebagai HTTPS. Tujuannya tiga hal, yang sama persis dengan CIA Triad:

1. **Kerahasiaan**: isi percakapan tidak bisa dibaca penyadap.
2. **Integritas**: data yang diubah di tengah jalan ketahuan.
3. **Autentikasi**: kamu yakin berkomunikasi dengan server yang benar (diverifikasi lewat sertifikat).

Cara kerjanya secara ringkas:

```
Client -> Server: "halo, saya ingin koneksi aman, ini cipher yang saya dukung"
Server -> Client: "pakai cipher ini. Ini sertifikat saya."
Client: memverifikasi sertifikat (tanda tangan dari CA) dan membuat kunci sesi
Client -> Server: "kunci sesi sudah terkirim, mari mulai komunikasi terenkripsi"
```

Begitu kunci sesi terbentuk, isi komunikasi dienkripsi, dan kunci itu disepakati ulang secara berkala. Detil handshake TLS version 1.3 lebih cepat (satu round trip) dibanding versi lama.

## IPsec: Pengaman di Level Jaringan

**IPsec (IP Security)** adalah kerangka kerja protokol untuk mengamankan traffic IP antar perangkat atau antar jaringan. Dua mode utamanya:

- **Transport mode**: hanya isi paket yang dilindungi, header asli tetap. Cocok untuk komunikasi satu perangkat ke satu perangkat.
- **Tunnel mode**: seluruh paket dibungkus dalam paket baru. Inilah yang umum dipakai VPN site-to-site antar kantor.

IPsec terdiri dari dua protokol inti:

| Protokol | Fungsi |
|----------|--------|
| **AH** | Integritas dan autentikasi (tidak mengenkripsi isi) |
| **ESP** | Konfidensialitas (enkripsi) + integritas + autentikasi |

IPsec juga butuh mekanisme pertukaran kunci, biasanya IKE, yang membangun sesi dan kunci yang dipakai ESP/AH.

## VPN: Jembatan Antara Dua Jaringan

**VPN (Virtual Private Network)** adalah istilah produk dan teknik, bukan protokol tunggal. Ia membuat koneksi aman dari satu titik ke titik lain lewat jaringan publik, seolah-olah keduanya terhubung langsung di jaringan privat.

Contoh pemakaian VPN:

- **Remote access**: karyawan di rumah "masuk" ke jaringan kantor lewat internet.
- **Site-to-site**: dua kantor di kota berbeda terhubung seperti satu jaringan.
- **Privacy / tunneling personal**: (tergantung kebijakan penyedia; kalau dipakai untuk menembus pembatasan, perhatikan aturan negara masing-masing).

Kesalahpahaman umum: VPN tidak membuat kamu "anonim". VPN melindungi isi dan alamat tujuan dari ISP dan jaringan lokal, tapi penyedia VPN sendiri tetap bisa melihat lalu lintasmu. Pilih penyedia yang tidak mencatat log, atau lebih baik, self-host untuk kendali penuh.

## VPN Modern: WireGuard

Di bawa teknologi lama (OpenVPN, IPsec dengan banyak konfigurasi), **WireGuard** muncul sebagai VPN modern yang jauh lebih sederhana dan cepat. Ia memakai kriptografi mutakhir dan desain minimal, sehingga audit keamanannya lebih mudah.

```bash
# Di server: generate keypair
wg genkey | tee privatekey | wg pubkey > publickey

# Konfigurasi dasar Walkthrough/Peer (WC) di server
# [Interface] Address = 10.0.0.1/24, ListenPort = 51820
# [Peer] PublicKey = <publickey-peer>, AllowedIPs = 10.0.0.2/32
```

WireGuard cocok untuk homelab karena setupnya singkat dan performanya bagus. Walau begitu, pelajari dulu konsep *crypto* WireGuard (curve25519, ChaCha20, Poly1305) dari dokumentasi resmi sebelum mengadopsinya untuk keperluan penting.

## Kapan Memakai Apa?

- **Website / API**: TLS (HTTPS).
- **Akses jarak jauh ke satu server**: SSH (sudah terenkripsi bawaan).
- **Akses ke jaringan kantor dari luar**: VPN remote access (WireGuard / OpenVPN / IPsec).
- **Menghubungkan dua kantor**: VPN site-to-site (IPsec atau WireGuard tunnel).
- **Isolasi traffic dalam jaringan yang sama**: TLS antar layanan.

Jangan menumpuk. Tidak perlu VPN di atas HTTPS, tidak perlu TLS dua kali. Tiap lapisan menambah kompleksitas, yang juga menambah titik salah konfigurasi.

## Perangkap Homelab yang Sering Terjadi

1. **Meletakkan kepercayaan penuh pada VPN tanpa membatasi akses**. VPN memberi akses jaringan; tetap atur firewall di tujuan.
2. **Menggunakan sertifikat self-signed untuk HTTPS publik.**
3. **Membuka port VPN ke internet** tanpa rate limit dan monitoring. Gunakan fitur seperti fail2ban.
4. **Tidak memperbarui protokol lama yang sudah rentan** (misalnya TLS 1.0/1.1, yang sebaiknya dimatikan).

**Lanjutan kurikulum:** enkripsi juga berlaku untuk akses nirkabel, baca [keamanan WiFi: WPA2, WPA3, 802.1X, dan Rogue AP](/blog/keamanan-wifi-wpa2-wpa3-8021x/).

## Referensi

- RFC 8446, *The Transport Layer Security (TLS) Protocol Version 1.3*, rfc-editor.org/rfc/rfc8446.
- RFC 4301, *Security Architecture for the Internet Protocol*, rfc-editor.org/rfc/rfc4301 (arsitektur IPsec).
- RFC 7296, *Internet Key Exchange Protocol Version 2 (IKEv2)*, rfc-editor.org/rfc/rfc7296.
- Jason A. Donenfeld, *WireGuard: Next Generation Kernel Network Tunnel*, wireguard.com/papers/wireguard.pdf (desain WireGuard).
- RFC 7525, *Recommendations for Secure Use of TLS*, rfc-editor.org/rfc/rfc7525 (praktik TLS terbaik untuk implementasi).