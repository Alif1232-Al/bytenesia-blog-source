---
title: "TCP/IP untuk Keamanan: Port, Protokol, dan Enkapsulasi"
description: "Pahami cara kerja TCP/IP dari sisi keamanan: tiga-way handshake, port, alamat IP publik versus privat, dan mengapa enkapsulasi penting."
date: 2026-08-16
category: "Networking"
tags: ["networking", "tcp-ip", "ports", "protocol", "security-basics"]
image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=400&fit=crop"
author: "Alif Afriza"
series: "keamanan-jaringan-dari-nol"
seriesOrder: 2
---

TCP/IP adalah bahasa yang dipakai semua perangkat di internet untuk berbicara satu sama lain. Untuk memahami keamanan jaringan, kamu harus paham dulu bagaimana TCP/IP bekerja, karena hampir semua serangan memanfaatkan cara kerja ini.

## Model TCP/IP dalam Empat Lapis

| Lapisan | Tugas | Contoh Protokol |
|---------|-------|-----------------|
| **Aplikasi** | Data yang dimengerti pengguna | HTTP, HTTPS, DNS, SSH |
| **Transport** | Mengatur pengiriman antar aplikasi | TCP, UDP |
| **Internet** | Mencari alamat (routing) | IP, ICMP |
| **Network Access** | Koneksi fisik antar perangkat | Ethernet, WiFi |

Ketika kamu membuka sebuah website, data mengalir dari lapisan aplikasi, dibungkus (enkapsulasi) oleh tiap lapisan, dikirim lewat kabel, lalu dibuka kembali di sisi penerima.

## Alamat IP dan Port

### IP Publik dan Privat

- **IP publik**: alamat yang terlihat dari internet, unik di seluruh dunia.
- **IP privat**: alamat internal jaringan (contoh: 192.168.x.x, 10.x.x.x, 172.16-31.x.x), tidak bisa langsung dipakai dari internet tanpa NAT.

Sebagian besar rumah punya satu IP publik untuk seluruh jaringan, dan banyak perangkat dengan IP privat di belakangnya. Ini sendiri sudah bentuk perlindungan dasar: perangkat internal tidak langsung tersentuh dari internet.

### Port

Port adalah "lemari" di dalam alamat IP. Satu perangkat bisa menjalankan banyak layanan, dan port membedakan layanan yang satu dengan lainnya. Contoh umum:

| Port | Layanan |
|------|---------|
| 21 | FTP (tidak aman) |
| 22 | SSH |
| 25 | SMTP (email keluar) |
| 80 | HTTP (tidak aman) |
| 443 | HTTPS |
| 3389 | Remote Desktop (Windows) |

Setiap port yang terbuka adalah pintu. Semakin banyak pintu, semakin besar attack surface. Aturan dasar keamanan: **tutup semua port, buka hanya yang dibutuhkan**.

## Transport: TCP dan UDP

### TCP

TCP menjamin data sampai utuh dan urut. Semua koneksi TCP dimulai dengan **three-way handshake**:

```
Client → Server: SYN
Server → Client: SYN-ACK
Client → Server: ACK
```

Handshake ini menjadi sasaran beberapa jenis serangan (misalnya SYN flood, akan dibahas di artikel DDoS). Scanner keamanan memanfaatkannya untuk mendeteksi port terbuka: jika server menjawab SYN-ACK, port itu hidup.

### UDP

UDP lebih ringan, tidak ada pengakuan penerimaan. Cocok untuk video, game, dan DNS. Karena tidak ada handshake, UDP lebih sulit di-spoofing-deteksi dan sering disalahgunakan untuk serangan refleksi (amplifikasi).

## Enkapsulasi: Mengapa Penting untuk Keamanan?

Misal kamu mengirim pesan "hello" lewat HTTPS. Lapisan demi lapisan:

```
[Ethernet header][IP header][TCP header][TLS header]["hello"]
```

Tiap header berisi informasi kontrol: ke mana, dari mana, port apa, dan seterusnya. Serangan sering bekerja dengan memanipulasi header ini: menulis alamat palsu (spoofing), mengubah port, atau memecah data agar lolos filter.

Enkripsi terjadi pada lapisan aplikasi (TLS). Yang terenkripsi hanya isi pesan, bukan header. Itu sebabnya penyadap bisa tahu kamu mengunjungi situs X (dari alamat IP), tapi tidak bisa membaca isi halaman yang dikirim.

## Latihan

1. Lihat port yang terbuka di mesinmu dengan perintah berikut di PowerShell:

```powershell
netstat -ano | findstr LISTENING
```

2. Catat port yang tampil dan cari tahu layanan di baliknya.
3. Buka browser ke alamat IP publikmu, tapi jangan dulu melakukan apa-apa. Perhatikan di log router apakah ada probing masuk.

**Lanjutan kurikulum:** setelah memahami protokol, pelajari cara [membaca lalu lintas jaringan dengan Wireshark](/blog/wireshark-analisis-paket-pemula/) untuk pemula.

## Referensi

- RFC 791, *Internet Protocol*, rfc-editor.org/rfc/rfc791 (spesifikasi IP).
- RFC 793, *Transmission Control Protocol*, rfc-editor.org/rfc/rfc793 (TCP dan three-way handshake).
- RFC 768, *User Datagram Protocol*, rfc-editor.org/rfc/rfc768 (UDP).
- James Kurose dan Keith Ross, *Computer Networking: A Top-Down Approach*, Pearson (penjelasan model TCP/IP secara menyeluruh).
- RFC 1918, *Address Allocation for Private Internets*, rfc-editor.org/rfc/rfc1918 (IP privat).