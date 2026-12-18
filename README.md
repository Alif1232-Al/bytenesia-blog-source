# TechRadar - Afrizal AB

> Tech untuk Semua - Menginspirasi masyarakat melalui teknologi

Blog pribadi yang membahas tips, tutorial, dan wawasan teknologi. Dibangun dengan Astro, Tailwind CSS, dan di-host di homelab sendiri.

## Tech Stack

- **Framework**: Astro (Static Site Generator)
- **Styling**: Tailwind CSS
- **CMS**: Decap CMS (Git-based)
- **Search**: Pagefind (Client-side)
- **Deployment**: Self-hosted di Homelab
- **Domain**: techradar.afrizalab.my.id

## Fitur

- Dark mode toggle
- Responsive design (mobile-first)
- SEO optimized (meta tags, Open Graph, sitemap)
- RSS Feed
- Client-side search dengan Pagefind
- Admin panel dengan Decap CMS
- Category filtering
- Tag-based navigation

## Kategori

- **Tech Tips** - Tips & trik sehari-hari
- **Homelab** - Bangun server sendiri
- **Security** - Keamanan siber & privasi
- **Networking** - Jaringan & infrastruktur
- **Lifestyle** - Produktivitas & gaya hidup
- **AI** - Artificial Intelligence

## Development

```bash
# Install dependencies
npm install

# Development server
npm run dev

# Build untuk production
npm run build

# Preview production build
npm run preview
```

## Deployment

Blog ini di-deploy ke homelab server menggunakan Docker atau direct deployment.

### Docker

```bash
docker build -t techradar .
docker run -p 8080:80 techradar
```

### Manual

```bash
npm run build
# Copy folder dist/ ke web server
```

## License

MIT
