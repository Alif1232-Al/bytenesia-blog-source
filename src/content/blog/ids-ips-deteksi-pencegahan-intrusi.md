---
title: "IDS dan IPS: Deteksi dan Pencegahan Intrusi"
description: "Perbedaan IDS vs IPS, signature-based vs anomaly-based, deployment penting di jaringan, serta contoh praktis Snort dan Suricata."
date: 2026-09-15
category: "Security"
tags: ["security", "ids", "ips", "snort", "suricata", "monitoring"]
image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop"
author: "Alif Afriza"
series: "keamanan-jaringan-dari-nol"
seriesOrder: 8
---

Firewall menjaga batas. Tapi bagaimana jika penyerang sudah masuk, atau jika ancaman datang dari dalam jaringan? Di sinilah peran **IDS (Intrusion Detection System)** dan **IPS (Intrusion Prevention System)**.

## IDS vs IPS: Apa Bedanya?

- **IDS**: mendeteksi dan memberikan peringatan. Ia pasif, memantau lalu lintas dan memberi tahu admin bila menemukan kecurigaan. Tidak menghentikan apa pun secara langsung.
- **IPS**: mendeteksi **dan** menghentikan. Ia aktif, bisa memblokir paket mencurigakan secara langsung.

Analogi: IDS seperti kamera pengawas yang merekam dan memberi tahu security; IPS seperti kamera yang sekaligus mengunci pintu otomatis saat melihat orang mencurigakan.

| Kemampuan | IDS | IPS |
|-----------|-----|-----|
| Mendeteksi intrusi | Ya | Ya |
| Memberi peringatan | Ya | Ya |
| Menghentikan lalu lintas | Tidak | Ya |
| Risiko menghambat traffic normal | Rendah | Sedang (false positive bisa memblokir layanan sah) |
| Posisi umum di jaringan | TAP / monitor port | Inline di jalur traffic |

Risiko utama IPS adalah **false positive**: memblokir sesuatu yang sebenarnya normal. Karena itu IPS yang baik butuh tuning agar tidak membuat layanan legi sendiri menjadi mati.

## Metode Deteksi

### Signature-Based

Mencocokkan lalu lintas dengan pola serangan yang sudah dikenal (signature). Contoh nyata: tanda paket yang mencocokkan exploit tertentu.

- Keunggulan: cepat, akurat untuk serangan yang sudah dikenal.
- Kelemahan: tidak bisa mendeteksi serangan baru yang belum punya signature.

### Anomaly-Based

Membangun "gambaran normal" lalu memperingatkan saat ada penyimpangan: trafik naik drastis, protokol aneh, jam-jam aneh, dan sebagainya.

- Keunggulan: bisa mendeteksi serangan baru.
- Kelemahan: banyak false positive; mendefinisikan "normal" itu sulit.

Kombinasi keduanya adalah praktik umum: signature menangkap yang sudah dikenal, anomaly menjaring yang belum dikenal.

## Di Mana Dipasang?

Posisi pemasangan menentukan apa yang bisa dilihat sistem.

- **Di luar firewall** (batas internet): melihat semua serangan mentah yang masuk.
- **Di dalam, di depan server kritis**: fokus pada aset paling sensitif.
- **Di jalur antar segmen**: memantau komunikasi internal, tempat threat sering bergerak horizontal.

Untuk homelab, tempat paling realistis adalah **jembatan pasif** di depan server publik (misalnya memirror port dari switch ke mesin yang menjalankan IDS), atau menjalankan agent di mesin utama.

## Contoh Praktis: Suricata / Snort

Snort dan Suricata adalah engine deteksi open source paling populer. Keduanya membaca aturan (rules) untuk mengenali pola. Struktur rule Suricata/Snort kira-kira seperti ini:

```text
alert tcp $HOME_NET any -> $EXTERNAL_NET 22 (msg:"SSH scan"; flow:to_server,established;
  threshold: track by_src, count 10, seconds 60; sid:1000001; rev:1;)
```

Artinya: peringatkan bila ada lebih dari 10 koneksi ke port 22 dari satu sumber dalam 60 detik, ditandai sebagai kemungkinan SSH scan.

Contoh menjalankan Suricata di Docker:

```bash
docker run -d --name suricata \
  --network host \
  -v /etc/suricata:/etc/suricata \
  jasonish/suricata -i eth0
```

Hasil alert bisa dilihat di file log `fast.log` / `eve.json`, atau dikirim ke SIEM (dibahas di artikel tingkat lanjut).

## Tuning yang Benar

- Mulai dari mode **IDS** (alert saja), tidak langsung IPS. Amati dulu selama 1-2 minggu, pelajari false positive.
- Buat **allowlist** untuk pola yang ternyata normal di jaringanmu (misalnya monitoring internal di DNS).
- Matikan rule yang tidak relevan dengan lingkunganmu.
- Baru tingkatkan ke **IPS** untuk pola yang sudah kamu percaya.

## Keterbatasan yang Jujur

IDS/IPS tidak melihat lalu lintas yang terenkripsi (HTTPS, TLS) secara utuh. Ia hanya melihat metadata (alamat, port, ukuran). Untuk isi yang terenkripsi, dibutuhkan pendekatan lain (misalnya TLS inspection di proxy, atau analisis di perangkat akhir). Jangan membangun ekspektasi bahwa IDS melihat semua.

**Lanjutan kurikulum:** semua deteksi itu bergantung pada data yang aman; pelajari cara [melindungi lalu lintas dengan TLS, IPsec, dan VPN](/blog/encripsi-jaringan-tls-ipsec-vpn/).

## Referensi

- NIST SP 800-94, *Guide to Intrusion Detection and Prevention Systems (IDPS)*, csrc.nist.gov/pubs/sp/800/94/final (panduan resmi IDS/IPS terlengkap).
- Snort user manual (snort.org) dan Suricata documentation (suricata.io).
- RFC 4765, *Intrusion Detection Message Exchange Format*, rfc-editor.org/rfc/rfc4765 (format pesan IDS).
- NIST SP 800-92, *Guide to Computer Security Log Management*, csrc.nist.gov/pubs/sp/800/92/final (mengelola log yang dihasilkan IDS/IPS).