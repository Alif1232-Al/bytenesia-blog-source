---
title: "Autentikasi Kunci Publik SSH dengan ssh-keygen"
description: "Ganti password dengan kunci publik SSH: cara membuat pasangan kunci ed25519, memasangnya ke server, passphrase, dan perangkap keamanan yang sering terabaikan."
date: 2026-08-22
category: "Security"
tags: ["ssh", "ssh-keygen", "authentication", "ed25519", "security"]
image: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=800&h=400&fit=crop"
author: "Alif Afriza"
series: "ssh-dari-nol"
seriesOrder: 3
---

Password bisa ditebak, direkam, atau dicuri. Autentikasi kunci publik membuat login SSH tidak bergantung pada sesuatu yang bisa diingat manusia, melainkan pada pasangan kunci kriptografi yang sangat sulit dipalsukan. Ini adalah langkah inti dari kurikulum SSH.

## Cara Kerja Kunci Publik

SSH menggunakan kriptografi asimetris: setiap pengguna punya **kunci privat** (rahasia, jangan pernah dibagikan) dan **kunci publik** (boleh disebar ke server mana pun).

Cara kerjanya: server mengirim teka-teki kriptografi yang hanya bisa dijawab dengan kunci privat. Klien menjawab, server memverifikasi dengan kunci publik yang tersimpan. Tidak ada kata sandi yang melewati jaringan, sehingga tidak ada yang bisa dicuri oleh pencuri password.

## Membuat Pasangan Kunci

Buat kunci dengan `ssh-keygen`. Algoritma modern yang direkomendasikan adalah **Ed25519**, karena aman dan kuncinya pendek:

```
ssh-keygen -t ed25519 -C "komentar@email-kamu"
```

Perintah akan bertanya lokasi penyimpanan. Biarkan default `~/.ssh/id_ed25519`, lalu tentukan passphrase.

### Passphrase dan ssh-agent

Passphrase melindungi kunci privat yang tersimpan di disk: tanpa passphrase, siapa pun yang mencuri file kunci bisa login sebagai kamu. Tapi mengetik passphrase setiap login menjengkelkan. Solusinya **ssh-agent**: kunci di-unlock sekali per sesi, lalu agent mengingatnya:

```
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
```

Setelah `ssh-add`, tidak perlu mengetik passphrase lagi sampai agent dimatikan.

## Memasang Kunci ke Server

Ada dua cara memasang kunci publik ke akun pengguna di server.

### Cara mudah dengan ssh-copy-id

```
ssh-copy-id -i ~/.ssh/id_ed25519.pub pengguna@alamat-server
```

Perintah ini menyalin kunci publik ke `~/.ssh/authorized_keys` di server dan membetulkan izin file secara otomatis.

### Cara manual

Jika `ssh-copy-id` tidak tersedia:

1. Baca kunci publik: `cat ~/.ssh/id_ed25519.pub`.
2. Login ke server, tempel isinya ke `~/.ssh/authorized_keys`.
3. Pastikan izin benar: folder `~/.ssh` harus `700`, file `authorized_keys` harus `600`.

Izin yang salah sering menjadi penyebab "tongkat, kunci tak terbaca". SSH menolak file yang mode-nya terlalu longgar demi alasan keamanan.

## Login dengan Kunci

Setelah kunci terpasang, login tanpa mengetik password:

```
ssh pengguna@alamat-server
```

Jika kamu tidak mengetik passphrase saat membuat kunci (tidak disarankan untuk produksi), login langsung terjadi.

## Perangkap Keamanan yang Sering Terabaikan

1. **Kunci tanpa passphrase di laptop kerja**: satu pencurian laptop sama dengan hilangnya akses ke semua server. Gunakan passphrase + agent.
2. **Menyalin kunci privat**: kunci privat tidak boleh dikirim lewat chat, email, atau pastebin.
3. **Satu kunci untuk semua server**: jika satu server disusupi, kunci kamu yang tersimpan di sana berisiko. Untuk lingkungan sensitif, pertimbangkan kunci berbeda per server atau per peran.
4. **Tidak membatasi kunci**: gunakan opsi di `authorized_keys` (misal `from="ip-klien"`, `command=`) untuk membatasi kapan kunci boleh dipakai.
5. **Izin file longgar**: pastikan `chmod 600 authorized_keys` dan `chmod 700 ~/.ssh`, kalau tidak SSH menolak.

## Memeriksa Kunci yang Terpasang

Di server, kunci publik dari berbagai perangkat pengguna akan tampak sama panjang. Kuncinya adalah manajemen: kelola kunci lewat config management (misal Ansible), dan rutin audit isi `authorized_keys` setiap akun:

```
find /home -name authorized_keys -exec cat {} \;
```

Setiap akun yang bisa SSH = satu permukaan serangan, jadi jaga daftarnya sempit.

## Menutup

Kunci publik adalah pengganti password yang jauh lebih kuat. Setelah terpasang, langkah berikutnya mengunci server dengan mematikan password dan merampingkan konfigurasi.

**Lanjutan kurikulum:** lanjut ke [mengamankan konfigurasi sshd dan hardening](/blog/hardening-sshd-config-amankan-server/).

## Referensi

- RFC 4252, *The Secure Shell (SSH) Authentication Protocol*, rfc-editor.org/rfc/rfc4252 (protokol autentikasi kunci).
- Man page `ssh-keygen(1)`, OpenSSH.
- Man page `sshd(8)` dan bagian `AUTHORIZED_KEYS FILE FORMAT`.
- Daniel J. Barrett dan Richard E. Silverman, *SSH, The Secure Shell: The Definitive Guide*, O'Reilly Media.
- OpenSSH Security, openssh.com/security.html (praktik dan riwayat perbaikan keamanan).