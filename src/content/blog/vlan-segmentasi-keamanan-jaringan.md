---
title: "VLAN dan Segmentasi Jaringan untuk Keamanan"
description: "Kenapa membagi jaringan dengan VLAN adalah fondasi keamanan: cara kerja VLAN, praktek masuk-akun, cakupan broadcast, dan contoh pembagian per segmen."
date: 2026-09-11
category: "Networking"
tags: ["networking", "vlan", "segmentasi", "security", "layer2"]
image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=400&fit=crop"
author: "Alif Afriza"
series: "keamanan-jaringan-dari-nol"
seriesOrder: 7
---

Jika CIA Triad adalah filosofi keamanan, segmentasi jaringan adalah wujud fisiknya. Membagi jaringan yang besar menjadi bagian-bagian kecil adalah salah satu langkah paling efektif dan paling murah untuk membatasi kerusakan saat terjadi serangan.

## Mengapa Satu Jaringan Besar Berbahaya?

Kalau semua perangkat ada di satu jaringan (satu subnet), hasilnya:

1. Semua perangkat bisa saling "melihat".
2. Malware yang masuk ke satu perangkat bisa menyebar ke perangkat lain dengan mudah.
3. Panjang -> serangan ARP spoofing dan man-in-the-middle lebih mudah.
4. Kualitas | *broadcast domain*]] sangat besar, lalu lintas tidak menentu dan kacau.

Prinsip kecil yang besar dampaknya: **sempitkan jangkauan**. Jika penyerang hanya bisa menyentuh perangkat dalam satu segmen kecil, kerusakan berhenti di situ.

## Apa Itu VLAN?

**VLAN (Virtual Local Area Network)** membuat satu switch fisik bisa berperilaku seperti beberapa switch terpisah. Perangkat di VLAN yang berbeda berperilaku seolah-olah berada di jaringan yang berbeda, walaupun terhubung ke switch yang sama.

```
[Switch fisik tunggal]
  VLAN 10 -> karyawan
  VLAN 20 -> server
  VLAN 30 -> CCTV
  VLAN 40 -> tamu (guest)
```

Perangkat di VLAN 10 tidak bisa langsung menghubungi perangkat di VLAN 30 tanpa melewati router (atau lapisan 3). Inilah titik di mana aturan keamanan (firewall) bisa campur tangan.

## Kenapa VLAN = Keamanan?

| Masalah | Solusi dengan VLAN |
|---------|--------------------|
| Malware menyebar ke semua perangkat | Dibatasi dalam satu VLAN |
| Tamu bisa mengintip jaringan internal | Tamu dipisah di VLAN guest, tanpa akses ke jaringan internal |
| Kamera CCTV bisa diakses sembarang | CCTV di VLAN sendiri, aturan hanya mengizinkan NVR dan admin |
| Print server dilihat semua orang | Printer di VLAN khusus, hanya yang perlu bisa mencetak |

Penting diingat: **VLAN bukan firewall**. VLAN mengisolasi traffic, tapi keputusan "siapa boleh lewat antar VLAN" tetap diambil di router/firewall (inter-VLAN routing). Pemisahan tanpa aturan firewall di antara VLAN adalah isolasi kosmetik.

## Contoh Desain Segmentasi Kecil

Untuk kantor atau homelab yang lebih serius:

| VLAN | Penggunaan | Kebijakan |
|------|-----------|-----------|
| 10 | Internal (komputer kerja) | Dapat akses server dan internet |
| 20 | Server | Hanya port yang dibutuhkan |
| 30 | CCTV | Hanya ke NVR dan monitor admin |
| 40 | Guest WiFi | Internet saja, dilarang masuk ke semua VLAN lain |

Aturan firewall antar VLAN yang dimaksud: misal "VLAN 40 (guest) boleh keluar ke internet tapi dilarang masuk ke 10, 20, 30". Ini yang membedakan segmentasi aman dari sekadar pemisahan teknis.

## Praktik yang Sering Dilupakan

1. **Jangan menaruh semua perangkat di VLAN default**. Ubah perangkat tak dikenal bergabung ke VLAN tertentu, karena default VLAN sering paling tidak dijaga.
2. **Semua port yang tidak dipakai dimatikan** atau dipindah ke VLAN mati, supaya penyerang tidak bisa menancapkan kabel lalu masuk jaringan.
3. **Trunk hanya ke perangkat yang perlu**. Port trunk (yang membawa banyak VLAN) meneruskan banyak jaringan; membiarkannya terbuka ke sembarang perangkat adalah celah.
4. **Jangan percaya tag VLAN dari perangkat asing**. VLAN hopping adalah teknik penyerang menyamar ke VLAN lain lewat tag palsu (double tagging). Aktifkan praktik hardening switch.

## Melihat VLAN di Switch

Di switch yang dikelola (contoh sintaks Cisco dan Mikrotik mirip), perintah umum:

```
# Cisco IOS umum
show vlan brief
show interfaces trunk

# Menambah VLAN
vlan 40
 name GUEST
```

Untuk pemula, sebaiknya mulai dari router-switch yang sudah punya GUI (misalnya Mikrotik, Ubiquiti, atau OpenWrt di router), supaya bisa bereksperimen tanpa takut salah perintah CLI.

**Lanjutan kurikulum:** setelah jaringan terbagi, pantau pergerakan di dalamnya dengan [IDS dan IPS untuk deteksi serta pencegahan intrusi](/blog/ids-ips-deteksi-pencegahan-intrusi/).

## Referensi

- IEEE 802.1Q-2022, *Bridges and Bridged Networks* (standar VLAN dan tagging), standards.ieee.org/ieee/802.1Q/.
- NIST SP 800-41 Rev 1, *Guidelines on Firewalls and Firewall Policy*, csrc.nist.gov/pubs/sp/800/41/r1/final (aturan antar segmen).
- James Kurose dan Keith Ross, *Computer Networking: A Top-Down Approach*, Pearson (bab LAN dan segmentasi).
- Cisco, *VLAN and Trunking Configuration Guide*, documentation.cisco.com.
- Steven Jiang, *VLAN Security: Understanding VLAN Hopping*, buku/artikel tentang eksploitasi tag VLAN.