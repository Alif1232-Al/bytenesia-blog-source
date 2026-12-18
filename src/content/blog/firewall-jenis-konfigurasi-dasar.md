---
title: "Firewall: Konsep, Jenis, dan Konfigurasi Dasar"
description: "Pahami firewall dari konsep sampai praktik: stateful vs stateless, NGFW, rule paling penting, dan cara menyusun konfigurasi yang aman dengan default-deny."
date: 2026-09-05
category: "Security"
tags: ["security", "firewall", "iptables", "ngfw", "default-deny"]
image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=400&fit=crop"
author: "Alif Afriza"
series: "keamanan-jaringan-dari-nol"
seriesOrder: 6
---

Firewall adalah penjaga gerbang antara jaringan kamu dan dunia luar. Dia memutuskan paket mana yang boleh lewat dan mana yang ditolak. Artikel ini membahas konsep, jenis-jenis firewall, dan cara menyusun aturan yang benar.

## Apa yang Dilakukan Firewall?

Firewall memeriksa paket yang lewat dan mencocokkannya dengan aturan. Berdasarkan aturan itu, paket boleh lewat, ditolak, atau dijatuhkan (drops tanpa balasan). Aturan disusun secara berurutan, dan keputusan pertama yang cocok biasanya yang berlaku.

Dua keputusan yang sering membingungkan pemula:

- **Reject**: menolak dan memberi tahu pengirim dengan pesan error. Berguna agar pengguna tahu koneksinya ditolak.
- **Drop**: diam-diam membuang paket tanpa balasan. Lebih aman untuk menutup port yang tidak dipakai, karena penyerang tidak mendapat informasi.

## Stateful vs Stateless

### Stateless Firewall

Memeriksa setiap paket sendiri-sendiri tanpa ingatan. Cepat, tapi mudah dikelabui karena ia tidak tahu konteks percakapan.

### Stateful Firewall

Mengingat status koneksi yang sedang berlangsung. Ia tahu bahwa paket dengang ini bagian dari koneksi yang sudah diizinkan, jadi tidak perlu memeriksa ulang semuanya. Ini standar modern. Firewall stateful juga punya **connection tracking** yang bisa menghentikan paket yang tidak cocok dengan percakapan yang sah.

## Jenis Firewall Berdasarkan Arsitektur

| Jenis | Ciri | Kapan Dipakai |
|-------|------|---------------|
| **Packet filtering** | Memeriksa header paket (IP, port, protokol) | Router sederhana, iptables |
| **Stateful** | Menambahkan ingatan koneksi lebih banyak | Standar firewall jaringan |
| **Application / NGFW** | Memeriksa isi aplikasi, user, dan konteks | Perusahaan, kebutuhan granular |
| **Host-based** | Menjaga satu perangkat, bukan jaringan | Laptop, server individual |

Jangan terkecoh dengan label. Sebuah firewall bisa memakai beberapa teknik sekaligus, dan yang terbaik bukan yang paling mahal, tapi yang paling sesuai dengan kebutuhan dan yang aturannya dipahami.

## Prinsip Dasar Penyusunan Aturan: Default-Deny

Aturan firewall yang benar dimulai dengan **default-deny**: segala sesuatu ditolak kecuali yang secara eksplisit diizinkan.

```
[, koneksi baru yang bukan ke port 443 dan 22 ditolak]
```

Penjelasan logisnya: lebih sulit menyusun daftar "larang" yang lengkap daripada daftar "izinkan" yang pendek. Mendaftar yang boleh itu terbatas dan bisa diaudit; mendaftar yang dilarang tidak pernah selesai.

## Konfigurasi Contoh: iptables untuk Server Minimal

Contoh di bawah memakai logika **default-deny** untuk layanan web (port 80/443) dan SSH (port 22). Nilainya contoh, sesuaikan dengan kebutuhanmu.

```bash
# Set kebijakan awal: tolak semua yang masuk, izinkan semua yang keluar
iptables -P INPUT DROP
iptables -P FORWARD DROP
iptables -P OUTPUT ACCEPT

# Izinkan koneksi yang sudah terjalin (response) masuk
iptables -A INPUT -m state --state ESTABLISHED,RELATED -j ACCEPT

# Izinkan localhost (jangan pernah memblokir loopback, banyak layanan bergantung padanya)
iptables -A INPUT -i lo -j ACCEPT

# Izinkan SSH (biasakan batasi source dengan IP kamu sendiri kalau memungkinkan)
iptables -A INPUT -p tcp --dport 22 -m state --state NEW -j ACCEPT

# Izinkan HTTP dan HTTPS
iptables -A INPUT -p tcp --dport 80 -m state --state NEW -j ACCEPT
iptables -A INPUT -p tcp --dport 443 -m state --state NEW -j ACCEPT

# Semua selain itu drop
iptables -A INPUT -j DROP

# Simpan aturan
iptables-save > /etc/iptables/rules.v4
```

Perhatikan urutannya: **default-deny di awal sebagai kebijakan, izin spesifik di tengah, dan drop di akhir**.

## Cara Menguji Firewall

1. Pastikan aturan sudah diterapkan: `iptables -L -n -v` (lihat counter paket yang di-drop).
2. Scan dari luar dengan `nmap -sS <ip>` dan pastikan port yang tidak diizinkan tidak tampil.
3. Pastikan layanan yang diizinkan masih bisa diakses.
4. Simpan snapshot konfigurasi sebelum perubahan besar, supaya bisa dikembalikan kalau ada kesalahan.

Perhatikan: konfigurasi di atas untuk server; jangan diterapkan mentah-mentah ke router rumah atau perangkat yang menjalankan banyak layanan, karena bisa memutus koneksi yang dibutuhkan sistem.

**Lanjutan kurikulum:** firewall bekerja paling baik jika jaringanmu sudah [dibagi dengan VLAN dan segmentasi](/blog/vlan-segmentasi-keamanan-jaringan/).

## Referensi

- NIST SP 800-41 Rev 1, *Guidelines on Firewalls and Firewall Policy*, csrc.nist.gov/pubs/sp/800/41/r1/final (panduan resmi konsep firewall).
- RFC 2979, *Behavior of and Requirements for Internet Firewalls*, rfc-editor.org/rfc/rfc2979 (perilaku yang diharapkan dari firewall).
- Dokumentasi iptables / nftables resmi (man page `iptables(8)`, `nft(8)`).
- William Stallings, *Network Security Essentials*, Pearson (bab firewall dalam konteks keamanan).