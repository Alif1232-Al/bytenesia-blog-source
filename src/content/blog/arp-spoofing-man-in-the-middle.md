---
title: "ARP Spoofing dan Man-in-the-Middle: Serangan di Layer 2"
description: "Cara kerja ARP spoofing, mengapa ia berbahaya di jaringan lokal, bagaimana ia digunakan untuk man-in-the-middle, dan cara mendeteksi serta mencegahnya."
date: 2026-08-26
category: "Security"
tags: ["security", "arp-spoofing", "mitm", "layer2", "networking"]
image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&h=400&fit=crop"
author: "Alif Afriza"
series: "keamanan-jaringan-dari-nol"
seriesOrder: 4
---

ARP spoofing adalah salah satu serangan klasik yang paling sering ditemukan di jaringan lokal. Ia terlihat sederhana, tapi dampaknya sangat besar: penyerang bisa membaca, mengubah, atau memutus komunikasi antara kamu dengan perangkat lain tanpa kamu sadari.

## Apa Itu ARP?

Sebelum memahami serangannya, kenali dulu protokolnya. **ARP (Address Resolution Protocol)** adalah protokol yang menerjemahkan alamat IP menjadi alamat MAC (alamat fisik perangkat).

Saat komputer A ingin menghubungi komputer B di jaringan yang sama, ia bertanya ke seluruh jaringan:

```
"IP 192.168.1.10 punya MAC apa?"
```

Perangkat yang tahu menjawab, lalu semua perangkat menyimpan jawaban ini di tabel ARP yang di-cache. Proses ini berjalan terus setiap kali ada komunikasi baru.

## Cara Kerja ARP Spoofing

Masalah mendasar ARP: **ia tidak punya mekanisme verifikasi**. Siapa pun bisa mengirim jawaban ARP yang mengaku memiliki IP tertentu.

Penyerang dalam jaringan yang sama mengirim paket ARP yang isinya palsu:

```text
"192.168.1.10 (target) MAC-nya adalah MAC-ku"
```

Tabel ARP korban kemudian berisi alamat MAC penyerang untuk IP target. Dari titik itu, semua data yang dikirim korban ke target akan **diteruskan dulu melewati penyerang**, padahal korban mengira sedang kirim langsung ke target. Inilah dasar **man-in-the-middle (MITM)**.

## Apa yang Bisa Dilakukan Penyerang?

- **Menyadap isi percakapan** yang tidak terenkripsi (misalnya HTTP, telnet, FTP lama).
- **Mengubah data yang lewat** sebelum diteruskan.
- **Meniru layanan** (misalnya meniru gateway supaya password login jatuh ke tangan penyerang).
- **Menjatuhkan koneksi** target dengan sengaja (denial of service kecil).

Satu hal yang sering dilupakan: **HTTPS dan SSH tetap aman** dari pembacaan isi, karena data terenkripsi. ARP spoofing mencuri posisi lalu lintas, bukan enkripsi. Ini alasan kuat kenapa setiap layanan web modern wajib HTTPS.

## Cara Mendeteksi

Beberapa gejala yang bisa dilihat:

1. **Tabel ARP berisi MAC ganda**: dua IP berbeda dengan MAC yang sama adalah tanda klasik spoofing.

```bash
# Lihat tabel ARP di Linux
arp -a

# Di Windows
arp -a
```

2. **Di Wireshark**: filter `arp` menunjukkan banyak jawaban dari satu IP berbeda-beda.
3. **Duplicate IP detection**: beberapa sistem memberi peringatan "IP conflict" yang sering menjadi jejak spoofing.

## Cara Mencegah

| Metode | Cara Kerja |
|--------|-----------|
| **Port security di switch** | Switch hanya mengizinkan 1-2 MAC di satu port, serangan di kabel mati dengan sendirinya |
| **ARP static** | Entri ARP dimasukkan manual, tidak menerima jawaban ARP dinamis |
| **DAI (Dynamic ARP Inspection)** | Switch memvalidasi paket ARP dengan daftar IP-MAC yang sah |
| **Enkripsi semua lalu lintas** | HTTPS, SSH, VPN: isi tetap aman walau posisi trafik dicuri |
| **802.1X** | Perangkat harus autentikasi dulu sebelum dapat akses jaringan (dibahas di artikel lain) |

Untuk homelab, kombinasi paling realistis: **segmentation + enkripsi lalu lintas**. Di jaringan rumah kecil dengan perangkat yang dipercaya semua, risiko ARP spoofing rendah, tapi mengerti konsepnya tetap penting karena, ia fondasi dari banyak serangan lanjutan.

**Lanjutan kurikulum:** dari serangan satu perangkat ke serangan massal, pelajari [jenis serangan DoS dan DDoS serta mitigasinya](/blog/serangan-ddos-dos-mitigasi/).

## Referensi

- RFC 826, *An Ethernet Address Resolution Protocol*, rfc-editor.org/rfc/rfc826 (spesifikasi asli ARP).
- RFC 5227, *IPv4 Address Conflict Detection*, rfc-editor.org/rfc/rfc5227 (duplicate address yang terkait spoofing).
- Chris Sanders, *Practical Packet Analysis*, No Starch Press (bab tentang deteksi ARP).
- Cisco, *Dynamic ARP Inspection Configuration Guide*, documentation.cisco.com (konsep DAI).