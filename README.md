# Lavenia House Landing Page

Landing page premium untuk bisnis properti **Lavenia House** menggunakan **Next.js App Router**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, dan **Lucide React**. Project ini dirancang untuk tampil modern, futuristik, mobile friendly, cepat, dan siap dipresentasikan ke client maupun investor.

## Fitur

- Landing page properti lengkap dengan banyak konten
- Tema futuristik premium dengan glassmorphism, gradient, dan soft glow
- Filter properti di frontend
- Section hero, about, properti, keunggulan, galeri, testimoni, FAQ, kontak, dan footer
- Halaman `/admin-preview` untuk preview UI dashboard client
- SEO metadata, Open Graph, `sitemap.xml`, dan `robots.txt`
- Optimasi gambar menggunakan `next/image`
- Siap deploy ke Vercel

## 1. Install Dependency

```bash
npm install
```

## 2. Menjalankan Local Development

```bash
npm run dev
```

Setelah itu buka [http://localhost:3000](http://localhost:3000).

## 3. Build Production

```bash
npm run build
```

## 4. Deploy ke Vercel

1. Push project ini ke repository GitHub Anda.
2. Login ke [Vercel](https://vercel.com/).
3. Import repository GitHub tersebut.
4. Gunakan pengaturan default Next.js.
5. Klik deploy.

Project ini sudah menggunakan struktur App Router standar dan compatible untuk deployment di Vercel.

## 5. Push ke GitHub Repository Target

```bash
git init
git remote add origin https://github.com/mrafiisaansori/laveniahouse.git
git add .
git commit -m "Initial landing page for Lavenia House"
git branch -M main
git push -u origin main
```

## Struktur Project

```text
app/
  admin-preview/page.tsx
  globals.css
  icon.svg
  layout.tsx
  page.tsx
  robots.ts
  sitemap.ts
components/
  About.tsx
  Advantages.tsx
  AnimatedCard.tsx
  BuyingSteps.tsx
  Contact.tsx
  FAQ.tsx
  Footer.tsx
  Gallery.tsx
  Hero.tsx
  Navbar.tsx
  PromoSection.tsx
  PropertyCard.tsx
  PropertySection.tsx
  SectionHeading.tsx
  Testimonials.tsx
data/
  faqs.ts
  gallery.ts
  properties.ts
  site.ts
  testimonials.ts
lib/
  utils.ts
```

## Catatan

- Data yang digunakan masih berupa sample lokal dan mudah diganti ke API atau CMS di tahap berikutnya.
- Halaman `/admin-preview` saat ini adalah **preview UI**, belum menggunakan autentikasi atau backend.
- Beberapa image menggunakan URL remote untuk kebutuhan presentasi visual.
