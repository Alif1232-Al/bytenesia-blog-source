---
title: "Mengelola SSH dengan ~/.ssh/config dan ssh-agent"
description: "Hentikan mengetik alamat panjang: buat alias Host, kunci per-host, koneksi multiplexing, dan passphrase sekali-unlock dengan ssh-agent. Produktivitas SSH maksimal."
date: 2026-09-12
category: "Sysadmin"
tags: ["ssh", "ssh-config", "ssh-agent", "multiplexing", "productivity"]
image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=800&h=400&fit=crop"
author: "Alif Afriza"
series: "ssh-dari-nol"
seriesOrder: 7
---

Setelah server aman dan file bisa dipindah, administrasi sehari-hari masih terasa lambat jika setiap koneksi harus mengetik alamat, port, dan kunci. `~/.ssh/config` dan ssh-agent menyelesaikan itu semua. Artikel ini membuat alur SSH kamu terasa profesional.

## File ~/.ssh/config

File ini mendefinisikan konfigurasi per target, sehingga perintah login menjadi pendek:

```
Host produksi
    HostName 203.0.113.10
    User admin
    Port 2222
    IdentityFile ~/.ssh/id_ed25519
```

Setelah itu cukup:

```
ssh produksi
```

Alasan: file tersebut aktif untuk semua perintah yang memakai SSH (ssh, scp, sftp, rsync -e ssh).

## Menggabungkan Konfigurasi per Host

Kamu bisa memiliki beberapa blok `Host`, dan aturan digabung dari semua yang cocok:

```
Host home
    HostName 192.168.1.50
    User alif

Host lab
    HostName lab.local
    User siswa
    Port 2222
```

- `User` bisa diisi default global di file `Host *`.
- Baris `Host` boleh berisi pola (`Host *.lab.home`, `Host 192.168.1.*`).
- Urutan penting: baris pertama yang menang untuk `IdentityFile`, sehingga taruh baris spesifik sebelum wildcard.

## Properti yang Paling Berguna

Selain `HostName`, `User`, `Port`, `IdentityFile`, ada yang sering dipakai:

- `ServerAliveInterval 60`: kirim sinyal hidup ke server tiap 60 detik, supaya koneksi tidak putus karena idle.
- `ControlMaster auto` + `ControlPersist 300`: multiplexing (satu koneksi untuk banyak sesi).
- `ProxyJump bastion`: lewati gateway (dibahas di artikel jump host).
- `LocalForward`, `RemoteForward`, `DynamicForward`: definisikan tunnel langsung di file.

## Multiplexing: Satu Koneksi, Banyak Sesion

Tanpa multiplexing, setiap `ssh` baru membuat koneksi baru (handshake ulang). Fitur ini diaktifkan lewat `ControlMaster`:

```
Host *
    ControlMaster auto
    ControlPath ~/.ssh/controlmasters/%r@%h:%p
    ControlPersist 300
```

Sesi kedua sampai ke server lewat koneksi pertama, yang jauh lebih cepat. `ControlPersist 300` membuat master tetap hidup 5 menit setelah sesi terakhir ditutup, supaya koneksi berikutnya langsung nyambung. Buat folder `controlmasters` dengan izin `700`.

## ssh-agent: Unlock Kunci Sekali

Kunci dengan passphrase tidak nyaman kalau diminta tiap login. ssh-agent menyimpan kunci ter-unlock di memori:

```
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
```

Sekarang semua login menggunakan kunci tanpa interaksi. Di desktop Linux/macOS, agent sering sudah berjalan secara otomatis (misal melalui keyring Gnome) dan `ssh-add` langsung bekerja.

## Agent Forwarding: Hati-hati

`ssh-add -L` lalu `ssh -A` meneruskan kepercayaan agent ke host jarak jauh. Ini memungkinkan lompatan antar server tanpa meletakkan kunci di server perantara. Tapi jika server perantara disusupi, penyerang bisa memakai agent forward kamu selama sesi aktif. Jangan aktifkan tanpa kebutuhan nyata.

## Debug Konfigurasi

Kadang biang kerok adalah config yang salah. Jalankan:

```
ssh -vvv target
```

output `-v` memperlihatkan file config yang dibaca, kunci yang dicoba, dan tahap kegagalan. Untuk melihat config hasil penggabungan:

```
ssh -G target
```

## Menutup

`~/.ssh/config` mengubah hidup admin: alias pendek, tunnel tersimpan di satu tempat, koneksi cepat lewat multiplexing, dan passphrase hanya sekali lewat agent. Inilah fondasi otomasi yang akan dibahas selanjutnya.

**Lanjutan kurikulum:** sekarang waktunya [mengotomasi pekerjaan server dengan skrip SSH dan CI/CD](/blog/automasi-deploy-ssh-script-cicd/).

## Referensi

- Man page `ssh_config(5)`, OpenSSH (semua opsi file config).
- Man page `ssh-agent(1)` dan `ssh-add(1)`, OpenSSH.
- Dan Walsh, *Using ssh-agent* (panduan Fedora/Red Hat tentang agent dan forwarding).
- SSH, The Secure Shell: The Definitive Guide, O'Reilly Media (bab konfigurasi klien).