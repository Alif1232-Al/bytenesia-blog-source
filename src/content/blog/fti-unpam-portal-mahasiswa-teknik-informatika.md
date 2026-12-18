---
title: "ftiunpam.com: Portal yang Diandalkan Mahasiswa Teknik Informatika UNPAM"
description: "Portal informasi kampus yang dikelola mahasiswa, dari direktori ketua kelas sampai pengajuan judul skripsi. Ini sisi teknis dan keunggulannya, lengkap dengan catatan jujurnya."
date: 2026-09-23
category: "Kuliah"
tags: ["unpam", "teknik-informatika", "portal", "sso", "skripsi", "mahasiswa"]
image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&h=400&fit=crop"
author: "Alif Afriza"
---

## Jujur Dulu Soal Portal Ini

**ftiunpam.com bukan situs resmi Universitas Pamulang.** Portal ini dibangun sejak 2018 oleh Octaviana Anugrah, dan menurut catatan yang tertinggal di halaman lamanya, awalnya berjalan di subdomain pribadi `ftiunpam.octavianaanugrah.com` sebelum resmi berpindah ke `ftiunpam.com` pada awal tahun 2022.

Aku tulis ini lebih dulu supaya kita tidak bingung posisinya. Walaupun bukan produk resmi kampus, portal ini jadi salah satu gerbang informasi yang paling sering dipakai mahasiswa Teknik Informatika UNPAM. Bahkan untuk sebagian alur akademik seperti pengajuan judul skripsi, setahu kami beginilah praktik umum di kampus: pengajuan lewat fitur di portal ini lebih dulu, baru lanjut ke sistem akademik.

Artikel ini bukan promosi. Aku cuma mengamati apa yang bisa dilihat dari luar, mematikan satu sisi teknis di belakangnya, dan memberi catatan jujur di bagian yang kurang.

## Apa yang Bisa Dilakukan di FTI UNPAM

### Direktori Ketua Kelas

Fitur utama yang pertama kali kulihat adalah direktori ketua kelas. Kamu bisa mencari siapa ketua kelasmu per program studi, lengkap dengan identitas dan tombol untuk menghubungi. Untuk mahasiswa baru, fitur ini menghapus perjalanan panjang menanyakan kontak lewat grup kelas.

### Kalender Akademik

Bagian ini isinya padat. Kalender semester yang ditampilkan lengkap dari 2019/2020 sampai 2026/2027, dengan rincian kegiatan per pekan: jadwal pembelajaran daring per pertemuan, kelompok mata kuliah untuk kelas Reguler C, awal perkuliahan tiap kelas, sampai masa upload proposal pengabdian masyarakat untuk dosen. Yang menarik, semua data ini diambil dari dokumen resmi kampus dan disajikan kembali dalam satu tabel yang mudah diurutkan.

### Informasi Pembelajaran Daring MENTARI

Halaman elearning berisi informasi MENTARI, singkatan dari Manajemen Terpadu Pembelajaran Daring. Di sana ada periode daring untuk kelas Reguler A, B, dan C, penghitung mundur sampai jadwal tutup, plus tautan ke surat edaran dan keputusan rektor: kode etik mahasiswa, penggunaan learning management system, sampai SOP pembelajaran daring.

### Pengajuan Judul Skripsi dan Proposal

Ini yang membuat portalnya menarik. Ada menu pengajuan judul yang nyambung ke alur skripsi, dan dari sisi teknisnya terlihat jelas:

1. Menu pengajuan langsung ditutup di belakang sesi login. Kalau kamu belum masuk, permintaan kamu langsung dikembalikan ke halaman depan tanpa menyentuh form.
2. Sesinya memakai cookie `PHPSESSID`, artinya otorisasi diperiksa di sisi server, bukan sekadar hiasan di halaman.

Bagi mahasiswa yang sedang menuju semester akhir, ini alur yang praktis: satu portal untuk mengajukan judul, bukan mengandalkan pesan manual ke dosen.

### Bonus Lain

Ada pula halaman giveaway dengan pengumuman pemenang, bot Telegram resmi `ftiunpambot`, dan beranda yang menyebut volumenya sendiri: media pencarian kontak secara online untuk sivitas akademika.

## Login Satu Akun, Nyambung ke Ekosistem Kampus

Bagian menarik kedua adalah cara masuknya. Login portal ini memakai **SATU UNPAM**, SSO Integrated System milik universitas yang berjalan di `satu.unpam.ac.id`. Konsepnya sederhana: satu akun, salah satunya email `my.unpam.ac.id` untuk mahasiswa, dipakai untuk masuk ke banyak layanan digital UNPAM sekaligus.

Dari sisi teknis, kampus bahkan menyediakan komponen tombol masuk yang tinggal disisipkan di situs lain. Artinya portal pihak ketiga seperti FTI ini tidak perlu membangun sistem login sendiri, cukup mengarahkan pengguna ke alur SSO yang sama dengan layanan akademik resmi. Tidak ada akun ganda, tidak ada kata sandi yang tersebar ke banyak tempat.

## Sisi Teknis di Lapisan Belakang

Yang bisa kuperiksa langsung dari luar termasuk:

- **Server**: LiteSpeed dengan dukungan HTTP/3.
- **Backend**: PHP 7.4.33 dengan session server side, keamanan berbasis cookie.
- **Hosting**: shared hosting (Rumahweb), bukan server khusus kampus.
- **Fitur keamanan**: Monarx Protect dan ionCube Loader terpasang.

Praktis dan cukup untuk beban seperti ini. Membangun portal komunitas tidak butuh mesin mahal, yang penting keterawatannya.

## Catatan Jujur Sebelum Kamu Terbawa Semangat

Sebagai blog yang tidak suka ngejilat, ada dua hal yang pantas jadi pertimbangan:

**Pertama, halaman `phpinfo` kebuka.** Halaman `/info` menampilkan konfigurasi PHP utuh sampai detail versi dan modul. Ini kebocoran informasi yang seharusnya tidak dibuka di produksi. Entah disengaja atau lupa, bagian ini patut ditutup.

**Kedua, versi PHP yang dipakai sudah menua.** PHP 7.4 tidak lagi menerima dukungan keamanan resmi dari vendor. Untuk portal sesibuk ini risiko langsungnya kecil, tapi ini hal yang layak dicatat kalau kamu bicara soal kelangsungan operasional.

**Ketiga, ketergantungan ke satu pengelola.** Karena ini proyek perorangan yang dirawat mahasiswa, hidup matinya fitur bergantung pada mantainernya. Kalau suatu saat pengelola berhenti, data pengajuan yang lewat portal bisa jadi tidak ada yang meneruskan.

## Kesimpulan

ftiunpam.com adalah contoh nyata bahwa ekosistem digital kampus tidak selalu tumbuh dari birokrasi. Inisiatif satu orang bisa menjadi gerbang yang dipakai ratusan mahasiswa: mengecek kalender, mencari ketua kelas, sampai mengajukan judul skripsi, dengan satu akun SSO yang sama dengan layanan resmi.

Kalau kamu mahasiswa Teknik Informatika UNPAM dan belum pernah membukanya, ini layak jadi salah satu bookmark pertama. Dan kalau kamu belajar membangun sistem sendiri, portal ini bagus dijadikan studi kasus kecil: fitur yang dipakai orang nyata lebih berharga daripada fitur yang rapi tapi sepi.

Baca juga artikel tentang program CCNA di UNPAM kalau kamu masih memetakan jalur belajar jaringan dari kampus.