---
title: "Synology NAS: Panduan Lengkap Setup Private Cloud di Rumah"
description: "Mengenal Synology NAS, cara setup dari nol, hingga mengubahnya menjadi private cloud yang aman. Anti Google Drive, data tetap milik kamu."
date: 2026-08-29
category: "Homelab"
tags: ["synology", "nas", "self-hosted", "homelab", "storage", "cloud"]
image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=800&h=400&fit=crop"
author: "Alif Afriza"
series: "homelab-dari-nol"
seriesOrder: 5
---

Google Drive, Dropbox, iCloud, semua bagus, tapi ada satu masalah: **data kamu disimpan di server orang lain**. Dengan Synology NAS, kamu bisa membuat private cloud sendiri di rumah. Data tetap milik kamu, akses dari mana saja, dan biaya operasional jauh lebih murah dalam jangka panjang.

## Apa Itu Synology NAS?

**NAS (Network Attached Storage)** adalah perangkat penyimpanan yang terhubung ke jaringan dan bisa diakses oleh semua perangkat di jaringan tersebut. **Synology** adalah salah satu manufacturer NAS terbaik di dunia, terkenal dengan sistem operasi **DiskStation Manager (DSM)** yang user-friendly.

### Kenapa Pilih Synology?

| Fitur | Penjelasan |
|-------|-----------|
| **DSM Interface** | UI yang mirip desktop, sangat intuitif |
| **Package Center** | Install aplikasi tambahan seperti di smartphone |
| **Hyper Backup** | Backup otomatis ke cloud atau NAS lain |
| **Quick Connect** | Akses dari mana saja tanpa port forwarding |
| **Docker Support** | Jalankan container di NAS |
| **Surveillance Station** | Jadikan NAS sebagai NVR untuk CCTV |

## Model yang Direkomendasikan

### Untuk Pemula (1-2 User)

- **Synology DS223j**, 2-bay, entry level, harga ~2 jutaan (diskless)
- **Synology DS124**, 1-bay, sangat terjangkau

### Untuk Keluarga (3-5 User)

- **Synology DS224+**, 2-bay, Intel Celeron, support Docker
- **Synology DS423**, 4-bay, untuk koleksi media besar

### Untuk Power User

- **Synology DS923+**, 4-bay, AMD Ryzen, RAM upgradeable
- **Synology DS1623+**, 6-bay, untuk bisnis kecil

## Cara Setup dari Nol

### Langkah 1: Pasang Hard Drive

```
1. Buka casing Synology
2. Masukkan hard drive ke slot yang tersedia
3. Kunci dengan sekrup yang disediakan
4. Tutup casing
```

**Tips:** Gunakan hard drive yang dirancang untuk NAS seperti **Seagate IronWolf** atau **WD Red**. Hard drive biasa kurang tahan untuk operasi 24/7.

### Langkah 2: Konek ke Jaringan

```
1. Colok Ethernet cable dari Synology ke router/switch
2. Colok power adapter
3. Nyalakan perangkat
```

### Langkah 3: Install DSM

```
1. Buka browser di komputer yang sama network
2. Akses https://find.synology.com
3. Atau download Synology Assistant
4. Ikuti wizard setup:
   - Format hard drive
   - Install DSM (sistem operasi)
   - Buat admin account
   - Konfigurasi jaringan
```

### Langkah 4: Buat Storage Pool

```
1. Buka Storage Manager
2. Klik Storage Pool → Create
3. Pilih RAID type:
   - RAID 0: Performa tinggi, tanpa redundancy
   - RAID 1: Mirroring, data aman jika 1 drive rusak
   - SHR (Synology Hybrid RAID): Rekomendasi untuk kebanyakan user
4. Pilih drive yang akan digunakan
5. Konfigurasi storage pool
```

### Langkah 5: Buat Shared Folder

```
1. Buka File Station
2. Klik New Shared Folder
3. Beri nama (misal: "Dokumen", "Foto", "Video")
4. Atur permission:
   - Admin: Full access
   - User biasa: Read/Write
   - Guest: Read only (opsional)
```

## Aplikasi Wajib Install

### Synology Drive (Dropbox Killer)

```bash
# Install via Package Center
# Synology Drive Client → install di komputer kamu
# Sync folder lokal dengan NAS
```

Fitur:
- Real-time sync
- Version history (restore file yang terhapus)
- Akses dari mobile app
- Encrypted connection

### Hyper Backup (Backup Otomatis)

```bash
# Buat backup task:
1. Buka Hyper Backup
2. Pilih destination:
   - USB drive yang colok ke NAS
   - Cloud (Google Drive, Dropbox, S3)
   - NAS lain (remote)
3. Pilih folder yang ingin di-backup
4. Atur jadwal (harian/mingguan)
5. Aktifkan deduplication untuk hemat storage
```

### Jellyfin (Media Server)

```bash
# Install Docker di Package Center
# Jalankan container Jellyfin
docker run -d \
  --name=jellyfin \
  -p 8096:8096 \
  -v /volume1/docker/jellyfin/config:/config \
  -v /volume1/media:/media \
  jellyfin/jellyfin
```

Sekarang kamu bisa streaming film, musik, dan foto ke semua perangkat di rumah.

### Surveillance Station (CCTV)

```bash
# Install dari Package Center
# Tambahkan IP camera yang mendukung ONVIF
# Atur recording schedule
# Setup motion detection
```

## Akses dari Luar Jaringan

### Quick Connect (Termudah)

```
1. Buka Control Panel → External Access → Quick Connect
2. Daftar akun Synology
3. Buat Quick Connect ID (misal: "rumahku123")
4. Sekarang bisa akses dari mana saja via:
   https://QuickConnect.to/rumahku123
```

### VPN Server (Paling Aman)

```bash
# Install VPN Server dari Package Center
# Pilih protocol: OpenVPN atau WireGuard
# Download config file
# Import ke client di laptop/HP
# Connect ke NAS seperti biasa
```

## Tips Keamanan

1. **Ganti password default** admin account
2. **Aktifkan 2FA** (Two-Factor Authentication)
3. **Buat user terpisah** untuk setiap anggota keluarga
4. **Aktifkan firewall** di DSM
5. **Update DSM** secara berkala
6. **Jangan expose** NAS langsung ke internet tanpa VPN
7. **Backup 3-2-1**, 3 copy, 2 media berbeda, 1 offsite

## Biaya vs Google Drive

| Aspek | Synology NAS | Google Drive |
|-------|-------------|-------------|
| **Harga awal** | ~2-8 juta (sekali beli) | Gratis |
| **Biaya bulanan** | Listrik ~30rb/bulan | 2.99rb/bulan (100GB) |
| **Storage** | Tergantung HDD (bisa TB-an) | Terbatas paket |
| **Privasi** | Data di rumah kamu | Data di server Google |
| **Jangka panjang** | Lebih murah | Mahal jika storage besar |

## Kesimpulan

Synology NAS bukan sekadar hard drive eksternal yang terhubung jaringan. Ini adalah private cloud yang powerful, aman, dan fleksibel. Dari backup otomatis, streaming media, hingga CCTV, semua bisa dilakukan dari satu perangkat. Yang terpenting: **data kamu tetap milik kamu**.
