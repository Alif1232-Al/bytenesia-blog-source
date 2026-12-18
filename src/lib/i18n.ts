export type Lang = 'id' | 'en';

export const messages: Record<Lang, Record<string, string>> = {
  id: {
    'back-to-blog': 'Kembali ke Blog',
    'back-to-series': 'Kembali ke Series {title}',
    'share': 'Bagikan',
    'share-article': 'Bagikan artikel ini',
    'copy-link': 'Salin Link',
    'copy-code': 'Salin kode',
    'copied': 'Tersalin!',
    'author': 'Penulis',
    'author-bio': 'Menulis tentang jaringan, homelab, dan keamanan siber di ByteNesia.',
    'about-author': 'Tentang penulis',
    'min-read': '{n} menit baca',
    'updated': 'Diperbarui {date}',
    'toc': 'Daftar Isi',
    'breadcrumb': 'Navigasi path',
    'read-next': 'Baca berikutnya',
    'written-by': 'Ditulis oleh',
    'related': 'Artikel Terkait',
    'prev': 'Sebelumnya',
    'next': 'Selanjutnya',
    'part-of': 'Bagian {n} dari {total}',
    'discussion': 'Diskusi & Komentar',
    'newsletter-title': 'Tetap Update dengan ByteNesia',
    'newsletter-text': 'Dapatkan tips tech terbaru langsung di inbox kamu. Gratis, tanpa spam.',
    'newsletter-placeholder': 'email@kamu.com',
    'newsletter-label': 'Alamat email kamu',
    'newsletter-success': 'Terima kasih sudah subscribe!',
    'newsletter-error': 'Gagal subscribe. Coba lagi ya.',
    'categories': 'Kategori',
    'pages': 'Pages',
    'more': 'Lainnya',
    'made-with': 'Dibuat dengan',
    'by': 'oleh',
    'search-placeholder': 'Cari artikel...',
    'search-empty': 'Tidak ditemukan hasil.',
    'search-label': 'Cari di blog',
    'search-results-label': 'Hasil pencarian',
    'toggle-theme': 'Ganti tema terang atau gelap',
    'open-menu': 'Buka menu navigasi',
    'close-menu': 'Tutup menu navigasi',
    'contrib-badge': 'Open for Contributors',
    'contrib-title': 'Ide kamu layak dibaca {highlight} orang.',
    'contrib-desc': 'ByteNesia dibangun untuk semua orang. Kalau kamu punya pengalaman, tutorial, atau opini tentang teknologi, {highlight} tulis dan bagikan {highlight} lewat sini. Nama kamu akan tercantum sebagai kontributor.',
    'contrib-mail': 'Kirim via Email',
    'contrib-instagram': 'Chat Instagram',
    'contrib-note': 'Tulis apa saja: review tools, tutorial homelab, tips security, atau cerita pengalaman tech kamu.',
  },
  en: {
    'back-to-blog': 'Back to Blog',
    'back-to-series': 'Back to Series {title}',
    'share': 'Share',
    'share-article': 'Share this article',
    'copy-link': 'Copy Link',
    'copy-code': 'Copy code',
    'copied': 'Copied!',
    'author': 'Author',
    'author-bio': 'Writing about networking, homelab, and cybersecurity on ByteNesia.',
    'about-author': 'About the author',
    'min-read': '{n} min read',
    'updated': 'Updated {date}',
    'toc': 'Table of Contents',
    'breadcrumb': 'Breadcrumb',
    'read-next': 'Read next',
    'written-by': 'Written by',
    'related': 'Related Articles',
    'prev': 'Previous',
    'next': 'Next',
    'part-of': 'Part {n} of {total}',
    'discussion': 'Discussion & Comments',
    'newsletter-title': 'Stay Updated with ByteNesia',
    'newsletter-text': 'Get the latest tech tips straight to your inbox. Free, no spam.',
    'newsletter-placeholder': 'you@email.com',
    'newsletter-label': 'Your email address',
    'newsletter-success': 'Thanks for subscribing!',
    'newsletter-error': 'Subscription failed. Please try again.',
    'categories': 'Categories',
    'pages': 'Pages',
    'more': 'More',
    'made-with': 'Made with',
    'by': 'by',
    'search-placeholder': 'Search articles...',
    'search-empty': 'No results found.',
    'search-label': 'Search the blog',
    'search-results-label': 'Search results',
    'toggle-theme': 'Switch between light and dark theme',
    'open-menu': 'Open navigation menu',
    'close-menu': 'Close navigation menu',
    'contrib-badge': 'Open for Contributors',
    'contrib-title': 'Your ideas deserve to be read by {highlight} people.',
    'contrib-desc': 'ByteNesia is built for everyone. If you have experience, tutorials, or opinions about technology, {highlight} write and share them {highlight} here. Your name will be credited as a contributor.',
    'contrib-mail': 'Send via Email',
    'contrib-instagram': 'Chat on Instagram',
    'contrib-note': 'Write anything: tool reviews, homelab tutorials, security tips, or your tech stories.',
  },
};

export function t(lang: Lang, key: string, vars?: Record<string, string | number>): string {
  let s = messages[lang][key] ?? messages.id[key] ?? key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      s = s.replace(`{${k}}`, String(v));
    }
  }
  return s;
}

// Hanya route yang benar-benar tidak punya pasangan EN yang ikut di sini.
// /privacy, /terms, dan /cookies sudah punya versi EN, jadi HARUS ikut di-prefix.
const SHARED_ONLY = new Set(['/about', '/contact', '/rss.xml', '/sitemap-index.xml', '/404']);
const SHARED_PREFIX = /^\/tags\//;

function normalizePath(path: string): string {
  const trimmed = path.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

export function hasTranslation(path: string): boolean {
  const clean = normalizePath(path);
  return !SHARED_ONLY.has(clean) && !SHARED_PREFIX.test(clean);
}

export function prefix(lang: Lang, path: string): string {
  if (lang === 'id') return path;
  if (path === '/') return '/en';
  if (!hasTranslation(path)) return path;
  return `/en${path}`;
}

// Setiap bahasa punya feed sendiri, jadi prefix() tidak bisa dipakai di sini:
// /rss.xml ada di SHARED_ONLY dan prefix('en', ...) akan mengembalikan /rss.xml (feed ID).
export function rssHref(lang: Lang): string {
  return lang === 'en' ? '/en/rss.xml' : '/rss.xml';
}

export function localeOf(lang: Lang): string {
  return lang === 'en' ? 'en-US' : 'id-ID';
}

// siteConfig.nav menyimpan label English sebagai netral; teks yang tampil di header
// diterjemahkan di sini supaya situs Indonesia tidak punya menu English.
const NAV_LABELS: Record<Lang, Record<string, string>> = {
  id: { '/': 'Home', '/blog': 'Blog', '/series': 'Series', '/about': 'Tentang', '/contact': 'Kontak' },
  en: { '/': 'Home', '/blog': 'Blog', '/series': 'Series', '/about': 'About', '/contact': 'Contact' },
};

export function navLabel(lang: Lang, href: string): string {
  return NAV_LABELS[lang][href] ?? href;
}

export function alternatePaths(lang: Lang, pathname: string): { id: string; en: string } {
  if (lang === 'en') {
    const id = pathname === '/en' ? '/' : pathname.replace(/^\/en/, '');
    return { id, en: pathname };
  }
  const en = pathname === '/' ? '/en' : `/en${pathname}`;
  return { id: pathname, en };
}

export interface LangProps {
  lang?: Lang;
}