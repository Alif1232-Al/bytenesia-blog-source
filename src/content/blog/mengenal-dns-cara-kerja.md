---
title: "Mengenal DNS: Apa itu dan Bagaimana Cara Kerjanya?"
description: "Penjelasan lengkap tentang DNS (Domain Name System) - mulai dari konsep dasar hingga cara kerjanya di balik layar."
date: 2026-08-25
category: "Networking"
tags: ["networking", "dns", "internet", "tutorial"]
image: "https://images.unsplash.com/photo-1591808216268-ce0b82787efe?w=800&h=400&fit=crop"
author: "Alif Afriza"
series: "jaringan-dari-nol"
seriesOrder: 3
---

## Apa itu DNS?

DNS atau **Domain Name System** adalah sistem yang menerjemahkan nama domain (seperti google.com) menjadi alamat IP (seperti 142.250.80.46). Tanpa DNS, kita harus mengingat alamat IP untuk setiap website yang ingin dikunjungi.

## Analogi Sederhana

Bayangkan DNS seperti buku telepon internet:
- **Nama domain** = Nama orang
- **Alamat IP** = Nomor telepon

Ketika kamu mengetik "google.com" di browser, DNS akan mencari alamat IP yang sesuai, lalu browser menghubungi server di alamat tersebut.

## Cara Kerja DNS

Berikut langkah ketika kamu mengakses sebuah website:

1. **Browser Check** - Browser mengecek cache lokal
2. **OS Cache** - Jika tidak ada, OS mengecek cache-nya
3. **Router Cache** - Router juga punya cache DNS
4. **ISP DNS** - Query dikirim ke DNS server ISP
5. **Root DNS** - Jika tidak ketemu, ditanyakan ke root server
6. **TLD Server** - Root server merujuk ke TLD server (.com, .id, dll)
7. **Authoritative DNS** - TLD server merujuk ke DNS server domain
8. **Response** - Alamat IP dikembalikan ke browser

```
Browser → OS → Router → ISP DNS → Root → TLD → Authoritative → IP Address
```

## Rekam DNS (DNS Records)

| Record | Fungsi | Contoh |
|--------|--------|--------|
| **A** | Domain ke IPv4 | example.com → 93.184.216.34 |
| **AAAA** | Domain ke IPv6 | example.com → 2606:2800:220:1::248 |
| **CNAME** | Alias domain | www → example.com |
| **MX** | Mail server | example.com → mail.example.com |
| **TXT** | Teks informasi | Verifikasi domain, SPF, DKIM |
| **NS** | DNS server | Domain → ns1.example.com |

## Self-Hosted DNS dengan Pi-hole

Di homelab, kamu bisa menjalankan Pi-hole sebagai DNS server:

```bash
# Install Pi-hole di Docker
docker run -d \
  --name pihole \
  -p 53:53/tcp \
  -p 53:53/udp \
  -p 80:80 \
  -e TZ=Asia/Jakarta \
  pihole/pihole:latest
```

Fitur Pi-hole:
- **Ad-blocking** - Blokir iklan di seluruh jaringan
- **DNS over HTTPS** - Enkripsi DNS query
- **Query logging** - Monitor aktivitas DNS
- **Custom rules** - Buat aturan blokir sendiri

## Tips Keamanan DNS

1. Gunakan DNS over HTTPS (DoH) atau DNS over TLS (DoT)
2. Pertimbangkan self-hosted DNS untuk privasi lebih
3. Gunakan DNS filtering untuk blokir malware
4. Backup konfigurasi DNS kamu

## Kesimpulan

DNS adalah fondasi internet yang sering diabaikan. Dengan memahami DNS, kamu bisa:
- Troubleshoot masalah jaringan
- Meningkatkan keamanan dan privasi
- Mengoptimalkan performa browsing
- Membangun infrastruktur homelab yang lebih baik
