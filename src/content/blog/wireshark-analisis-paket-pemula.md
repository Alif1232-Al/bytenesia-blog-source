---
title: "Analisis Trafik Jaringan dengan Wireshark untuk Pemula"
description: "Belajar membaca lalu lintas jaringan lewat Wireshark: capture packet, memahami tiga-way handshake, protokol mencurigakan, dan pemicu alert."
date: 2026-08-21
category: "Networking"
tags: ["wireshark", "packet-analysis", "networking", "forensics", "tutorial"]
image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop"
author: "Alif Afriza"
series: "keamanan-jaringan-dari-nol"
seriesOrder: 3
---

Wireshark adalah alat analisis paket jaringan yang paling populer. Ia menangkap lalu lintas yang lewat di sebuah antarmuka dan menampilkan setiap paket datanya. Kemampuan membaca trafik adalah keterampilan inti bagi siapa pun yang bekerja dengan keamanan jaringan, karena semua serangan pada akhirnya terlihat sebagai paket.

## Cara Kerja Packet Sniffing

Antarmuka jaringan (network card) normalnya hanya memproses paket yang ditujukan kepadanya. Dalam mode **promiscuous**, kartu menangkap semua paket yang lewat di jaringan tersebut, termasuk yang bukan untuk dirinya. Wireshark menggunakan mekanisme ini untuk menampilkan seluruh lalu lintas.

Penting: di jaringan yang memakai switch biasa (bukan hub), perangkat hanya mendapat paket untuk dirinya sendiri. Untuk melihat trafik mesin lain di jaringan yang sama, umumnya dipakai teknik ARP spoofing (dibahas di artikel terpisah). Di jaringan WiFi, walaupun semua paket "di udara", enkripsi WPA2 membuat isinya tidak bisa dibaca tanpa kunci.

## Menangkap Paket di Windows

```powershell
# PowerShell sebagai Administrator:
# 1. Jalankan Wireshark
# 2. Pilih antarmuka (WiFi atau Ethernet)
# 3. Klik ikon ikan hiu biru untuk mulai capture
# 4. Stop dan simpan hasil di File > Save As (*.pcapng)
```

Untuk percobaan yang bersih, jalankan browsing ke satu situs saja, atau ping satu alamat, lalu hentikan capture. Semakin sedikit kegiatan, semakin mudah dibaca.

## Plot Dasar: Filter yang Harus Dikuasai

| Fungsi | Filter |
|--------|--------|
| Semua paket dari/ke IP tertentu | `ip.addr == 192.168.1.5` |
| HTTP saja | `http` |
| DNS saja | `dns` |
| SSH saja | `tcp.port == 22` |
| Paket aneh dengan ukuran kecil (probe) | `tcp.len < 100` |
| ARP (kunci untuk spoofing) | `arp` |

Aktifkan **coloring rules** bawaan Wireshark, karena warna membantu membedakan protokol dengan cepat.

## Membaca Three-Way Handshake

Cara terbaik melatih mata: filter `tcp.port == 443` lalu cari paket pertama ke situs yang dibuka. Kamu akan melihat tiga paket berurutan:

1. `SYN` (client → server): "saya ingin membuka koneksi"
2. `SYN-ACK` (server → client): "oke, terima"
3. `ACK` (client → server): "siap, terhubung"

Jika kamu hanya melihat `SYN` diulang-ulang tanpa `SYN-ACK`, kemungkinan besar terjadi scanning port dari luar.

## Menemukan Aktivitas Mencurigakan

Beberapa pola yang perlu diwaspadai saat belajar:

- **SYN flood**: ratusan paket SYN ke satu port tapi tidak ada balasan.
- **UDP tepat ke banyak port**: pola khas probe / uji celah.
- **ARP storm**: banyak paket ARP yang sama berulang dalam waktu singkat, indikasi ingin "menyamar" sebagai perangkat lain.
- **Alamat MAC aneh**: sumber MAC tidak cocok dengan vendor perangkat yang dikenal.
- **HTTP**.

Ingat: melihat pola mencurigakan bukan bukti serangan. Itu hanya pemicu untuk penyelidikan lebih lanjut. Jangan langsung vonis.

## Cara Menyimpan dan Berbagi Hasil

- Format `.pcapng` menyimpan data mentah, lengkap dengan isi paket. Jangan pernah membagikan file ini secara publik tanpa membersihkan data sensitif.
- Gunakan **Statistics > Protocol Hierarchy** untuk melihat ringkasan: protokol apa yang paling banyak lewat.
- Gunakan **Follow TCP Stream** untuk melihat isi percakapan yang bisa dibaca (useful untuk HTTP yang tidak terenkripsi).

**Lanjutan kurikulum:** analisis trafik menjadi tajam saat kamu memahami serangan jaringan paling klasik, yaitu [ARP Spoofing dan Man-in-the-Middle](/blog/arp-spoofing-man-in-the-middle/).

## Referensi

- Dokumentasi resmi Wireshark: wireshark.org/docs (buku putih *Wireshark User's Guide*, filter, dan display filters).
- Chris Sanders, *Practical Packet Analysis*, No Starch Press (buku terbaik untuk pemula membaca paket).
- RFC 793, *Transmission Control Protocol*, rfc-editor.org/rfc/rfc793 (pola SYN/SYN-ACK/ACK).
- Pevná Regula, *Wireshark 101: Essential Skills for Network Analysis*, Wireshark University (kursus resmi pemula).