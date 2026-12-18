---
title: "Hardening Security Server Homelab: Panduan Lengkap"
description: "Aman-kan server homelab dengan langkah hardening dasar sampai lanjutan: SSH key auth, fail2ban, autoupdate, least privilege, hingga isolasi service. Checklist mudah diikuti."
date: 2026-09-22
category: "Security"
tags: ["homelab", "security", "hardening", "ssh", "fail2ban", "firewall", "tutorial"]
image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&h=400&fit=crop"
author: "Alif Afriza"
series: "homelab-dari-nol"
seriesOrder: 11
---

Homelab biasanya tidak menyerang situs populer, tapi bukan berarti bebas dari ancaman. Server kamu tetap memiliki IP publik (kalau dipakai akses dari luar), memakai SSH, dan menjalankan beberapa service. Semua itu adalah permukaan serangan tempat bot mencoba login secara acak sepanjang hari.

Hardening adalah mengurangi permukaan itu: mematikan yang tidak perlu, menyulitkan akses yang tidak sah, dan memastikan setiap komponen selalu diperbarui.

## 1. Login SSH dengan Key, Matikan Password

Postingan paling berpengaruh keamanan yang bisa kamu lakukan adalah memblokir login menggunakan password untuk SSH, karena password adalah sasaran bot brute force. Ganti dengan **public key**.

```bash
# Di komputer lokal, buat key (jika belum punya)
ssh-keygen -t ed25519 -C "home-server"

# Salin key ke server
ssh-copy-id user@server-ip
```

Lalu di server, edit `/etc/ssh/sshd_config`:

```
# Matikan login password
PasswordAuthentication no
PubkeyAuthentication yes
PermitRootLogin no

# Batasi user yang boleh masuk (ganti dengan username kamu)
AllowUsers alif
```

Jangan lupa restart SSH: `sudo systemctl restart sshd`. Pastikan dulu yang connect sudah punya key berfungsi, agar kamu tidak terkunci keluar. Tips aman: tes dari terminal lain sebelum keluar dari sesi yang sedang aktif.

## 2. Pasang fail2ban

fail2ban memantau log percobaan login yang gagal dan memblokir IP sementara setelah beberapa percobaan. Ini sangat efektif untuk SSH yang terpapar ke internet.

```bash
sudo apt install fail2ban -y

# Buat konfigurasi lokal
sudo cp /etc/fail2ban/jail.conf /etc/fail2ban/jail.local
```

Di `jail.local`:

```ini
[sshd]
enabled = true
maxretry = 5
bantime = 3600
findtime = 600
```

Lalu `sudo systemctl restart fail2ban`. Pantau dengan `sudo fail2ban-client status sshd`; kamu akan melihat berapa banyak IP yang diblokir dalam beberapa hari.

## 3. Automatic Updates

Kerentanan yang paling banyak dieksploitasi yang bisa muncul adalah yang sudah diberi patch, tapi updatenya tidak pernah dijalankan. Matikan kerja melelahkan ini dengan autoupdate.

```bash
sudo apt install unattended-upgrades -y

# Aktifkan lewat file config
sudo dpkg-reconfigure --priority=low unattended-upgrades
```

Pastikan jadwalnya berjalan: `sudo systemctl status unattended-upgrades`. Untuk update manual yang besar, lakukan terjadwal sesuai kenyamanan kamu.

## 4. Firewall: Rule Pertama adalah Deny

Buat kebijakan firewall yang tutup semua port kecuali yang memang dipakai.

```bash
# UFW di Ubuntu
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow ssh
sudo ufw allow from 192.168.1.0/24 to any port 3000  # contoh grafana internal saja
sudo ufw enable
```

Prinsip "deny by default" lebih aman daripada "open lalu tutup". Service yang seharusnya tidak terlihat dari internet tetap tertutup sampai kamu ini memang membukanya.

## 5. Matikan Service yang Tidak Dipakai

Setiap service yang berjalan adalah kode yang bisa mengandung bug. Inspeksi apa yang berjalan dan matikan yang tidak jelas gunanya.

```bash
# Lihat service yang aktif
systemctl list-units --type=service --state=running

# Lihat port yang terbuka
ss -tulpn
```

Tambahan: sambungkan logging rotasi (`logrotate`) agar log tidak membengkak, dan aktifkan `timedatectl` supaya semua server satu zona waktu yang konsisten untuk membaca log.

## 6. Least Privilege untuk User dan Docker

Jangan jalankan semua dari user `root`. Buat user khusus untuk tiap tugas dan container dengan hak yang seminimal mungkin.

```bash
# Buat user khusus service tanpa hak sudo
sudo useradd --create-home --shell /bin/bash service-user
sudo -u service-user command...
```

Untuk Docker, hindari menjalankan image sebagai root saat tidak diperlukan. Sebagian image modern sudah menyediakan opsi user. Contoh compose:

```yaml
services:
  app:
    image: contoh/app:latest
    user: "1000:1000"   # container berjalan sebagai user non-root
    read_only: true     # file system container read-only
    tmpfs:
      - /tmp
    security_opt:
      - no-new-privileges:true
```

Kombinasi `read_only`, `tmpfs`, dan `no-new-privileges` membuat container yang berhasil di-eksploit pun punya ruang gerak yang sempit.

## 7. Akses dari Luar: Tunnel atau VPN, Bukan Port Publik

Kalau kamu butuh akses dari luar rumah, jangan membuka port aplikasi ke internet. Pakai salah satu dari dua cara:

- **WireGuard/Tailscale**: jaringan pribadi virtual. Service aman tetap tidak terlihat publik.
- **Reverse tunnel** (misal Cloudflare Tunnel): perantara yang meneruskan koneksi ke server tanpa membuka port publik.

Kedua pendekatan ini mengecilkan permukaan serangan secara drastis, dan sudah dibahas lebih detail di [Part 6: Access dari Mana Aja](/blog/cloudflare-tunnel-setup-lengkap).

## 8. Verifikasi Hasil Hardening

Beberapa cara cepat memeriksa kondisi server:

```bash
# Update status semua package
apt list --upgradable

# Audit SSH setting
sudo sshd -T | grep -E 'passwordauthentication|permitrootlogin'

# Uji port terbuka dari dalam
sudo nmap -sT -p- localhost | grep open
```

Simpan catatan perubahan yang kamu lakukan (misal di file `SECURITY.md` di repo homeserver). Dokumentasi membuat kamu bisa menambah atau meng-rollback perubahan dengan tenang.

## Ringkasan

Hardening bukan satu aksi, tapi komitmen: key-based login, blokir brute force, update otomatis, deny-by-default firewall, least privilege, dan akses luar yang melewati tunnel/VPN. Setiap lapis membuat renggang serangan makin sempit.

Server sudah aman dan terpantau (Part 10). Step terakhir dari seri ini adalah memvirtualisasi semuanya dengan benar di atas satu hardware Proxmox, supaya tiap service terisolasi dan pemeliharaan jadi mudah. Lanjut ke [Part 12: Proxmox VE](/blog/proxmox-ve-virtualisasi-homelab).