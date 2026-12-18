---
title: "Complete Guide to n8n: Free Self-Hosted Automation Tool for Beginners"
description: "Discover how to install and use n8n, a free self-hosted automation platform that connects apps and streamlines tasks without coding."
date: 2026-09-09
category: "Homelab"
tags: ["n8n", "automation", "selfhosted", "docker", "homelab", "workflow"]
image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop"
author: "M Arif Fathurahman"
originalSlug: "n8n-panduan-lengkap"
translatedAt: "2026-09-27"
sourceHash: "2cdc59cd928b9dfb"
series: "homelab-dari-nol"
seriesOrder: 8
---

## What is n8n?

n8n (pronounced "n-eight-n") is an open-source **workflow automation** platform that lets you automate tasks between applications without coding. Imagine Zapier or IFTTT, but self-hosted, free, and far more powerful.

With n8n, you can connect 400+ applications and build complex automations with just drag-and-drop.

## Why n8n?

| Feature | n8n | Zapier | IFTTT |
|---|---|---|---|
| **Price** | Free (self-hosted) | $20+/month | $3.50+/month |
| **Self-hosted** | ✅ | ❌ | ❌ |
| **Custom Code** | ✅ JavaScript/Python | ❌ | ❌ |
| **Integrations** | 400+ | 5000+ | 700+ |
| **Complex Workflow** | ✅ Advanced | ⚠️ Limited | ❌ Basic |
| **Data Privacy** | ✅ Full control | ❌ Cloud | ❌ Cloud |

## Installing n8n on CasaOS

If you already have CasaOS, installing n8n is very easy:

### Method 1: Via Docker (Recommended)

```bash
# Run n8n with Docker
docker run -d \
  --name n8n \
  -p 5678:5678 \
  -v n8n_data:/home/node/.n8n \
  -e N8N_BASIC_AUTH_ACTIVE=true \
  -e N8N_BASIC_AUTH_USER=admin \
  -e N8N_BASIC_AUTH_PASSWORD=your-password \
  n8nio/n8n
```

### Method 2: Via CasaOS App Store

1. Open the CasaOS dashboard
2. Click App Store
3. Search for "n8n"
4. Click Install
5. Wait until it finishes

### Method 3: Via Docker Compose (Advanced)

```yaml
version: '3'
services:
  n8n:
    image: n8nio/n8n
    ports:
      - "5678:5678"
    environment:
      - N8N_BASIC_AUTH_ACTIVE=true
      - N8N_BASIC_AUTH_USER=admin
      - N8N_BASIC_AUTH_PASSWORD=your-secure-password
      - GENERIC_TIMEZONE=Asia/Jakarta
    volumes:
      - n8n_data:/home/node/.n8n
    restart: unless-stopped

volumes:
  n8n_data:
```

## Example Workflows for Homelab

### 1. Telegram Notification When Price Drops

```
[HTTP Request] → [Function] → [Telegram]
     ↓               ↓            ↓
Check price     Compare       Send message
from API        with threshold
```

### 2. Automatic Backup to Cloud

```
[Cron Trigger] → [SSH Command] → [Google Drive]
     ↓                ↓               ↓
Every night at   Pull backup     Upload to
2 AM             file            Drive
```

### 3. Server Monitoring + Alert

```
[Cron] → [HTTP Request] → [IF] → [Telegram/WhatsApp]
  ↓           ↓              ↓          ↓
Every 5    Check server   Status?    Send notification
minutes    API            OK/Failed
```

## Real-World Use Case Examples

### Use Case 1: Auto-Reply WhatsApp

When a message arrives in WhatsApp Business, n8n can:
1. Receive the message via webhook
2. Analyze the message with AI (OpenAI/Claude)
3. Send an automatic reply

### Use Case 2: Automatic Invoices

When a customer pays:
1. The payment gateway sends a webhook to n8n
2. n8n generates a PDF invoice automatically
3. Send the invoice via email
4. Update the customer database
5. Send a notification to Telegram

### Use Case 3: Social Media Scheduler

1. Upload content to n8n
2. n8n schedules posts to:
   - Instagram
   - Twitter/X
   - Facebook
   - TikTok
3. Everything is automated according to schedule

## Integration with Our Server

n8n can be integrated with all services on the yukikatherina server:

| Service | Integration |
|---|---|
| **WishlistMe** | New transaction notifications |
| **Nextcloud** | Auto-backup files |
| **Telegram Bot** | Alerts & notifications |
| **Uptime Kuma** | Health check workflow |
| **PostgreSQL** | Automated queries & reports |

### Example: Auto-notification from WishlistMe to Telegram

```javascript
// n8n Function Node
const data = $input.first().json;
const message = `
💰 New Transaction!
Type: ${data.type}
Amount: Rp ${data.amount.toLocaleString('id-ID')}
Category: ${data.category}
Date: ${data.date}
`.trim();

return [{ json: { message } }];
```

## Tips & Tricks

### 1. Use Credential Store
Do not store API keys directly in the workflow. Use n8n's built-in Credential Store.

### 2. Error Handling
Always add an error handler to every workflow:
```javascript
// Error Workflow
if ($input.first().json.error) {
  // Send error notification
  // Log error to database
}
```

### 3. Monitoring
Monitor execution history in the n8n dashboard to debug failed workflows.

### 4. Backup
Back up the `n8n_data` volume regularly:
```bash
docker exec n8n n8n export:workflow --all --output=/tmp/backup.json
docker cp n8n:/tmp/backup.json ./n8n-backup-$(date +%Y%m%d).json
```

## FAQ

**Q: Is n8n safe for sensitive data?**  
A: Yes, because it is self-hosted, the data stays on your server. No data is sent to a third-party cloud.

**Q: How much RAM is required?**  
A: Minimum 256MB, recommended 512MB for complex workflows.

**Q: Can it integrate with WhatsApp?**  
A: Yes, via the WhatsApp Business API or Baileys (unofficial).

**Q: Is coding required?**  
A: Not required, but you can use JavaScript/Python for complex logic.

## Conclusion

n8n is a powerful automation tool that is free and can be self-hosted. It is suitable for:
- Developers who need flexible automation
- Businesses that want automation without paying for Zapier
- Homelab enthusiasts who want smart automation

Start with simple workflows, then expand as needed. Most importantly: your data stays safe on your own server.
