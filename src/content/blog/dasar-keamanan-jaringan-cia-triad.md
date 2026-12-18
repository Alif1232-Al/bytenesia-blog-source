---
title: "Dasar Keamanan Jaringan: CIA Triad dan Model Ancaman"
description: "Memahami fondasi keamanan jaringan dari nol: CIA Triad (kerahasiaan, integritas, ketersediaan), istilah penting, dan cara berpikir model ancaman."
date: 2026-08-13
category: "Security"
tags: ["security", "networking", "cia-triad", "security-basics", "threat-model"]
image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=400&fit=crop"
author: "Alif Afriza"
series: "keamanan-jaringan-dari-nol"
seriesOrder: 1
---

Keamanan jaringan sering dianggap rumit, padahal fondasinya hanya satu konsep yang bisa dihafalkan dalam lima menit: **CIA Triad**. Artikel ini adalah titik mulai dari kurikulum keamanan jaringan dari nol sampai tingkat lanjut.

## Mengapa Keamanan Jaringan Penting?

Setiap kali perangkat terhubung ke jaringan, perangkat itu bertukar data dengan perangkat lain. Data itu bisa berisi apa saja: password, dokumen, uang, bahkan kontrol atas perangkat keras seperti kamera dan lampu. Siapa pun yang menguasai jaringan berpotensi membaca, mengubah, atau memutus data tersebut.

Keamanan jaringan adalah disiplin untuk mencegah tiga hal itu terjadi, dan sekaligus menjaga layanan tetap berjalan.

## CIA Triad

CIA adalah singkatan dari tiga tujuan keamanan utama.

### Confidentiality (Kerahasiaan)

Data hanya boleh dibaca oleh pihak yang berhak. Cara mewujudkannya: enkripsi, kontrol akses, dan aturan firewall.

Contoh: password WiFi jangan sampai bisa dibaca orang lain. Enkripsi HTTPS memastikan isi halaman tidak bisa dibaca oleh penyadap di tengah jaringan.

### Integrity (Integritas)

Data harus utuh, tidak diubah oleh pihak yang tidak berhak. Cara mewujudkannya: checksum, tanda tangan digital, dan pencatatan log.

Contoh: file instalasi yang diunduh seharusnya tidak bisa diganti dengan versi berbahaya tanpa ketahuan. Tools seperti `sha256sum` memastikan file yang kamu unduh sama dengan yang asli.

### Availability (Ketersediaan)

Layanan harus tetap bisa diakses oleh yang berhak. Cara mewujudkannya: redundansi, backup, dan perlindungan dari serangan yang memutus layanan.

Contoh: website e-commerce tidak boleh lumpuh hanya karena satu server diserang. Backup rutin memastikan data bisa dipulihkan walau media penyimpanan rusak.

Ketiga pilar ini sering saling berbenturan. Kunci yang terlalu ketat mengurangi ketersediaan, akses yang terlalu longgar merusak kerahasiaan. Tugas desainer jaringan adalah mencari keseimbangan yang tepat.

## Istilah Penting yang Sering Dipakai

| Istilah | Arti |
|---------|------|
| **Threat** | Hal yang berpotensi merugikan, misalnya malware atau peretas |
| **Vulnerability** | Celah yang bisa dimanfaatkan, misalnya port terbuka tanpa kunci |
| **Exploit** | Kode atau cara untuk memanfaatkan celah |
| **Attack surface** | Semua titik yang bisa diserang pada sebuah sistem |
| **Risk** | Kombinasi ancaman, celah, dan dampak jika terjadi |
| **Mitigation** | Langkah untuk mengurangi risiko |

## Model Ancaman (Threat Model)

Model ancaman adalah cara berpikir: siapa yang ingin menyerang sistemmu, lewat mana, dan dengan tujuan apa. Jawaban berbeda-beda tergantung konteks:

- **Jaringan rumah**: ancaman utama adalah tamu jaringan yang tidak diinginkan dan malware.
- **Kantor kecil**: tambah risiko karyawan yang salah konfigurasi dan akses dari internet.
- **Perusahaan besar**: tambah aktor canggih yang menargetkan data, dan serangan terorganisir.

Pertanyaan inti yang selalu ditanyakan saat membuat model ancaman:

1. Aset apa yang paling bernilai?
2. Siapa yang mungkin menyerang?
3. Jalur apa yang mereka tempuh?
4. Apa dampak terburuk jika berhasil?
5. Langkah apa yang paling murah untuk mengurangi risiko?

Model ancaman tidak harus rumit. Untuk server homelab, menulis tiga baris di kertas sudah jauh lebih baik daripada tidak berpikir sama sekali.

## Lapisan Keamanan Berlapis (Defense in Depth)

Satu lapisan keamanan selalu cukup untuk dikalahkan. Karena itu keamanan jaringan modern memakai pendekatan berlapis:

1. **Fisik**: kunci ruang server, rack terkunci.
2. **Perangkat keras**: firmware terbaru, port switch yang diamankan.
3. **Jaringan**: firewall, segmentasi, enkripsi traffic.
4. **Aplikasi**: update rutin, autentikasi kuat.
5. **Manusia**: kesadaran, kebijakan, pelatihan.

Jika satu lapis gagal, lapis berikutnya masih melindungi. Ini konsep yang akan dipakai terus di seluruh kurikulum ini.

## Latihan 5 Menit untuk Pemula

1. Hidupkan `nmap` terhadap perangkat di jaringan lokal untuk melihat port yang terbuka.
2. Catat tiga port yang tampak dan cari tahu untuk apa port tersebut (80, 443, 22 adalah contoh umum).
3. Tanyakan pada diri sendiri: apakah semua port ini benar-benar harus terbuka?

```bash
# Scan local network dengan nmap (ganti subnet sesuai jaringanmu)
nmap -sn 192.168.1.0/24
nmap -sS 192.168.1.5
```

Jangan kecewa kalau hasilnya membingungkan. Latihan ini hanya untuk membiasakan diri dengan istilah, bukan untuk menguasai nmap dalam sehari.

**Lanjutan kurikulum:** artikel berikutnya membahas [TCP/IP untuk Keamanan: Port, Protokol, dan Enkapsulasi](/blog/tcp-ip-dasar-keamanan-port-protokol/), dasar protokol yang menjadi acuan semua serangan jaringan.

## Referensi

- RFC 4949, *Internet Security Glossary*, rfc-editor.org/rfc/rfc4949 (definisi istilah keamanan yang dibakukan).
- NIST SP 800-12 Rev 1, *An Introduction to Information Security*, csrc.nist.gov/pubs/sp/800/12/r1/final.
- William Stallings, *Network Security Essentials: Applications and Standards*, Pearson (bab awal membahas CIA Triad dan model keamanan).
- NIST, *Computer Security Resource Center*, csrc.nist.gov (pustaka standar keamanan yang bisa diakses gratis).