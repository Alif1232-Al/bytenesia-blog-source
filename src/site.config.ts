export const siteConfig = {
  name: 'ByteNesia',
  author: 'Alif Afriza',
  description: 'Sumber informasi teknologi yang independen, kritis, dan berpihak pada kepentingan pengguna.',
  url: 'https://bytenesia.web.id',
  social: {
    github: 'https://github.com/Alif1232-Al',
    instagram: 'https://instagram.com/bytenesia.afrizalab',
    whatsapp: '6285177824235',
    email: 'halo@bytenesia.web.id',
  },
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Blog', href: '/blog' },
    { label: 'Series', href: '/series' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
  adsense: {
    client: 'ca-pub-3982921345836295',
    // Slot IDs dibuat di dashboard AdSense (Iklan > Unit iklan).
    // Kosongkan kalau unitnya belum dibuat: AdSlot tidak akan render apa pun,
    // jadi tidak ada kotak kosong atau layout bergeser.
    slots: {
      aboveFold: '',
      inArticle: '',
      belowArticle: '',
    } as Record<string, string>,
  },
  categories: [
    { name: 'Tech Tips', slug: 'tech-tips', emoji: '💻' },
    { name: 'Homelab', slug: 'homelab', emoji: '🖥️' },
    { name: 'Security', slug: 'security', emoji: '🔒' },
    { name: 'Networking', slug: 'networking', emoji: '🌐' },
    { name: 'Lifestyle', slug: 'lifestyle', emoji: '🚀' },
    { name: 'AI', slug: 'ai', emoji: '🤖' },
  ],
};
