---
title: "Download Video & MP3 YouTube Lewat Terminal Windows"
description: "Panduan lengkap menggunakan yt-dlp di Windows untuk download video dan musik dari YouTube langsung dari command line."
date: 2026-08-25
category: "Tech Tips"
tags: ["tutorial", "windows", "terminal", "youtube", "tips"]
image: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&h=400&fit=crop"
author: "Alif Afriza"
---

## Kenapa Pakai Terminal?

Sebagian besar orang menggunakan website pihak ketiga atau aplikasi untuk download video YouTube. Tapi ada cara yang **lebih cepat, lebih aman, dan lebih powerful**, menggunakan terminal atau command line.

Kamu tidak perlu jadi programmer untuk menggunakan cara ini. Cukup ikuti langkah-langkahnya, dan kamu akan bisa download video atau musik favorit dalam hitungan detik.

## Persiapan: Install yt-dlp

**yt-dlp** adalah tools open source yang merupakan penerus youtube-dl. Tools ini mendukung ribuan website, bukan hanya YouTube.

### Install via Winget (Recommended)

Buka **Windows PowerShell** atau **Terminal** sebagai admin, lalu jalankan:

```powershell
winget install yt-dlp
```

### Install via Chocolatey

```powershell
choco install yt-dlp
```

### Verifikasi Installasi

```powershell
yt-dlp --version
```

Jika muncul versi (misalnya `2024.xx.xx`), berarti installasi berhasil.

**Fun Fact:** yt-dlp didukung oleh komunitas open source yang sangat aktif. Tools ini diperbarui hampir setiap minggu untuk mengikuti perubahan di YouTube dan website lainnya.

## Download Video YouTube

### Download Video Kualitas Terbaik

```powershell
yt-dlp "https://www.youtube.com/watch?v=VIDEO_ID"
```

Video akan otomatis tersimpan di folder saat ini dengan kualitas terbaik yang tersedia.

### Download ke Folder Tertentu

```powershell
yt-dlp -o "C:\Users\%USERNAME%\Downloads\%(title)s.%(ext)s" "https://www.youtube.com/watch?v=VIDEO_ID"
```

### Pilih Kualitas Video

```powershell
# Lihat semua format yang tersedia
yt-dlp -F "https://www.youtube.com/watch?v=VIDEO_ID"

# Download kualitas 720p
yt-dlp -f "bestvideo[height<=720]+bestaudio" "https://www.youtube.com/watch?v=VIDEO_ID"

# Download kualitas 1080p
yt-dlp -f "bestvideo[height<=1080]+bestaudio" "https://www.youtube.com/watch?v=VIDEO_ID"
```

### Download Playlist Utuh

```powershell
yt-dlp "https://www.youtube.com/playlist?list=PLAYLIST_ID"
```

## Download Audio / MP3 Saja

Ini yang paling banyak dicari, download musik dari YouTube dalam format MP3.

### Download sebagai MP3

```powershell
yt-dlp -x --audio-format mp3 "https://www.youtube.com/watch?v=VIDEO_ID"
```

### Download sebagai FLAC (Lossless)

```powershell
yt-dlp -x --audio-format flac "https://www.youtube.com/watch?v=VIDEO_ID"
```

### Download Audio dari Playlist

```powershell
yt-dlp -x --audio-format mp3 "https://www.youtube.com/playlist?list=PLAYLIST_ID"
```

## Fitur Lanjutan

### Download dengan Subtitle

```powershell
# Download video + subtitle Indonesia
yt-dlp --sub-lang id --write-subs "https://www.youtube.com/watch?v=VIDEO_ID"

# Download subtitle saja (tanpa video)
yt-dlp --skip-download --sub-lang id --write-subs "https://www.youtube.com/watch?v=VIDEO_ID"
```

### Download Thumbnail

```powershell
yt-dlp --write-thumbnail --skip-download "https://www.youtube.com/watch?v=VIDEO_ID"
```

### Download dengan Batasan Ukuran

```powershell
# Download hanya video yang ukurannya di bawah 100MB
yt-dlp -f "best[filesize<100M]" "https://www.youtube.com/watch?v=VIDEO_ID"
```

## Fun Fact: yt-dlp Bisa Download dari Mana Saja

yt-dlp tidak hanya untuk YouTube. Tools ini mendukung **lebih dari 1000 website**, termasuk:

- **Vimeo**, platform video profesional
- **TikTok**, download tanpa watermark
- **Twitter/X**, download video dari tweet
- **Instagram**, download reels dan story
- **Facebook**, download video dari postingan
- **Bilibili**, platform video terbesar di China
- **Twitch**, download highlight dan clip

Cukup ganti URL YouTube dengan URL dari website lain, dan perintah yang sama akan berfungsi.

## Tips Pro

### Gunakan File Konfigurasi

Buat file `config.txt` di folder yang sama dengan yt-dlp:

```
# config.txt
-o C:\Users\%USERNAME%\Downloads\%(title)s.%(ext)s
-x --audio-format mp3
--embed-thumbnail
--add-metadata
```

Sekarang cukup jalankan `yt-dlp URL` dan semua opsi akan otomatis diterapkan.

### Buat Shortcut di Desktop

Buat file `.bat` sederhana:

```powershell
@echo off
echo Masukkan URL YouTube:
set /p url=
yt-dlp -x --audio-format mp3 -o "C:\Users\%USERNAME%\Downloads\%%(title)s.%%(ext)s" %url%
pause
```

Simpan sebagai `download-yt.bat`. Sekarang kamu bisa double-click file ini dan paste URL untuk download cepat.

## Troubleshooting

### "yt-dlp is not recognized"

```powershell
# Restart terminal setelah install
# Atau tambahkan manual ke PATH:
$env:Path += ";C:\Users\%USERNAME%\AppData\Local\Microsoft\WinGet\Packages"
```

### "Video unavailable" atau Error 403

```powershell
# Update yt-dlp ke versi terbaru
yt-dlp -U

# Atau install ulang
winget install yt-dlp --force
```

### Download Lambat

```powershell
# Gunakan proxy
yt-dlp --proxy socks5://127.0.0.1:1080 "URL"

# Atau batasi rate
yt-dlp --limit-rate 1M "URL"
```

## Kesimpulan

Menggunakan yt-dlp melalui terminal bukan hanya tentang terlihat "keren", ini adalah cara yang **lebih efisien, lebih aman, dan lebih fleksibel** untuk download konten dari internet.

Kamu tidak perlu menginstal aplikasi mencurigakan, tidak perlu mengunjungi website penuh iklan, dan tidak perlu khawatir tentang malware. Cukup satu baris perintah, dan konten tersimpan di komputer kamu.

Selamat mencoba, dan jangan lupa untuk selalu menghormati hak cipta konten yang kamu download.
