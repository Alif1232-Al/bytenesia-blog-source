---
title: "Synology NAS: A Complete Guide to Setting Up a Private Cloud at Home"
description: "Learn what a Synology NAS is, set one up step by step, and turn it into a secure private cloud that keeps your data yours."
date: 2026-08-29
category: "Homelab"
tags: ["synology", "nas", "self-hosted", "homelab", "storage", "cloud"]
image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?w=800&h=400&fit=crop"
author: "Alif Afriza"
originalSlug: "synology-nas-panduan-setup"
translatedAt: "2026-09-27"
sourceHash: "9dc18778ff3ea1c2"
series: "homelab-dari-nol"
seriesOrder: 5
---

Google Drive, Dropbox, iCloud are all great, but there is one problem: **your data is stored on someone else's server**. With a Synology NAS, you can build your own private cloud at home. Your data stays yours, you can access it from anywhere, and operating costs are far lower in the long run.

## What Is a Synology NAS?

**NAS (Network Attached Storage)** is a storage device connected to a network that can be accessed by every device on that network. **Synology** is one of the best NAS manufacturers in the world, known for its user-friendly **DiskStation Manager (DSM)** operating system.

### Why Choose Synology?

| Feature | Description |
|-------|-----------|
| **DSM Interface** | Desktop-like UI, very intuitive |
| **Package Center** | Install additional apps just like on a smartphone |
| **Hyper Backup** | Automatic backup to the cloud or another NAS |
| **Quick Connect** | Access from anywhere without port forwarding |
| **Docker Support** | Run containers on the NAS |
| **Surveillance Station** | Turn the NAS into an NVR for CCTV |

## Recommended Models

### For Beginners (1-2 Users)

- **Synology DS223j**, 2-bay, entry level, priced around 2 million (diskless)
- **Synology DS124**, 1-bay, very affordable

### For Families (3-5 Users)

- **Synology DS224+**, 2-bay, Intel Celeron, Docker support
- **Synology DS423**, 4-bay, for large media collections

### For Power Users

- **Synology DS923+**, 4-bay, AMD Ryzen, upgradeable RAM
- **Synology DS1623+**, 6-bay, for small businesses

## How to Set It Up from Scratch

### Step 1: Install the Hard Drives

```
1. Open the Synology case
2. Insert the hard drive into an available slot
3. Secure it with the provided screws
4. Close the case
```

**Tip:** Use hard drives designed for NAS use, such as **Seagate IronWolf** or **WD Red**. Regular hard drives are less durable for 24/7 operation.

### Step 2: Connect to the Network

```
1. Plug an Ethernet cable from the Synology into the router/switch
2. Plug in the power adapter
3. Turn on the device
```

### Step 3: Install DSM

```
1. Open a browser on a computer on the same network
2. Go to https://find.synology.com
3. Or download Synology Assistant
4. Follow the setup wizard:
   - Format the hard drive
   - Install DSM (the operating system)
   - Create an admin account
   - Configure the network
```

### Step 4: Create a Storage Pool

```
1. Open Storage Manager
2. Click Storage Pool → Create
3. Choose the RAID type:
   - RAID 0: High performance, no redundancy
   - RAID 1: Mirroring, data is safe if one drive fails
   - SHR (Synology Hybrid RAID): Recommended for most users
4. Select the drives to use
5. Configure the storage pool
```

### Step 5: Create a Shared Folder

```
1. Open File Station
2. Click New Shared Folder
3. Give it a name (for example: "Documents", "Photos", "Videos")
4. Set permissions:
   - Admin: Full access
   - Regular user: Read/Write
   - Guest: Read only (optional)
```

## Must-Install Apps

### Synology Drive (Dropbox Killer)

```bash
# Install via Package Center
# Synology Drive Client → install on your computer
# Sync a local folder with the NAS
```

Features:
- Real-time sync
- Version history (restore deleted files)
- Access from the mobile app
- Encrypted connection

### Hyper Backup (Automatic Backup)

```bash
# Create a backup task:
1. Open Hyper Backup
2. Choose a destination:
   - A USB drive plugged into the NAS
   - Cloud (Google Drive, Dropbox, S3)
   - Another NAS (remote)
3. Choose the folders to back up
4. Set a schedule (daily/weekly)
5. Enable deduplication to save storage
```

### Jellyfin (Media Server)

```bash
# Install Docker in Package Center
# Run the Jellyfin container
docker run -d \
  --name=jellyfin \
  -p 8096:8096 \
  -v /volume1/docker/jellyfin/config:/config \
  -v /volume1/media:/media \
  jellyfin/jellyfin
```

Now you can stream movies, music, and photos to every device in the house.

### Surveillance Station (CCTV)

```bash
# Install from Package Center
# Add IP cameras that support ONVIF
# Set the recording schedule
# Set up motion detection
```

## Access from Outside Your Network

### Quick Connect (Easiest)

```
1. Open Control Panel → External Access → Quick Connect
2. Register a Synology account
3. Create a Quick Connect ID (for example: "rumahku123")
4. Now you can access it from anywhere via:
   https://QuickConnect.to/rumahku123
```

### VPN Server (Most Secure)

```bash
# Install VPN Server from Package Center
# Choose a protocol: OpenVPN or WireGuard
# Download the config file
# Import it into the client on your laptop/phone
# Connect to the NAS as usual
```

## Security Tips

1. **Change the default password** of the admin account
2. **Enable 2FA** (Two-Factor Authentication)
3. **Create separate users** for each family member
4. **Enable the firewall** in DSM
5. **Update DSM** regularly
6. **Never expose** the NAS directly to the internet without a VPN
7. **Back up 3-2-1**, 3 copies, 2 different media, 1 offsite

## Cost vs Google Drive

| Aspect | Synology NAS | Google Drive |
|-------|-------------|-------------|
| **Upfront cost** | ~2-8 million (one-time purchase) | Free |
| **Monthly cost** | Electricity ~30k/month | 2.99k/month (100GB) |
| **Storage** | Depends on the HDD (can be terabytes) | Limited by the plan |
| **Privacy** | Data in your own home | Data on Google's servers |
| **Long term** | Cheaper | Expensive for large storage |

## Conclusion

A Synology NAS is not just an external hard drive connected to a network. It is a powerful, secure, and flexible private cloud. From automatic backups and media streaming to CCTV, everything can be done from a single device. Most importantly: **your data stays yours**.
