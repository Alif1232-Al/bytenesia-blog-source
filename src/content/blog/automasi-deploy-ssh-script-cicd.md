---
title: "Otomasi Server dengan SSH: Skrip, Cron, dan CI/CD"
description: "Ubah pekerjaan manual menjadi otomatis: skrip bash yang deploy, cron yang menjaga server, pipeline CI/CD yang memperbarui aplikasi lewat SSH dengan aman."
date: 2026-09-16
category: "Automation"
tags: ["ssh", "automation", "cicd", "cron", "devops"]
image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&h=400&fit=crop"
author: "Alif Afriza"
series: "ssh-dari-nol"
seriesOrder: 8
---

Artikel-artikel sebelumnya membangun fondasi SSH yang aman. Sekarang kita memakainya untuk bekerja sendiri: skrip yang menjalankan perintah remote, cron yang memelihara server, dan pipeline CI/CD yang mendeploy aplikasi. Semua tanpa interaksi manusia.

## Menjalankan Perintah Remote dari Skrip

Perintah SSH bisa dipakai langsung dalam skrip:

```
ssh server "uptime && df -h /"
```

Output kembali ke lokal dan bisa diolah. Untuk hasil yang lebih rapi, jalankan banyak perintah dalam satu koneksi:

```
ssh server 'export BACKUP_DIR=/var/backups; mkdir -p $BACKUP_DIR; tar -czf $BACKUP_DIR/app.tgz /srv/app'
```

Prinsip penting: pakai kunci publik **tanpa passphrase** untuk kunci yang hanya ada di mesin otomasi, atau jalankan agent di depan. Jangan pernah memasukkan password ke dalam skrip.

## Perlindungan untuk Skrip Otomasi

Kunci yang dipakai otomasi adalah jari ke semua pilihan otomasi. Lindungi dengan:

- Simpan kunci privat di tempat aman (`~/.ssh/`, izin `600`).
- Batasi fungsinya di server dengan `authorized_keys` (misal `command=`, `from=`, `restrict`).
- Jangan commit kunci ke git; pakai secret manager di CI.

Contoh pembatasan untuk kunci yang hanya boleh menjalankan satu deployment:

```
command="/srv/deploy.sh",no-port-forwarding,no-agent-forwarding ssh-ed25519 AAAA... pemilik@otomasi
```

## Cron untuk Pekerjaan Rutin

Cron menjalankan perintah terjadwal. Skrip yang memuat SSH remote cocok di sini:

```
0 3 * * * /usr/local/bin/backup-remote.sh
```

Isi skrip misalnya mengambil backup dari server jarak jauh ke lokal:

```
#!/bin/bash
rsync -avz -e ssh admin@server:/srv/data/ /backups/server-data/
```

Cara memeriksa apakah cron jalan: `crontab -l`, dan log di `journalctl -u cron` (Debian) atau `/var/log/cron` (RHEL).

## CI/CD: Deploy dari Pipeline

Pipeline CI/CD otomatis menjalankan build, tes, lalu mendeploy. SSH adalah jembatan antara pipeline dan server. Contoh GitHub Actions yang mendeploy lewat rsync:

```yaml
- name: Deploy via SSH
  run: rsync -avz --delete dist/ deploy@server:/var/www/app/
  env:
    SSH_PRIVATE_KEY: ${{ secrets.SSH_PRIVATE_KEY }}
```

Rahasia disimpan sebagai *secrets*, bukan hardcoded. Kunci di pipeline dibatasi hanya untuk deployment (`command=` di `authorized_keys`), supaya kalau pipeline bocor, kerusakannya terbatas.

## Milestone Anti-Interaksi: Health Check

Sistem otomasi yang baik punya health check: skrip rutin memeriksa server dan memberi tahu kalau ada yang aneh:

```
ssh server "systemctl is-active --quiet nginx || echo NGINX_DOWN"
```

Contoh sederhana untuk *monitoring* dalam satu dump. Ini bisa dihubungkan ke pager (misal ntfy, email) supaya kamu tahu lebih awal.

## Kenali Batas Otomasi SSH

SSH adalah unit kerja satu mesin. Untuk banyak server sekaligus (ratusan) dan manajemen *state* yang deterministik, perlu alat seperti **Ansible** yang memakai SSH sebagai transport tapi menambah eksekusi paralel, divisi peran, dan kekonsistenan. Untuk 2-5 server, skrip SSH + cron cukup; di atas itu pertimbangkan tooling konfigurasi.

## Menutup

Skrip, cron, dan CI/CD mengubah SSH dari alat manual menjadi tulang punggung otomatis: deployment tanpa campur tangan, backup setiap malam, pemberitahuan kalau ada masalah. Kombinasi ini adalah dasar pekerjaan DevOps modern.

**Lanjutan kurikulum:** saat server bertambah banyak, saatnya belajar [jump host dan ProxyJump untuk infrastruktur multi-server](/blog/jump-host-infrastruktur-multi-server/).

## Referensi

- Man page `ssh(1)` (bagian menjalankan perintah remote).
- Dokumentasi Ansible, docs.ansible.com (SSH sebagai transport, eksekusi paralel).
- Dokumentasi GitHub Actions, docs.github.com/actions (menyimpan rahasia dan deploy).
- man page `cron(8)` dan `crontab(5)` (penjadwalan).
- SSH, The Secure Shell: The Definitive Guide, O'Reilly Media (otomasi dan skrip).