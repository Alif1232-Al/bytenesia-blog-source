---
title: "Di Dalam Protokol SSH: Kriptografi, Handshake, dan Spesifikasi"
description: "Bongkar cara kerja SSH dari dalam: pertukaran kunci, host key, cipher, MAC, perfect forward secrecy, dan bagaimana klien memverifikasi server secara kriptografis."
date: 2026-09-26
category: "Security"
tags: ["ssh", "cryptography", "protocol", "handshake", "rfc4253"]
image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=400&fit=crop"
author: "Alif Afriza"
series: "ssh-dari-nol"
seriesOrder: 10
---

Artikel advance ini menjawab pertanyaan yang jarang dikupas: apa yang sebenarnya terjadi antara `ssh` dan `sshd` dalam dua detik pertama itu? Kita bongkar kriptografi, urutan handshake, dan kenapa SSH bisa dipercaya. Ini klimaks kurikulum.

## Peta Sesi SSH

Satu sesi SSH dimulai dengan **transport layer** (RFC 4253): dua pihak menyepakati protokol, melakukan pertukaran kunci, dan menyetujui kunci simetris sesi. Lalu **authentication** (RFC 4252) membuktikan siapa kamu, dan **connection layer** (RFC 4254) membuka channel untuk shell, perintah, dan forwarding.

## Pertukaran Kunci (Key Exchange)

Tujuan pertukaran kunci: menghasilkan kunci rahasia bersama tanpa mengirim kunci itu. SSH memakai skema **Elliptic Curve Diffie-Hellman** modern (`curve25519-sha256` default). Matematikanya: dua pihak menukar nilai publik yang diturunkan dari hasil kali skalar, dan di ujung proses keduanya memiliki angka rahasia yang sama, sementara pengamat jaringan tidak bisa menurunkannya.

Keuntungan kritisnya: **perfect forward secrecy (PFS)**. Kunci sesi bersifat sementara; jika nanti kunci jangka panjang perusahaan bocor, sesi-sesi yang sudah direkam tidak bisa didekripsi karena tidak memakai kunci itu.

## Host Key: Menerima "Kenalan"

Setelah kunci sesi terbentuk, server membuktikan identitasnya dengan **host key** (kunci jangka panjang, biasanya Ed25519). Klien menerima host key untuk pertama kali (yang kamu "accept" waktu login pertama), lalu menyimpannya di `~/.ssh/known_hosts`.

Kriptografinya: server menandatangani nilai transaksi pertukaran kunci dengan host key. Klien yang sudah kenal fingerprint-nya bisa membuktikan lawan bicaranya benar server itu, bukan penyerang di tengah. Inilah jaring pengaman utama melawan man-in-the-middle.

## Cipher dan MAC untuk Data Berjalan

Setelah sesi terbentuk, setiap paket dienkripsi dengan cipher simetris (misal `chacha20-poly1305@openssh.com` atau `aes256-gcm@openssh.com`) yang sekaligus memberi **AEAD**: enkripsi + autentikasi terpadu. Setiap pesan yang diubah atau dipalsukan gagal diverifikasi MAC-nya.

## Algoritma yang Diizinkan

Negosiasi algoritma adalah pertukaran daftar: klien dan server menyebut algoritma yang didukung, lalu memilih yang sama-sama disepakati (dari yang paling kuat). Karena itu konfigurasi `sshd_config` bisa mempersempit daftar untuk menolak cipher lemah. Lihat algoritma yang disepakati sesi kamu:

```
ssh -vv pengguna@server 2>&1 | grep -i "KEX\|algorithms"
```

## Struktur Pesan dan Rekey

Selama sesi, ssh/sshd berkomunikasi dengan bingkai `packet_length (4) | padding_length (1) | payload | random padding | MAC`. Padding menjaga panjang paket tetap acak, sehingga analis trafik kesulitan menebak isi dari ukuran.

Setiap volume data (misal 1 GB) atau waktu tertentu, sesi melakukan **rekey**: pertukaran kunci baru, supaya material rahasia terus segar. Ini memperkuat PFS.

## Kenapa Peringatan Host Key Penting

Ingat peringatan "REMOTE HOST IDENTIFICATION HAS CHANGED"? Skenario yang diinginkan: server itu diganti kunci-nya (instal ulang) dengan sengaja. Yang sebenarnya ditakutkan: penyerang tepat meniru fingerprint. Jangan pernah menyetel `StrictHostKeyChecking no` sebagai kebiasaan; hapus entry berbahaya dengan `ssh-keygen -R hostname` hanya saat secara yakin server memang diganti.

## Batasan SSH

SSH melindungi data dalam perjalanan, tetapi tidak melindungi apa yang terjadi di server tujuan: setelah benar-benar sampai, `sshd` mengeksekusi perintah dengan hak kamu. Kunci yang bocor dari server (misal agent forward yang longgar) masih bisa disalahgunakan. Protokol yang sempurna tidak menggantikan hygiene kunci dan server.

## Menutup

Kini kamu mengerti apa yang terjadi di balik layar: pertukaran kunci Diffie-Hellman yang menghasilkan rahasia bersama, host key sebagai pengenalan identitas, cipher + MAC untuk data berjalan, dan rekey untuk kesegaran kunci. Ini menjadikan SSH salah satu protokol teruji di dunia, dan kamu tidak lagi menggunakannya secara buta.

**Kurikulum SSH selesai.** Untuk mengulang dari awal, mulai dari [Pengantar SSH dan cara kerja protokol](/blog/pengantar-ssh-protokol-secure-shell/).

## Referensi

- RFC 4253, *The Secure Shell (SSH) Transport Layer Protocol*, rfc-editor.org/rfc/rfc4253 (detail key exchange dan struktur paket).
- RFC 4251, *The Secure Shell (SSH) Protocol Architecture*.
- RFC 4252, *The Secure Shell (SSH) Authentication Protocol*.
- Charla Sandoval, *A Deep Dive into SSH Diffie-Hellman*, Medium (artikel teknis ilustratif key exchange).
- Daniel J. Barrett dan Richard E. Silverman, *SSH, The Secure Shell: The Definitive Guide*, O'Reilly Media (analisis mendalam protokol).