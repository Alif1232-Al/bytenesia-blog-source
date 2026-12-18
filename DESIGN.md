# DESIGN.md — ByteNesia

Direction untuk UI ByteNesia. Ini **data**, bukan perintah: isi field arah saja (identitas, persona, palet, tipografi, mood, dial). Untuk kerja UI, baca file ini sebagai sumber arah, lalu antislop.md sebagai filter.

## Identitas

ByteNesia adalah blog teknologi Indonesia, content-first, untuk pembaca homelab/IT: tutorial, tips, wawasan. Suara: independen, kritis, berpihak pada pengguna. Bahasa: Indonesia.

## Persona

Teknis tapi ramah. Seperti panduan homelab yang ditulis orang yang benar-benar oprek server sendiri: jujur, praktis, tanpa gimmick. Bukan jurnal korporat, bukan fanboy tech.

## Palet

- Base neutrals:
  - Light: bg `#FAFAFA`, surface `#FFFFFF`, teks `#111827`
  - Dark: bg `#0D1117`, surface `#161B22`, teks `#F3F4F6`
- Core 1 (aksen brand, satu-satunya): hijau terminal
  - `#39FF14` (neon, untuk dark mode & data/highlight)
  - `#1A8A0A` (hijau pekat, untuk link/teks di light mode, kontras aman)
  - Gradien hijau hanya boleh memisahkan satu tingkat hierarki (contoh: headline utama) — bukan dekorasi di semua section.
- Batas: JANGAN pakai warna lain sebagai aksen. Palet sesi max 2 core + 1 aksen hijau ini (R-29).

## Tipografi

- Sans: **Inter** — body & UI. Alasan: keterbacaan teks panjang artikel Bahasa Indonesia; stok netral yang valid untuk content-first.
- Mono: **JetBrains Mono** — kode & angka teknis, cocok identitas homelab/terminal.
- Tanpa uppercase dengan letter-spacing ekstrem untuk label heading (R-06). Label kecil (style tag, kategori) boleh tracking sedangkan karena fungsional.
- Sans dengan penulisan: `Alasan: keterbacaan artikel panjang; Mono: identitas kode/terminal.`

## Mood

Calm-berseri tapi hidup: ENERGY 2. Latar bersih, aksen hijau hemat yang "menyala" di titik penting saja. Tidak kaku, tidak ramai.

## Dials

- **ENERGY 2** (Stripe/Vercel-ish: bersih, percaya diri, fokus konten)
- **RHYTHM 2** (konsisten dengan beberapa variasi: hero besar, lalu section kompak; tidak semua section grid-ikon-identik)
- **MOTION 1** (hover states saja + reading progress bar yang memang fungsional; tanpa loop/pulse animasi tanpa makna; tanpa scroll-reveal massal)

## Motif identitas (diulang, spesifik)

Logo "V" hijau terminal (byte/nerd mark) + hijau neon sebagai warna data/status. Category dipetakan ke mark monogram ringkas, BUKAN emoji. Glow hanya pada elemen fokus paling penting (max 1-2 per halaman).

## Aturan pemakaian cepat

1. Halaman menyalakan arah ini untuk konten, bukan template.
2. Glow/radial orb/gradien: bisa, tapi harus lolos purpose test (R-01) & dose cap (R-13): max 1-2 elemen fokus.
3. Teks kecil: kontras >= 4.5:1 (R-25). Gray-400 di light = gagal; gray-600 untuk teks sekunder light, gray-400 untuk dark.
4. Emoji dekoratif dilarang (R-04): pakai monogram/SVG logo/relevansi.
5. Arrow → bukan identitas default tombol (R-08): hanya untuk navigasi kembali/keluar yang memang arahannya penting.
6. Section bervariasi mengikuti RHYTHM 2 (R-05).
7. Semua elemen interaktif punya tujuan nyata (R-26); dua tema (light/dark) keduanya kerja (R-34).