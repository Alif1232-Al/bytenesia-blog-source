---
title: "Server Automation with SSH: Scripts, Cron, and CI/CD"
description: "Turn manual tasks into automation with secure SSH scripts, scheduled cron jobs, and CI/CD pipelines that deploy and maintain servers reliably."
date: 2026-09-16
category: "Automation"
tags: ["ssh", "automation", "cicd", "cron", "devops"]
image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&h=400&fit=crop"
author: "Alif Afriza"
originalSlug: "automasi-deploy-ssh-script-cicd"
translatedAt: "2026-09-27"
sourceHash: "6ae14756d8d0802a"
series: "ssh-dari-nol"
seriesOrder: 8
---

Previous articles built the foundation of secure SSH. Now we use it to work on its own: scripts that run remote commands, cron that maintains servers, and CI/CD pipelines that deploy applications. All without human interaction.

## Running Remote Commands from Scripts

SSH commands can be used directly in scripts:

```
ssh server "uptime && df -h /"
```

The output returns locally and can be processed. For cleaner results, run multiple commands in a single connection:

```
ssh server 'export BACKUP_DIR=/var/backups; mkdir -p $BACKUP_DIR; tar -czf $BACKUP_DIR/app.tgz /srv/app'
```

Important principle: use a public key **without a passphrase** for keys that exist only on the automation machine, or run an agent ahead of time. Never put passwords into scripts.

## Protection for Automation Scripts

The key used by automation unlocks every automation option. Protect it with:

- Store private keys in a safe place (`~/.ssh/`, permissions `600`).
- Restrict their function on the server with `authorized_keys` (for example `command=`, `from=`, `restrict`).
- Do not commit keys to git; use a secret manager in CI.

Example restriction for a key that may only run one deployment:

```
command="/srv/deploy.sh",no-port-forwarding,no-agent-forwarding ssh-ed25519 AAAA... pemilik@otomasi
```

## Cron for Routine Jobs

Cron runs scheduled commands. Scripts that include remote SSH are a good fit here:

```
0 3 * * * /usr/local/bin/backup-remote.sh
```

The script content could, for example, fetch a backup from a remote server to local:

```
#!/bin/bash
rsync -avz -e ssh admin@server:/srv/data/ /backups/server-data/
```

How to check whether cron is running: `crontab -l`, and logs in `journalctl -u cron` (Debian) or `/var/log/cron` (RHEL).

## CI/CD: Deploy from a Pipeline

CI/CD pipelines automatically run builds, tests, then deploy. SSH is the bridge between the pipeline and the server. Example GitHub Actions deployment via rsync:

```yaml
- name: Deploy via SSH
  run: rsync -avz --delete dist/ deploy@server:/var/www/app/
  env:
    SSH_PRIVATE_KEY: ${{ secrets.SSH_PRIVATE_KEY }}
```

Secrets are stored as *secrets*, not hardcoded. The key in the pipeline is restricted to deployment only (`command=` in `authorized_keys`), so if the pipeline leaks, the damage is limited.

## Hands-Off Milestone: Health Check

A good automation system has health checks: a routine script checks the server and notifies you if something is wrong:

```
ssh server "systemctl is-active --quiet nginx || echo NGINX_DOWN"
```

A simple example for *monitoring* in one dump. It can be connected to a pager (for example ntfy, email) so you know earlier.

## Know the Limits of SSH Automation

SSH is a single-machine unit of work. For many servers at once (hundreds) and deterministic *state* management, you need a tool like **Ansible** that uses SSH as transport but adds parallel execution, role separation, and consistency. For 2-5 servers, SSH scripts + cron are enough; above that, consider configuration tooling.

## Closing

Scripts, cron, and CI/CD turn SSH from a manual tool into an automated backbone: hands-off deployment, nightly backups, and notifications when something goes wrong. This combination is the foundation of modern DevOps work.

**Next in the curriculum:** when servers grow in number, it is time to learn [jump hosts and ProxyJump for multi-server infrastructure](/en/blog/jump-host-infrastruktur-multi-server/).

## References

- `ssh(1)` man page (section on running remote commands).
- Ansible documentation, docs.ansible.com (SSH as transport, parallel execution).
- GitHub Actions documentation, docs.github.com/actions (storing secrets and deployment).
- `cron(8)` and `crontab(5)` man pages (scheduling).
- SSH, The Secure Shell: The Definitive Guide, O'Reilly Media (automation and scripting).
