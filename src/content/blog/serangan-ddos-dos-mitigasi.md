---
title: "Serangan DoS dan DDoS: Cara Kerja, Jenis, dan Mitigasi"
description: "Pahami denial of service dari akar: SYN flood, amplifikasi UDP, botnet, serta cara praktis memitigasi DDoS di server kecil seperti homelab."
date: 2026-08-31
category: "Security"
tags: ["security", "ddos", "dos", "syn-flood", "mitigation"]
image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=400&fit=crop"
author: "Alif Afriza"
series: "keamanan-jaringan-dari-nol"
seriesOrder: 5
---

Denial of Service (DoS) adalah serangan yang bertujuan membuat layanan tidak bisa diakses. Versi terdistribusinya, DDoS, melakukannya dari banyak perangkat sekaligus. Ini serangan yang paling sering dihadapi pemilik website, termasuk homelab yang terpapar internet.

## Apa Bedanya DoS dan DDoS?

- **DoS**: satu sumber menyerang satu target.
- **DDoS**: banyak perangkat (sering disebut botnet) menyerang satu target secara bersamaan.

DDoS jauh lebih sulit diblokir karena sumbernya tersebar di seluruh dunia. Kalau kamu cuma memblokir satu IP, masih ada ribuan lainnya.

## Jenis Serangan DDoS

### 1. Volume-Based (Menghabiskan Bandwidth)

Membanjiri koneksi sampai jalur internet penuh. Contoh: serangan **UDP flood** yang mengirim banyak paket UDP tanpa henti.

### 2. Protocol-Based (Menghabiskan Sumber Server)

Menyerang cara protokol bekerja. Contoh paling terkenal: **SYN flood**.

```text
Penyerang mengirim banyak paket SYN (permintaan koneksi),
tapi tidak pernah menyelesaikan handshake.
Server sibuk menunggu koneksi setengah jadi sampai kehabisan sumber daya.
```

Serangan lain di kategori ini: **ping of death** (paket ping yang terlalu besar), dan serangan yang memanfaatkan protokol seperti DNS dan NTP untuk **amplifikasi** (memantulkan lalu lintas kecil menjadi sangat besar).

### 3. Application-Layer (Menghabiskan Aplikasi)

Menargetkan aplikasi langsung, bukan jaringan. Contoh: **HTTP flood** yang terus meminta halaman website sampai server kewalahan, meniru perilaku pengguna biasa sehingga sulit dibedakan dari traffic normal.

## Cara Kerja Amplifikasi: Kenapa DDoS Bisa Sangat Besar

Protokol tertentu (misalnya DNS lama, NTP, memcached) merespons permintaan kecil dengan jawaban jauh lebih besar. Penyerang memalsukan alamat sumber (spoofing) ke IP korban, lalu mengirim pertanyaan kecil ke banyak server publik. Semua server menjawab ke korban sekaligus, menghasilkan banjir besar.

Ini sebabnya sebagian besar penyedia internet sudah menutup port yang rawan (seperti NTP port 123 dan memcached 11211) untuk memutus rantai ini, dan mengapa DDoS lebih kecil kemungkinannya terkena lapisan inti dari best practice **reverse proxy**.

## Cara Mendeteksi

Tanda khas serangan DDoS di server:

- Koneksi **half-open** membludak (lindungi dengan `ss -tan state syn-recv`).
- Lalu lintas naik drastis tapi tidak ada permintaan yang selesai.
- CPU / RAM server mendekati 100 persen tanpa beban aplikasi wajar.
- Error koneksi, timeout, atau load balancer yang terus melempar koneksi.

## Mitigasi Praktis untuk Homelab / Server Kecil

### 1. Cloudflare Tunnel (yang sudah kamu pakai)

Layanan seperti **Cloudflare** berada di antara server dan internet. Serangan DDoS membanjiri jaringan Cloudflare, bukan server kamu. Ini perlindungan terbaik untuk homelab dengan biaya nol, dan memang itulah kenapa website ini dipasang lewat Cloudflare Tunnel.

### 2. Limit Koneksi

Batasi jumlah koneksi baru per menit per IP di firewall:

```bash
# iptables: batasi SYN baru per detik dari satu IP (nilai contoh, sesuaikan)
iptables -A INPUT -p tcp --syn -m limit --limit 10/s -j ACCEPT
iptables -A INPUT -p tcp --syn -m limit --limit 30/m -j DROP
```

Perhatikan: limiter ini melindungi dari SYN flood kecil, tidak akan bertahan terhadap DDoS volume besar. Jangan membangun harapan berlebihan.

### 3. Gunakan Proxy / CDN

Kalau halamanmu statis, layanan CDN (Cloudflare, dan sebagainya) menyimpan salinan konten, sehingga server asal tidak perlu dipukul langsung. Pastikan alamat IP asli tidak bocor lewat DNS.

### 4. Monitoring

Pasang alert sederhana saat traffic naik di luar batas normal (digabung dengan uptime monitoring). Dengan serangan volume kecil, kamu punya waktu untuk bereaksi sebelum server mati.

## Apa yang Tidak Bisa Dilakukan Sendiri

Untuk DDoS besar (ratusan Gbps), mitigasi hanya efektif di tingkat jaringan penyedia atau provider anti-DDoS. Homelab tidak akan pernah menang melawan itu sendirian. Ini bukan kegagalan konfigurasi, tapi fakta fisik bandwidth. Solusinya selalu di depan server (Cloudflare, atau layanan sejenis), bukan di dalam server.

**Lanjutan kurikulum:** pertahanan paling mendasar terhadap serangan adalah [firewall: konsep, jenis, dan konfigurasi dasar](/blog/firewall-jenis-konfigurasi-dasar/).

## Referensi

- RFC 4732, *Internet Denial of Service: Considerations and New Directions*, rfc-editor.org/rfc/rfc4732 (analisis terstruktur jenis DoS).
- RFC 4987, *TCP SYN Flooding Attacks and Common Mitigations*, rfc-editor.org/rfc/rfc4987 (penjelasan SYN flood dan mitigasi).
- NIST SP 800-61 Rev 2, *Computer Security Incident Handling Guide*, csrc.nist.gov/pubs/sp/800/61/r2/final (roadmap penanganan insiden).
- Cloudflare Learning Center, cloudflare.com/learning (dokumentasi jenis DDoS yang mutakhir).