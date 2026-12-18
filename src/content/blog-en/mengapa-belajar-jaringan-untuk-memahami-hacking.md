---
title: "Why Learning Networking Is a Mandatory Prerequisite for Understanding Hacking"
description: "Hackers and security analysts share one foundation: understanding how data flows across networks, which is why networking must come before hacking."
date: 2026-08-12
category: "Security"
tags: ["networking", "security", "hacking", "cybersecurity", "osi", "tcp-ip", "belajar"]
image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop"
author: "Alif Afriza"
originalSlug: "mengapa-belajar-jaringan-untuk-memahami-hacking"
translatedAt: "2026-09-27"
sourceHash: "249f3906473f285a"
series: "jaringan-dari-nol"
seriesOrder: 1
---

## The Myth I Most Often Ask to Be Debunked

There's a question whose pattern is always the same: "Where do I start learning hacking? Should I jump straight into learning tools?" Sometimes someone even fast-forwards: "I don't want to understand networking, I just want to be able to hack."

That's the wrong order entirely. And it isn't just an opinion, it's a fact about how systems work: **every attack that has ever been published, from the trivial ones to the ones that made international headlines, runs on top of a network.** Data moves from one device to another through protocols. If you don't understand the path it takes, you're just copying commands without understanding why they work, and you hit a wall the moment the situation differs from the tutorial.

## Attacks Live in the Network Layers

Every digital communication passes through layers. Two models are most often used in education: OSI (7 layers) and TCP/IP (4 layers, the condensed version). Each layer has its own job, and real attacks target one of those layers.

To keep this from being abstract, here's a simple map (TCP/IP simplified):

| Layer | What It Does | Examples of Attacks Targeting This Layer |
|---|---|---|
| Application | Data that the user reads | Phishing, SQL injection, XSS, login brute force |
| Transport | Manages data segments and ports | Port scanning, session hijacking, attacks on open ports |
| Internet | Determines addressing and paths | IP spoofing, attacks on routing, packet sniffing |
| Network Access (Link) | Sends bits over the physical medium | ARP spoofing, MAC flooding, Wi-Fi deauth |

Notice the pattern: the lower the layer, the more "physical" it is and the further it is from the app you actually see. Serious hackers don't only play at the application layer. Many classic techniques actually live in the lower layers that few people bother to study.

## Why the Tools Used for "Hacking" Absolutely Require This Understanding

Take a look at the tools used in the security world. They are all essentially network readers:

- **nmap**: scans ports and services. Without knowing the concept of TCP/UDP ports, the scan results are just a string of numbers with no meaning.
- **Wireshark**: dissects the packets passing by. Without understanding the TCP 3-way handshake, you won't know why there's a strange SYN packet.
- **Burp Suite**: intercepts HTTP/HTTPS traffic. Without knowing how HTTP works (request, response, header, cookies), you can't read the interception results.
- **Aircrack-ng**: attacks Wi-Fi networks. Without understanding 802.11 and the handshake process, you're just typing commands.
- **Metasploit**: exploits vulnerabilities. But before an exploit can run, you have to know that your target is alive, which ports are open, and what services are running.

All those tools are just muscle. Networking is the way of thinking. Without a brain, muscle is useless.

## A Case Study That Connects the Two

Take the easiest example to understand: **man-in-the-middle (MITM)**. It's a simple but complete scenario:

1. The victim and the server communicate over the network.
2. The attacker inserts themselves into that traffic path, for example via ARP spoofing on the local network, or via a fake Wi-Fi access point with the same name.
3. The victim sends data to the "server" that is actually the attacker.
4. The attacker forwards the data to the real server, so the victim never realizes they are being intercepted.

To be able to set up this attack, at minimum you have to understand: ARP (how devices find each other on a local network), MAC addresses, routing (why traffic passes through your path), and encryption (whether the intercepted data is still readable). All of that is networking material, not "hacking" material.

The reverse also holds: security analysts (blue team) catch attacks by reading network patterns. An odd packet capture is the first alarm. So a single networking foundation is used in both directions, by attackers and defenders.

## Hard Data as Proof

If you're still skeptical, look at world-class security training curricula. Serious institutions, from the military to certification bodies, never teach hacking without networking first. Well-known security certifications such as OSCP include networking material as a basic prerequisite. Even Cisco's certification exams now add security fundamentals material into CCNA, because these two fields can no longer be separated.

On the other hand, students I know who try to skip networking material usually run into the same problems: they memorize commands but can't adapt when the lab differs from the tutorial. They ask "why isn't this working when I already copy-pasted it," and the answer is almost always about networking: wrong IP, port not open, firewall blocking, or subnet unreachable.

## A Sensible Learning Order

For those of you just starting out, here's the path with the fewest detours:

1. **Master the networking basics first**: how IP and subnetting work (there's already an article about this on the blog), TCP/UDP, DNS, HTTP, and the concept of ports.
2. **Learn to read traffic**: install Wireshark, capture your own traffic, read suspicious packets. This opens your eyes to what actually passes over the network.
3. **Learn tools as aids, not as the goal**: use nmap and Wireshark in your own legitimate lab (home network, virtual lab, or an official practice platform).
4. **Only then move into attack techniques**: SQL injection, phishing, MITM, exploits. Now all those concepts sit on a foundation you already have.

Important: never practice on a network that isn't yours without permission. Learning to attack is legitimate, but only in an environment you own or are officially authorized to use. This isn't just ethics, it's law.

## Conclusion: Networking and Hacking Are Two Sides of the Same Coin

Networking is the language of everything that happens in the digital world. Hacking and security defense both speak that language. Learning tools without this foundation is like learning a foreign language by memorizing whole sentences without knowing what each word means: you can say a few sentences, but you can't hold a real conversation.

Start with networking. After that, hacking is no longer a list of commands you've memorized, but an understanding you can develop on your own.
