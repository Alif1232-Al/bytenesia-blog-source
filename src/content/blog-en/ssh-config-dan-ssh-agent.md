---
title: "Managing SSH with ~/.ssh/config and ssh-agent"
description: "Stop typing long addresses: create Host aliases, per-host keys, multiplexed connections, and one-time passphrase unlocks with ssh-agent for maximum SSH productivity."
date: 2026-09-12
category: "Sysadmin"
tags: ["ssh", "ssh-config", "ssh-agent", "multiplexing", "productivity"]
image: "https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=800&h=400&fit=crop"
author: "Alif Afriza"
originalSlug: "ssh-config-dan-ssh-agent"
translatedAt: "2026-09-27"
sourceHash: "9fd9016d9774454c"
series: "ssh-dari-nol"
seriesOrder: 7
---

After the server is secure and files can be moved, day-to-day administration still feels slow if every connection requires typing an address, port, and key. `~/.ssh/config` and ssh-agent solve all of that. This article makes your SSH workflow feel professional.

## The ~/.ssh/config File

This file defines per-target configuration, so login commands become short:

```
Host production
    HostName 203.0.113.10
    User admin
    Port 2222
    IdentityFile ~/.ssh/id_ed25519
```

After that, just run:

```
ssh production
```

Why: the file is active for all commands that use SSH (ssh, scp, sftp, rsync -e ssh).

## Combining Per-Host Configuration

You can have multiple `Host` blocks, and rules are merged from all that match:

```
Host home
    HostName 192.168.1.50
    User alif

Host lab
    HostName lab.local
    User student
    Port 2222
```

- `User` can be set as a global default in a `Host *` block.
- A `Host` line can contain patterns (`Host *.lab.home`, `Host 192.168.1.*`).
- Order matters: the first matching line wins for `IdentityFile`, so put specific lines before wildcards.

## The Most Useful Properties

Besides `HostName`, `User`, `Port`, and `IdentityFile`, there are others that are often used:

- `ServerAliveInterval 60`: sends a keepalive signal to the server every 60 seconds so the connection does not drop due to being idle.
- `ControlMaster auto` + `ControlPersist 300`: multiplexing (one connection for many sessions).
- `ProxyJump bastion`: route through a gateway (discussed in the jump host article).
- `LocalForward`, `RemoteForward`, `DynamicForward`: define tunnels directly in the file.

## Multiplexing: One Connection, Many Sessions

Without multiplexing, every new `ssh` creates a new connection (another handshake). This feature is enabled via `ControlMaster`:

```
Host *
    ControlMaster auto
    ControlPath ~/.ssh/controlmasters/%r@%h:%p
    ControlPersist 300
```

The second session reaches the server through the first connection, which is much faster. `ControlPersist 300` keeps the master alive for 5 minutes after the last session closes, so the next connection starts immediately. Create the `controlmasters` folder with permissions `700`.

## ssh-agent: Unlock the Key Once

Keys with passphrases are inconvenient if you are prompted on every login. ssh-agent stores unlocked keys in memory:

```
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
```

Now all logins use the key without interaction. On Linux/macOS desktops, the agent often runs automatically (for example, via the Gnome keyring) and `ssh-add` works immediately.

## Agent Forwarding: Be Careful

`ssh-add -L` and then `ssh -A` forward the agent's trust to a remote host. This allows hopping between servers without placing keys on the intermediary server. But if the intermediary server is compromised, an attacker can use your agent forwarding while the session is active. Do not enable it without a real need.

## Debugging Configuration

Sometimes the culprit is an incorrect config. Run:

```
ssh -vvv target
```

The `-v` output shows the config files read, the keys tried, and the failure stage. To see the merged config:

```
ssh -G target
```

## Closing

`~/.ssh/config` changes an admin's life: short aliases, tunnels stored in one place, fast connections via multiplexing, and a passphrase entered only once via the agent. This is the foundation for the automation to be discussed next.

**Next in the curriculum:** now it is time to [automate server work with SSH scripts and CI/CD](/en/blog/automasi-deploy-ssh-script-cicd/).

## References

- `ssh_config(5)` man page, OpenSSH (all config file options).
- `ssh-agent(1)` and `ssh-add(1)` man pages, OpenSSH.
- Dan Walsh, *Using ssh-agent* (Fedora/Red Hat guide on agents and forwarding).
- SSH, The Secure Shell: The Definitive Guide, O'Reilly Media (client configuration chapter).
