---
title: "Keamanan WiFi: WPA2, WPA3, 802.1X, dan Rogue AP"
description: "Amankan jaringan nirkabel: kekuatan dan kelemahan WPA2 hingga WPA3, enterprise 802.1X, cara mendeteksi rogue access point, dan praktik aman WiFi ruamah."
date: 2026-09-25
category: "Networking"
tags: ["networking", "wifi", "wpa2", "wpa3", "802.1x", "security"]
image: "https://images.unsplash.com/photo-1548544027-1a96c4c24c7a?w=800&h=400&fit=crop"
author: "Alif Afriza"
series: "keamanan-jaringan-dari-nol"
seriesOrder: 10
---

WiFi adalah gerbang lain ke jaringanmu, dan sering jadi yang paling lemah. Sinyal radio tidak mengenal dinding: siapa pun dalam jangkauan bisa mencoba masuk. Artikel ini membahas standar keamanan WiFi dari yang umum sampai tingkat enterprise.

## Mengapa WiFi Berbeda dari Kabel

Traffic WiFi merambat di udara. Berbeda dengan kabel yang harus disambungkan secara fisik, sinyal wifi bisa ditangkap siapa saja yang berada dalam radius. Karena itu:

1. Enkripsi wajib ada (kalau tidak, isi traffic bisa dibaca siapa saja).
2. Autentikasi harus mencegah yang bukan berhak masuk.
3. Perangkat seperti access point (AP) sah harus dibuktikan, agar orang tidak memasang AP palsu.

## Evolusi Standar Keamanan WiFi

| Standar | Enkripsi | Kapan | Catatan |
|---------|----------|-------|---------|
| **WEP** | RC4 (lemah) | Era 1999 | Sudah bisa dipecahkan dalam hitungan menit, jangan dipakai |
| **WPA** | TKIP | 2003 | Pengganti sementara WEP, jangan dipakai untuk produksi |
| **WPA2** | AES-CCMP | 2004 | Standar umum hingga saat ini, masih wajar bila satu-satunya opsi |
| **WPA3** | AES, SAE handshake | 2018 | Rekomendasi modern, lebih tahan terhadap serangan password |

### Kelemahan WPA2

WPA2 adalah standar yang sangat baik, tapi punya satu kelemahan yang dikenal: **KRACK** (Key Reinstallation Attack, 2017), yang bisa memaksa kunci ulang dipakai dan membuka celah pada kondisi tertentu. Selain itu, password yang lemah tetap bisa dipecahkan lewat serangan offline/brute force. Untuk rumah, password panjang dan acak adalah kunci pertahanan.

### Apa yang Lebih Baik dari WPA3?

- **SAE (Simultaneous Authentication of Equals)** menggantikan handshake WPA2 yang rentan; brute force password menjadi jauh lebih sulit.
- Dukungan **enkripsi untuk Open Network**: beberapa jaringan WPA3 bisa tetap mengenkripsi traffic walau tanpa password.
- Setiap perangkat yang connect memiliki **enkripsi unik** sehingga tidak bisa saling menyadap satu sama lain.

Jika semua perangkatmu suport WPA3, gunakan WPA3 sebisa mungkin. Jika ada perangkat lama yang hanya mendukung WPA2, gunakan mode transisi WPA2/WPA3, bukan WPA2 saja.

## Mode Autentikasi: Personal vs Enterprise

### Personal (PSK)

Satu password bersama untuk semua pengguna. Sederhana, cocok untuk rumah:

```
SSID: MyHome
Password: <password panjang acak>
```

Kelemahan: semua perangkat berbagi kunci yang sama; kalau satu perangkat bocor, seluruh kunci menjadi tidak aman.

### Enterprise (802.1X)

Konsep yang dijelaskan di artikel 802.1X diterapkan ke WiFi: setiap perangkat/pengguna punya identitas sendiri (biasanya username/password atau sertifikat).

```
SSID: CorpWiFi
Autentikasi: 802.1X -> RADIUS server -> database pengguna
```

Keunggulan: tiap pengguna bisa dicabut aksesnya satu-satu tanpa memutus yang lain, dan ada jejak audit siapa yang connect kapan.

## Rogue Access Point: Bahaya yang Sering Terlupakan

**Rogue AP** adalah access point yang dipasang tanpa izin di jaringan, misalnya karyawan membawa router pribadi ke kantor dan mencolokkan ke jaringan internal. Ini sangat berbahaya karena:

- Router pribadi itu membuat subnet sendiri yang tidak terkendali.
- Ia bisa menjebak pengguna dan mencuri traffic (evil twin).
- Ia melewati semua kebijakan keamanan yang sudah dibangun.

Cara mendeteksi:

- **Wireless Intrusion Detection (WIDS)**: memindai gelombang untuk menemukan SSID tak dikenal.
- **Audit berkala**: cek apa saja yang sedang terlihat di area.
- Di jaringan penting, **segmentation + control**: port fisik dikunci dengan 802.1X atau port security (kabel) sehingga AP liar tidak bisa masuk jaringan internal.

Untuk rumah, rogue AP biasanya tidak terlalu jadi perhatian, tapi amati kalau ada tetangga yang curang meminjam jaringan.

## Praktik Aman WiFi di Rumah

1. **Ganti password default** router (admin baiknya juga diganti).
2. **Gunakan WPA2/WPA3** dan nonaktifkan WPS (fitur tombol yang rawan).
3. **Hidupkan guest network terpisah** untuk perangkat tamu dan, idealnya, perangkat smart home, supaya tidak satu jaringan dengan komputer pribadi.
4. **Update firmware router** secara berkala.
5. **Jangan share password secara vulgar** di tempat umum; ganti password setelah ada tamu yang tidak dipercaya.
6. **Perhatikan tanda serangan**: koneksi tiba-tiba lambat, perangkat tak dikenal di jaringan (cek lewat halaman admin router).

Guest network terpisah adalah langkah paling bernilai yang sering diabaikan: ia memisahkan perangkat pintar yang kadang lemah dari komputer yang berharga, persis konsep VLAN di artikel sebelumnya.

**Kurikulum selesai di sini.** Untuk mengulang dari awal, mulai lagi dari [Dasar Keamanan Jaringan: CIA Triad dan Model Ancaman](/blog/dasar-keamanan-jaringan-cia-triad/).

## Referensi

- IEEE 802.11-2020 dan 802.11i, standar WiFi dan keamanan nirkabel, standards.ieee.org/ieee/802.11i/.
- Mathy Vanhoef dan Frank Piessens, *Key Reinstallation Attacks: Forcing Nonce Reuse in WPA2* (paper KRACK), krackattacks.com (paper akademik resmi).
- Wi-Fi Alliance, dokumentasi WPA3, wi-fi.org (spesifikasi dan ulasan teknologi).
- NIST SP 800-153, *Guidelines for Securing Wireless LAN Networks*, csrc.nist.gov/pubs/sp/800/153/final.
- RFC 2865, *Remote Authentication Dial In User Service (RADIUS)*, rfc-editor.org/rfc/rfc2865 (dasar autentikasi enterprise 802.1X).