import { getSlug, isPublished } from './posts';

export type SeriesDef = {
  id: string;
  slug: string;
  title: string;
  titleEn: string;
  description: string;
  descriptionEn: string;
  totalParts: number;
  parts: { slug: string; order: number }[];
};

export const SERIES: SeriesDef[] = [
  {
    id: 'keamanan-jaringan-dari-nol',
    slug: 'keamanan-jaringan',
    title: 'Keamanan Jaringan dari Nol',
    titleEn: 'Network Security from Scratch',
    description:
      'Kurikulum keamanan jaringan dari fondasi sampai pertahanan nyata. Dimulai dari CIA Triad, lalu protokol, analisis paket, sampai firewall, segmentasi, dan IDS/IPS.',
    descriptionEn:
      'A network security curriculum that goes from foundations to real defense. Starting with the CIA Triad, then protocols, packet analysis, through to firewalls, segmentation, and IDS/IPS.',
    totalParts: 10,
    parts: [
      { slug: 'dasar-keamanan-jaringan-cia-triad', order: 1 },
      { slug: 'tcp-ip-dasar-keamanan-port-protokol', order: 2 },
      { slug: 'wireshark-analisis-paket-pemula', order: 3 },
      { slug: 'arp-spoofing-man-in-the-middle', order: 4 },
      { slug: 'serangan-ddos-dos-mitigasi', order: 5 },
      { slug: 'firewall-jenis-konfigurasi-dasar', order: 6 },
      { slug: 'vlan-segmentasi-keamanan-jaringan', order: 7 },
      { slug: 'ids-ips-deteksi-pencegahan-intrusi', order: 8 },
      { slug: 'encripsi-jaringan-tls-ipsec-vpn', order: 9 },
      { slug: 'keamanan-wifi-wpa2-wpa3-8021x', order: 10 },
    ],
  },
  {
    id: 'ssh-dari-nol',
    slug: 'ssh',
    title: 'SSH dari Nol',
    titleEn: 'SSH from Scratch',
    description:
      'Kurikulum SSH dari nol sampai mahir. Dari konsep protokol dan setup server, autentikasi kunci, hardening, tunneling, sampai otomasi deploy dan internals protokol.',
    descriptionEn:
      'An SSH curriculum from zero to mastery. From protocol concepts and server setup, key authentication, hardening, and tunneling, through to deployment automation and protocol internals.',
    totalParts: 10,
    parts: [
      { slug: 'pengantar-ssh-protokol-secure-shell', order: 1 },
      { slug: 'setup-server-openssh-pertama', order: 2 },
      { slug: 'autentikasi-kunci-publik-ssh-keygen', order: 3 },
      { slug: 'hardening-sshd-config-amankan-server', order: 4 },
      { slug: 'ssh-tunneling-port-forwarding', order: 5 },
      { slug: 'file-transfer-scp-sftp-rsync', order: 6 },
      { slug: 'ssh-config-dan-ssh-agent', order: 7 },
      { slug: 'automasi-deploy-ssh-script-cicd', order: 8 },
      { slug: 'jump-host-infrastruktur-multi-server', order: 9 },
      { slug: 'di-dalam-protokol-ssh-advance', order: 10 },
    ],
  },
  {
    id: 'jaringan-dari-nol',
    slug: 'jaringan',
    title: 'Jaringan dari Nol',
    titleEn: 'Networking from Scratch',
    description:
      'Fondasi jaringan untuk yang baru mulai: mengapa belajar jaringan, subnetting tanpa kalkulator, cara kerja DNS, hingga infrastruktur enterprise dan jalur sertifikasi.',
    descriptionEn:
      'Networking foundations for beginners: why learn networking, subnetting without a calculator, how DNS works, through to enterprise infrastructure and certification paths.',
    totalParts: 7,
    parts: [
      { slug: 'mengapa-belajar-jaringan-untuk-memahami-hacking', order: 1 },
      { slug: 'subnetting-manual-tanpa-kalkulator', order: 2 },
      { slug: 'mengenal-dns-cara-kerja', order: 3 },
      { slug: 'jaringan-enterprise-infrastruktur-gedung', order: 4 },
      { slug: 'port-switch-terbuka-hacker-keamanan-cisco', order: 5 },
      { slug: 'jenjang-sertifikasi-jaringan-cisco-juniper-mikrotik', order: 6 },
      { slug: 'ccna-unpam-srwe-ensa-cara-daftar', order: 7 },
    ],
  },
  {
    id: 'ai-dari-nol',
    slug: 'ai',
    title: 'AI dari Nol',
    titleEn: 'AI from Scratch',
    description:
      'Kenalan praktis dengan AI: cara kerja AI dalam hidup sehari-hari, tools gratis yang berguna, sampai agent AI dan fine-tuning model sendiri.',
    descriptionEn:
      'A practical introduction to AI: how it works in everyday life, genuinely useful free tools, through to AI agents and fine-tuning your own model.',
    totalParts: 5,
    parts: [
      { slug: 'ai-dalam-kehidupan-sehari-hari', order: 1 },
      { slug: 'ai-gratis-2026-tools-terbaik', order: 2 },
      { slug: 'ai-agents-2026', order: 3 },
      { slug: 'hermes-agent-ai-assistant-viral', order: 4 },
      { slug: 'fine-tuning-model-ai-mandiri', order: 5 },
    ],
  },
  {
    id: 'homelab-dari-nol',
    slug: 'homelab',
    title: 'Homelab dari Nol',
    titleEn: 'Homelab from Scratch',
    description:
      'Seri tutorial membangun homelab sendiri di rumah. Mulai dari memahami konsep dasar, memilih hardware, membangun jaringan, sampai menjalankan layanan self-hosted.',
    descriptionEn:
      'A tutorial series for building your own home lab. From understanding the basics and choosing hardware to wiring the network and running self-hosted services.',
    totalParts: 12,
    parts: [
      { slug: 'memulai-homelab-panduan-lengkap', order: 1 },
      { slug: 'beli-server-kantor-barebone-murah-homelab', order: 2 },
      { slug: 'android-bekas-jadi-web-server', order: 3 },
      { slug: 'topologi-jaringan-homelab-lengkap', order: 4 },
      { slug: 'synology-nas-panduan-setup', order: 5 },
      { slug: 'cloudflare-tunnel-setup-lengkap', order: 6 },
      { slug: 'self-hosted-analytics-umami', order: 7 },
      { slug: 'n8n-panduan-lengkap', order: 8 },
      { slug: 'backup-restore-homelab', order: 9 },
      { slug: 'monitoring-server-grafana-prometheus', order: 10 },
      { slug: 'hardening-security-homelab', order: 11 },
      { slug: 'proxmox-ve-virtualisasi-homelab', order: 12 },
    ],
  },
];

export function getSeriesById(id: string): SeriesDef | undefined {
  return SERIES.find((s) => s.id === id);
}

export function getSeriesBySlug(slug: string): SeriesDef | undefined {
  return SERIES.find((s) => s.slug === slug);
}

export function seriesHref(series: SeriesDef, lang: 'id' | 'en' = 'id'): string {
  return lang === 'en' ? `/en/series/${series.slug}` : `/series/${series.slug}`;
}

export type SeriesNav = {
  title: string;
  url: string;
  currentOrder?: number;
  total: number;
  prev: { slug: string; title: string } | null;
  next: { slug: string; title: string } | null;
};

export function buildSeriesNav(
  seriesId: string | undefined,
  currentSlug: string,
  posts: any[],
  lang: 'id' | 'en' = 'id'
): SeriesNav | null {
  const series = seriesId ? getSeriesById(seriesId) : undefined;
  if (!series) return null;

  const bySlug = new Map(posts.map((p) => [getSlug(p), p]));
  const items = series.parts
    .map((part) => {
      const post = bySlug.get(part.slug);
      if (!post || !isPublished(post)) return null;
      return { slug: part.slug, title: post.frontmatter.title, order: part.order };
    })
    .filter((x): x is { slug: string; title: string; order: number } => x !== null)
    .sort((a, b) => a.order - b.order);

  const idx = items.findIndex((it) => it.slug === currentSlug);
  if (idx < 0) return null;

  return {
    title: lang === 'en' ? series.titleEn : series.title,
    url: seriesHref(series, lang),
    currentOrder: items[idx].order,
    total: items.length,
    prev: idx > 0 ? { slug: items[idx - 1].slug, title: items[idx - 1].title } : null,
    next: idx < items.length - 1 ? { slug: items[idx + 1].slug, title: items[idx + 1].title } : null,
  };
}

