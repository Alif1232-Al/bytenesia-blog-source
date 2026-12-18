---
title: "WiFi Security: WPA2, WPA3, 802.1X, and Rogue AP"
description: "Secure wireless networks: strengths and weaknesses of WPA2 through WPA3, enterprise 802.1X, how to detect rogue access points, and safe home WiFi practices."
date: 2026-09-25
category: "Networking"
tags: ["networking", "wifi", "wpa2", "wpa3", "802.1x", "security"]
image: "https://images.unsplash.com/photo-1548544027-1a96c4c24c7a?w=800&h=400&fit=crop"
author: "Alif Afriza"
originalSlug: "keamanan-wifi-wpa2-wpa3-8021x"
translatedAt: "2026-09-27"
sourceHash: "2f9f006ba87093c1"
series: "keamanan-jaringan-dari-nol"
seriesOrder: 10
---

WiFi is another gateway into your network, and it is often the weakest one. Radio signals do not recognize walls: anyone within range can try to get in. This article discusses WiFi security standards from the common to the enterprise level.

## Why WiFi Is Different from Wired

WiFi traffic travels through the air. Unlike a cable, which must be physically connected, a WiFi signal can be intercepted by anyone within its radius. Therefore:

1. Encryption is mandatory (otherwise, anyone can read the contents of the traffic).
2. Authentication must prevent unauthorized users from getting in.
3. Legitimate devices such as access points (APs) must be proven, so that people cannot set up fake APs.

## Evolution of WiFi Security Standards

| Standard | Encryption | When | Notes |
|---------|----------|-------|---------|
| **WEP** | RC4 (weak) | 1999 era | Can be cracked in minutes, do not use |
| **WPA** | TKIP | 2003 | Temporary replacement for WEP, do not use in production |
| **WPA2** | AES-CCMP | 2004 | Common standard to this day, still reasonable if it is the only option |
| **WPA3** | AES, SAE handshake | 2018 | Modern recommendation, more resistant to password attacks |

### Weaknesses of WPA2

WPA2 is an excellent standard, but it has one known weakness: **KRACK** (Key Reinstallation Attack, 2017), which can force key reinstallation and open a vulnerability under certain conditions. In addition, weak passwords can still be cracked through offline/brute force attacks. For home use, a long random password is the key defense.

### What Is Better About WPA3?

- **SAE (Simultaneous Authentication of Equals)** replaces the vulnerable WPA2 handshake; password brute forcing becomes much harder.
- **Encryption support for Open Network**: some WPA3 networks can still encrypt traffic even without a password.
- Every device that connects has **unique encryption**, so they cannot eavesdrop on each other.

If all your devices support WPA3, use WPA3 whenever possible. If there are older devices that only support WPA2, use WPA2/WPA3 transition mode, not WPA2 only.

## Authentication Modes: Personal vs Enterprise

### Personal (PSK)

One shared password for all users. Simple, suitable for home:

```
SSID: MyHome
Password: <long random password>
```

Weakness: all devices share the same key; if one device leaks it, the entire key becomes insecure.

### Enterprise (802.1X)

The concept explained in the 802.1X article is applied to WiFi: each device/user has its own identity (usually username/password or a certificate).

```
SSID: CorpWiFi
Authentication: 802.1X -> RADIUS server -> user database
```

Advantage: each user's access can be revoked individually without disconnecting the others, and there is an audit trail of who connected when.

## Rogue Access Point: The Often Forgotten Danger

A **rogue AP** is an access point installed without authorization on a network, for example an employee bringing a personal router to the office and plugging it into the internal network. This is very dangerous because:

- The personal router creates its own uncontrolled subnet.
- It can trick users and steal traffic (evil twin).
- It bypasses all the security policies that have been built.

How to detect it:

- **Wireless Intrusion Detection (WIDS)**: scan the airwaves to find unknown SSIDs.
- **Regular audits**: check what is currently visible in the area.
- On important networks, **segmentation + control**: physical ports are locked with 802.1X or port security (wired) so rogue APs cannot enter the internal network.

For home, rogue APs are usually not a major concern, but watch out if a neighbor is cheating by borrowing the network.

## Safe WiFi Practices at Home

1. **Change the router's default password** (the admin password should be changed too).
2. **Use WPA2/WPA3** and disable WPS (the vulnerable button feature).
3. **Enable a separate guest network** for guest devices and, ideally, smart home devices, so they are not on the same network as personal computers.
4. **Update router firmware** regularly.
5. **Do not share passwords carelessly** in public places; change the password after an untrusted guest has used it.
6. **Watch for signs of attack**: suddenly slow connections, unknown devices on the network (check via the router admin page).

A separate guest network is the most valuable step that is often ignored: it separates smart devices, which are sometimes weak, from valuable computers, exactly the VLAN concept from the previous article.

**The curriculum ends here.** To review from the beginning, start again from [Network Security Basics: CIA Triad and Threat Model](/blog/dasar-keamanan-jaringan-cia-triad/).

## References

- IEEE 802.11-2020 and 802.11i, WiFi and wireless security standards, standards.ieee.org/ieee/802.11i/.
- Mathy Vanhoef and Frank Piessens, *Key Reinstallation Attacks: Forcing Nonce Reuse in WPA2* (KRACK paper), krackattacks.com (official academic paper).
- Wi-Fi Alliance, WPA3 documentation, wi-fi.org (specifications and technology reviews).
- NIST SP 800-153, *Guidelines for Securing Wireless LAN Networks*, csrc.nist.gov/pubs/sp/800/153/final.
- RFC 2865, *Remote Authentication Dial In User Service (RADIUS)*, rfc-editor.org/rfc/rfc2865 (foundation of enterprise 802.1X authentication).
