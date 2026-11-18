# Portfolio review — silvesterwali.my.id

**Tanggal audit:** 18 November 2026  
**Scope:** homepage, projects, about, experience, services, contact/CTA, SEO, performance, print resume  
**Status:** perubahan sudah diimplementasikan di repo. Metrik utama sudah diisi; sisa verifikasi ada di bagian 4.

---

## 0. Ringkasan

- Kartu proyek: **8 → 6**, dengan format **Problem → Solution → Outcome**, status **Live / Internal / NDA**, badge tech, dan link yang jelas.
- About: dari 4 kalimat generik menjadi 4 kalimat yang menyebut jenis klien, stack, proyek nyata, dan nilai kerja — dengan metrik yang sudah diisi (30+ staff).
- Experience: 6 posisi sekarang punya label **Full-time / Contract / Freelance**, tanggal format konsisten, dan bullet pencapaian (bukan daftar tanggung jawab).
- Services: 4 layanan tetap ada, masing-masing dapat 1 baris **Outcome**.
- CTA: **Hire me** muncul di hero, header, contact section, dan footer; email + LinkedIn + GitHub + résumé.
- SEO: typo **“Indondia” dihapus**, title/description/OG image/favicon/manifest dibereskan, schema Person diperbarui.
- Performa: gambar remote 1–6 MB diganti WebP lokal 14–114 KB, responsive `srcset`, Brotli/gzip, cache immutable.
- **Tidak ada Java / Spring Boot** yang ditambahkan.

**Lighthouse (local production preview, 18 Nov 2026 — setelah update package):**

| Form factor | Performance | Accessibility |     SEO |
| ----------- | ----------: | ------------: | ------: |
| Mobile      |   **88–89** |       **100** | **100** |
| Desktop     |      **99** |       **100** | **100** |

Catatan: angka ini dari `node .output/server/index.mjs` dengan kompresi aktif, dirata-ratakan dari beberapa run. Mobile turun tipis dari 90–91 ke 88–89 setelah update Nuxt 4.6 / Nuxt UI 4.12; desktop tetap 99. Setelah deploy, jalankan Lighthouse lagi pada URL produksi.

---

## 1. Perubahan per section (before → after)

### 1.1 Hero

|              | Before                                                                 | After                                                                                             |
| ------------ | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Headline     | `Full Stack Web Developer`                                             | `Full-Stack Developer · Available worldwide`                                                      |
| Deskripsi    | Generic: “7+ years … Passionate about clean code, responsive design …” | Konkret: 7+ tahun, TypeScript/PHP, Nuxt/Vue/React/Next.js, Laravel/Node, PostgreSQL/MySQL/MongoDB |
| Availability | Tidak ada                                                              | Badge “Open to full-time and contract roles”                                                      |
| CTA          | Tidak ada                                                              | **Hire me** (mailto), **View projects** (#projects), **Résumé** (/print-resume)                   |
| Foto         | Remote JPG ~486 KB                                                     | WebP lokal 42 KB + varian 600/800 px, `fetchpriority="high"`, `width/height` eksplisit            |
| Alt text     | “Silvester Wali - Full Stack Web Developer”                            | “Portrait of Silvester Wali, full-stack developer”                                                |

### 1.2 About

**Before** — 4 kalimat generik, tanpa bukti:

> “Self-taught Full Stack Developer with 7+ years of hands-on experience building scalable, production-ready web applications… Proven track record of collaborating with cross-functional teams to deliver high-quality software on time.”

**After** — 4 kalimat, menyebut klien/industri, stack, proyek nyata, dan cara kerja:

> “I'm a full-stack developer with 7+ years of experience building production web applications for hospitality, education, and retail clients, working remotely with teams anywhere. I work mainly in TypeScript (Nuxt, Vue, React/Next.js) and PHP/Laravel, with PostgreSQL, MySQL, and MongoDB on the data side. Selected work includes a Laravel/PostgreSQL booking platform for Luxbali Travel and a Nuxt-based school management system used by 30+ staff — projects where the brief was less about a website and more about replacing manual, error-prone workflows. I'm the developer teams call when they need one person to own a feature from schema to deployment, and to flag a bad idea before it becomes rework.”

Tambahan:

- 3 proof stats: **7+ years**, **3 industries**, **2 core stacks**.
- Link: Email, LinkedIn, GitHub, Résumé.
- Skills dirapikan: `Nuxt.js` → `Nuxt`, `React.js` → `React`, `Vue.js` → `Vue`, `Express.js` → `Express`, `Golang` → `Go`.

### 1.3 Projects

**Before:**

- 8 kartu: Sardine, Le Bleu, Travel Chingu, Sopan Sumba, E-commerce Baiko, Luxbali, Dashboard Education, SaaS Landing.
- Deskripsi generik: “A restaurant website for Sardine Seminyak, built with Nuxt.js and Tailwind CSS.”
- Tidak ada problem/solution/outcome, tidak ada status, tidak ada link GitHub/walkthrough.
- Screenshot remote PNG 1–6 MB.
- Proyek demo (dashboard, SaaS landing) bercampur dengan proyek klien.

**After:**

- 6 kartu prioritas: **Luxbali Travel**, **School Management System**, **Internal Operations Apps (PT Saka Agung Abadi)**, **Baiko**, **Sardine Seminyak**, **Sopan Sumba**.
- Setiap kartu: **Problem**, **Solution**, **Outcome**, tech badges, status, role/year, link.
- Status: **Live** atau **Internal / NDA**.
- Proyek internal memakai cover redacted yang jelas berlabel NDA + tombol **Request walkthrough**.
- Proyek demo yang tidak memperkuat kredibilitas dihapus dari grid utama.
- Screenshot live diganti WebP lokal + `srcset` 600/800/1200 px.

**Yang dihapus dari grid utama:** Le Bleu by K Club, Travel Chingu, Dashboard Education Courses UI, SaaS Landing Pages. Kalau mau, ini bisa jadi section “Labs / Experiments” terpisah — jangan dicampur dengan client work.

### 1.4 Experience

**Before:**

- Tanggal tidak konsisten: `September 1, 2019`, `February 28, 2022`, `February 10, 2025`.
- Tidak ada label employment type, sehingga overlap PT Saka Agung (2019–2022) + Bali Culinary (2021–2022) + Luxbali (2025–sekarang) + Jangkar (2025) + K-Club (2026–sekarang) terlihat seperti salah input.
- Bullet masih tanggung jawab: “Collaborated with cross-functional teams…”, “Participated in code reviews…”.

**After:**

- Label eksplisit: **Full-time**, **Contract**, **Freelance**; “Current role” untuk yang masih berjalan.
- Tanggal disimpan ISO (`2019-09`) dan diformat konsisten `Sep 2019 – Feb 2022`.
- Bullet diubah ke pencapaian, dengan angka/placeholder.
- Overlap sekarang terbaca sebagai keputusan karier, bukan error data.
- Tech stack dinormalisasi: `Nuxt`, `Next.js`, `React`, `Go`, `Amazon S3`, `Amazon CloudFront`.

Contoh before → after:

> **Before:** “Developed and maintained web applications using PHP, JQuery, and Bootstrap for internal users.”  
> **After:** “Built and maintained internal PHP, jQuery, and Bootstrap applications used by 200 staff.”

> **Before:** “Collaborated with cross-functional teams to define, design, and ship new features.”  
> **After:** “Shipped full-stack features across Next.js/React and Laravel for a catalog of 100+ products.”

### 1.5 Services

**Before:** 4 kartu, hanya deskripsi generik.

**After:** 4 layanan yang sama + 1 baris **Outcome**:

| Service                   | Outcome                                                                                 |
| ------------------------- | --------------------------------------------------------------------------------------- |
| Frontend Development      | You get Core Web Vitals in the green and a UI your team can extend without a rewrite.   |
| Backend Development       | You get documented endpoints, migrations, and a codebase another developer can pick up. |
| Full-Stack Development    | You get fewer handoff gaps, one point of accountability, and a single deploy pipeline.  |
| Freelance Web Development | You get a clear scope, weekly demos, and a launch date you can plan around.             |

### 1.6 Contact & CTA

**Before:**

- Hero tanpa CTA.
- Header hanya ikon LinkedIn/GitHub/print.
- Footer hanya 1 ikon GitHub.
- Tidak ada section kontak yang jelas.

**After:**

- **Hero:** Hire me / View projects / Résumé.
- **Header:** tombol **Hire me** + LinkedIn + GitHub + Résumé.
- **Contact section** (`#contact`): email, LinkedIn, GitHub, résumé, dan kalimat “Send the role, the stack, and the timeline.”
- **Footer:** Hire me + email + LinkedIn + GitHub + Résumé + status “Available for full-time & contract roles”.
- Semua email CTA memakai `mailto:` dengan subject “Full-stack role — let's talk”.
- Skip-to-content link ditambahkan untuk keyboard/screen reader.

### 1.7 SEO & technical

| Item             | Before                                                    | After                                                                                          |
| ---------------- | --------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| OG title         | `Full Stack Web Developer Bali,Indondia - Silvester Wali` | `Silvester Wali — Full-Stack Developer`                                                        |
| Title tag        | Duplikat: `… - Silvester Wali \| Silvester Wali`          | `Full-Stack Developer — TypeScript & PHP \| Silvester Wali`                                    |
| Meta description | 6+ years, `Vue.js`, `Nuxt.js`                             | 7+ years, TypeScript, Nuxt/Vue/React/Next.js, PHP/Laravel                                      |
| OG image         | Remote foto, bukan kartu 1200×630                         | `https://silvesterwali.my.id/og/og-image.jpg` (1200×630, lokal)                                |
| Twitter image    | Typo URL (`…sISO…`)                                       | URL yang sama dengan OG image                                                                  |
| Canonical        | Otomatis                                                  | Otomatis + konsisten                                                                           |
| Favicon          | `apple-touch-icon` memakai SVG                            | ICO + 16/32 PNG + apple-touch-icon PNG + manifest                                              |
| Manifest         | `name` dan `short_name` kosong                            | Nama, deskripsi, start_url, theme_color, lang                                                  |
| Schema           | Person + deskripsi generik                                | Person + jobTitle, worksFor, knowsAbout, OfferCatalog, sameAs                                  |
| Heading          | `h1` di dalam `h1`, section `h3`                          | 1 `h1`, section `h2`, card `h3`                                                                |
| Sitemap          | Statis + `/print-resume`                                  | Generated, `/print-resume` di-exclude                                                          |
| Resume           | Title kosong                                              | `Résumé — Full-Stack Developer`, `noindex, nofollow`                                           |
| Images           | Remote 1–6 MB PNG                                         | WebP lokal 14–114 KB, `srcset`, `width/height`, lazy loading                                   |
| Compression      | Tidak ada                                                 | Brotli/gzip via `nitro.compressPublicAssets`                                                   |
| Cache            | Default                                                   | `immutable` 1 tahun untuk `/_nuxt`, `/hero`, `/projects`, `/companies`, `/certificates`, `/og` |

### 1.8 Consistency

| Before                                     | After                                                                |
| ------------------------------------------ | -------------------------------------------------------------------- |
| `Nuxt.js`, `Nextjs`, `FreeCodeCamp`        | `Nuxt`, `Next.js`, `freeCodeCamp`                                    |
| `Denpasar` di resume, `Jimbaran` di schema | `Indonesia · Remote / relocation`; schema hanya `addressCountry: ID` |
| `September 1, 2019`                        | `Sep 2019`                                                           |
| `Jul 16, 2022`                             | `Jul 2022`                                                           |
| `Bit And Stack`                            | `Bit & Stack`                                                        |
| Section “Company”                          | “Ventures & community” dengan role yang jelas                        |

---

## 2. Draft copy (English, public)

### 2.1 About (final)

> I'm a full-stack developer with 7+ years of experience building production web applications for hospitality, education, and retail clients, working remotely with teams anywhere. I work mainly in TypeScript (Nuxt, Vue, React/Next.js) and PHP/Laravel, with PostgreSQL, MySQL, and MongoDB on the data side. Selected work includes a Laravel/PostgreSQL booking platform for Luxbali Travel and a Nuxt-based school management system used by 30+ staff — projects where the brief was less about a website and more about replacing manual, error-prone workflows. I'm the developer teams call when they need one person to own a feature from schema to deployment, and to flag a bad idea before it becomes rework.

**Proof stats:** 7+ years shipping production software · 3 industries: hospitality, education, retail · 2 core stacks: TypeScript & PHP.

### 2.2 Services (final)

**Frontend Development**  
Accessible, fast interfaces in Nuxt, Vue, and React/Next.js, built on a reusable component system instead of one-off pages.  
**Outcome:** You get Core Web Vitals in the green and a UI your team can extend without a rewrite.

**Backend Development**  
APIs, data models, and admin tools in Laravel or Node.js, backed by PostgreSQL, MySQL, or MongoDB.  
**Outcome:** You get documented endpoints, migrations, and a codebase another developer can pick up.

**Full-Stack Development**  
One developer from database schema to deployed UI, so front end and back end ship on the same schedule.  
**Outcome:** You get fewer handoff gaps, one point of accountability, and a single deploy pipeline.

**Freelance Web Development**  
Fixed-scope projects for small teams and agencies: scoping, build, launch, and a handover you can actually use.  
**Outcome:** You get a clear scope, weekly demos, and a launch date you can plan around.

### 2.3 Projects (6 cards)

#### 1) Luxbali Travel

- **Tagline:** Booking platform for a Bali holiday operator
- **Problem:** Luxbali needed one place to present holiday packages and take reservations online instead of handling every enquiry by hand.
- **Solution:** Built the Nuxt front end and integrated a Laravel/PostgreSQL back end for package content, bookings, and payment.
- **Outcome:** Online booking and payment flow live at luxbali.net, replacing manual enquiry handling.
- **Tech:** Nuxt · Tailwind CSS · Laravel · PostgreSQL · Nitro
- **Status/Link:** Live · https://luxbali.net — **catatan: 502 saat audit, perbaiki sebelum deploy.**

#### 2) School Management System

- **Tagline:** Custom operations system for Bali Culinary Pastry School
- **Problem:** The school needed one system to manage day-to-day operations instead of scattered tools.
- **Solution:** Built a Nuxt admin system that consolidated day-to-day school operations into one interface for staff.
- **Outcome:** Used by 30+ staff; saved 10+ admin hours per week.
- **Tech:** Nuxt · Tailwind CSS · Express · MongoDB · GraphQL
- **Status/Link:** Internal / NDA · Request walkthrough

#### 3) Internal Operations Apps

- **Tagline:** PHP tools for a cement distribution company
- **Problem:** PT Saka Agung Abadi needed custom internal tools for daily operations.
- **Solution:** Built and maintained PHP, jQuery, and Bootstrap applications on MySQL, then optimised the slowest screens for daily use.
- **Outcome:** Used by 200+ staff for 2.5 years.
- **Tech:** PHP · jQuery · Bootstrap · MySQL
- **Status/Link:** Internal / NDA · Request walkthrough

#### 4) Baiko

- **Tagline:** Online grocery storefront with a Laravel API
- **Problem:** Baiko needed a storefront for repeat grocery shopping and a Laravel API behind it.
- **Solution:** Built the storefront in Next.js with Shadcn UI and Tailwind CSS, backed by a Laravel REST API and MySQL.
- **Outcome:** Live at baiko.id — 1,000+ orders per month.
- **Tech:** Next.js · React · Shadcn UI · Tailwind CSS · Laravel · MySQL · REST API
- **Status/Link:** Live · https://baiko.id

#### 5) Sardine Seminyak

- **Tagline:** Image-heavy restaurant site built for speed
- **Problem:** Sardine needed an image-heavy site for menus, events, and private dining that still loaded fast on mobile.
- **Solution:** Built a Nuxt front end with a Drizzle-backed content layer and Amazon S3 media, using responsive images throughout.
- **Outcome:** Live at sardineseminyak.com — Lighthouse performance 95/100 on desktop.
- **Tech:** Nuxt · Tailwind CSS · Drizzle ORM · Amazon S3
- **Status/Link:** Live · https://www.sardineseminyak.com

#### 6) Sopan Sumba

- **Tagline:** Low-maintenance site for a Sumba-based nonprofit
- **Problem:** A small nonprofit needed an affordable, low-maintenance site to publish programmes and activity updates.
- **Solution:** Built a Nuxt/Nitro site with SQLite and Drizzle ORM, deployed on a low-cost stack the team can maintain.
- **Outcome:** Live at sopan-sumba.or.id — runs on a low-cost Nuxt/Nitro stack the team maintains without a developer.
- **Tech:** Nuxt · Nitro · SQLite · Drizzle ORM · Tailwind CSS
- **Status/Link:** Live · https://sopan-sumba.or.id

---

## 3. Data metrik final

Angka yang sudah dikonfirmasi dan dipakai di halaman:

| Lokasi         | Metrik final                            | Catatan                                                                             |
| -------------- | --------------------------------------- | ----------------------------------------------------------------------------------- |
| About + School | **30+ staff**, **10+ admin hours/week** | Konsisten di About, proyek, dan experience.                                         |
| Luxbali        | Booking/payment flow live               | Angka **10+ bookings/bulan dihapus** karena terlalu kecil untuk dijadikan headline. |
| PT Saka Agung  | **200+ staff**, **2.5 years**           | Angka paling menonjol; pastikan bisa dijelaskan kalau ditanya.                      |
| Baiko          | **1,000+ orders/month**                 | Bukan SKU, bukan repeat rate.                                                       |
| Sardine        | **Lighthouse 95/100 (desktop)**         | CWV bukan persentase; jangan tulis “95% CWV”.                                       |
| Sopan Sumba    | Low-cost Nuxt/Nitro stack               | Angka **500 visitors/bulan dihapus** karena terlalu kecil.                          |
| K-Club         | **Lighthouse 95/100 (desktop)**         | Sebutkan desktop; mobile bisa berbeda.                                              |
| Jangkar        | **Catalog of 100+ products**            | Lebih jelas daripada “100+ products” tanpa konteks.                                 |
| s.p Digital    | **Lighthouse 72 → 95**                  | Metrik terbaik: ada baseline + hasil.                                               |
| PT Saka Agung  | **Page load time -40%**                 | Sebutkan metriknya, bukan “performance” generik.                                    |

**Yang sengaja dihapus:** `10+ bookings/month`, `500 visitors/month`, dan `95% Core Web Vitals` — dua yang pertama terlalu kecil, yang terakhir salah unit.

---

## 4. Klaim yang perlu dikonfirmasi

**Sudah dikonfirmasi:** 200+ staff, 1,000+ orders/month, dan 95 = Lighthouse (desktop).

1. **Stack School Management System.** Data lama punya konflik: bullet experience menyebut “Nuxt.js and Laravel”, tetapi field `stack` berisi `Express · MongoDB · GraphQL`. Saya memakai field `stack` (Nuxt/Express/MongoDB/GraphQL). Konfirmasi mana yang benar; kalau Laravel, ganti badge dan bullet.
2. **Stack K-Club Group.** Data lama menyertakan `Next.js` dan `Express`, sementara kartu proyek Le Bleu/Sardine memakai Nuxt. Saya menyelaraskan K-Club ke `Nuxt · Vue · Laravel · Tailwind · S3 · CloudFront · Node.js · Nginx`. Kalau Next.js memang dipakai, tambahkan kembali.
3. **Employment type.** Saya memberi label: PT Saka Agung **Full-time**, Bali Culinary **Contract**, s.p Digital **Full-time**, Luxbali **Freelance**, Jangkar **Full-time**, K-Club **Full-time**. Konfirmasi Bali Culinary (Contract) dan Jangkar (Full-time) — ini yang membuat overlap terlihat wajar.
4. **Luxbali.net 502.** Saat audit (17 Nov 2026), `https://luxbali.net` mengembalikan **HTTP 502** dari Cloudflare. Kartu proyek tetap menautkannya. Perbaiki server atau ganti link sebelum deploy.
5. **“2.5 years” PT Saka Agung.** Dihitung dari Sep 2019–Feb 2022. Benar secara tanggal; pastikan bukan pembulatan yang salah.
6. **K-Club masih current?** `endDate: null` untuk K-Club dan Luxbali. Kalau sudah berakhir, isi tanggalnya.
7. **Screenshot internal.** Saya tidak punya akses ke screenshot asli sistem internal. Cover yang sekarang adalah **redacted preview** buatan, bukan screenshot palsu. Ganti dengan screenshot asli yang diblur/redact saat tersedia.
8. **Email.** `silvesterlhwali123@gmail.com` terlihat kurang profesional untuk portofolio. Pertimbangkan `hello@silvesterwali.my.id` (butuh setup email forwarding).
9. **Bit & Stack.** Saya ubah menjadi “Core team · Web developer” dan “Freelance web development team…”. Konfirmasi title-nya.
10. **Stat “3 industries”.** Hospitality (Luxbali, Sardine, K-Club), education (Bali Culinary), retail (Baiko). PT Saka Agung adalah distribusi semen — tidak dihitung. Ini konsisten.

---

## 5. Checklist teknis

### SEO

- [x] Typo `Indondia` → `Indonesia` di OG title
- [x] Title tag tidak lagi duplikat (`… | Silvester Wali` sekali)
- [x] Meta description 7+ years, JS & PHP, ada CTA “Open to full-time and contract roles”
- [x] OG image 1200×630 lokal (`/og/og-image.jpg`), ada `og:image:alt`
- [x] Twitter card `summary_large_image` + image yang sama
- [x] Canonical URL otomatis
- [x] Favicon ICO + 16/32 PNG + apple-touch-icon PNG
- [x] `site.webmanifest` terisi (name, short_name, start_url, theme_color, lang)
- [x] Schema `Person` + `worksFor` + `knowsAbout` + `OfferCatalog` + `sameAs`
- [x] Sitemap generated, `/print-resume` di-exclude
- [x] `robots.txt` valid, sitemap tercantum
- [x] Heading hierarchy: 1 `h1`, section `h2`, card `h3`
- [ ] Cek OG image di [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) setelah deploy
- [ ] Submit `https://silvesterwali.my.id/sitemap.xml` di Google Search Console
- [ ] Cek rich results di [Schema Markup Validator](https://validator.schema.org/)
- [ ] Ganti email Gmail dengan email domain (opsional, tapi disarankan)

### Responsif

- [x] Tidak ada horizontal overflow di 390 px (dicek via CDP: `scrollWidth = 390`)
- [x] Project grid 1 kolom di mobile, 2 kolom di desktop
- [x] CTA hero wrap dengan rapi
- [x] Header mobile punya menu + Hire me
- [x] Contact section dan footer tetap terbaca di 390 px
- [ ] Tes di iPhone Safari dan Android Chrome asli
- [ ] Tes di 320 px (small phone)
- [ ] Tes landscape mobile

### Performance

- [ ] Lighthouse mobile **≥90** (saat ini 88–89 setelah update package; desktop 99)
- [x] Accessibility **100**, SEO **100**
- [x] CLS **0**
- [x] Screenshot proyek WebP lokal + `srcset`; cover NDA memakai SVG lokal
- [x] Hero image `fetchpriority="high"`, `width/height` eksplisit
- [x] Brotli/gzip aktif (`nitro.compressPublicAssets`)
- [x] Cache immutable untuk aset statis
- [x] Font Public Sans di-self-host lewat `@nuxt/fonts`
- [ ] Jalankan Lighthouse pada URL produksi setelah deploy
- [ ] Cek GTM/analytics tidak menurunkan skor di production
- [ ] Pertimbangkan menghapus `nuxt-gtag` kalau analytics tidak dipakai

### CTA

- [x] Hero: Hire me / View projects / Résumé
- [x] Header: Hire me + LinkedIn + GitHub + Résumé
- [x] Contact section: Email / LinkedIn / GitHub / Résumé
- [x] Footer: Hire me (email) + LinkedIn + GitHub + Résumé
- [x] Semua email CTA memakai subject yang sudah di-encode
- [x] Semua link eksternal `target="_blank"` + `rel="noopener noreferrer"`
- [ ] Klik manual semua CTA (mailto, LinkedIn, GitHub, résumé)
- [ ] Perbaiki Luxbali 502 sebelum deploy
- [ ] Pastikan email domain bisa menerima pesan (kalau ganti)

### Content & credibility

- [x] Isi metrik yang sebelumnya ditandai `[ISI DATA]` (30+ staff, 200+ staff, 1,000+ orders/month, Lighthouse 95/100)
- [ ] Konfirmasi stack School Management System
- [ ] Konfirmasi stack K-Club
- [ ] Konfirmasi employment type Bali Culinary & Jangkar
- [ ] Konfirmasi K-Club/Luxbali masih current
- [ ] Ganti cover NDA dengan screenshot asli yang diblur (kalau ada)
- [ ] Tambah link GitHub kalau ada repo yang bisa dipublikasikan
- [ ] Pastikan tidak ada klaim “passionate about clean code” tanpa bukti
- [x] Cek ulang semua angka setelah diisi (konsisten antar section)

### Deployment

- [ ] `pnpm run test` (lint + format + typecheck) hijau
- [ ] `pnpm run build` hijau
- [ ] Deploy ke hosting produksi
- [ ] Cek `https://silvesterwali.my.id/robots.txt` dan `/sitemap.xml`
- [ ] Cek OG image via LinkedIn/Facebook/Twitter
- [ ] Jalankan Lighthouse production (mobile + desktop)
- [ ] Monitor error 404/500 setelah deploy

---

## 6. File yang berubah

**Pages & layout**

- `app/pages/index.vue` — SEO, urutan section, anchor, CTA
- `app/app.vue` — header nav, Hire me, footer CTA, skip link, schema, meta
- `app/pages/print-resume.vue` — achievement bullets, employment type, format tanggal, noindex
- `app/pages/promo/portofolio-ukm.vue` — normalisasi `Vue / Nuxt`

**Components**

- `app/components/Hero.vue`
- `app/components/About.vue`
- `app/components/Projects.vue`
- `app/components/ProjectCard.vue`
- `app/components/WorkingExperience.vue`
- `app/components/Offer.vue`
- `app/components/SectionTitle.vue`
- `app/components/Team.vue`
- `app/components/Certificates.vue`
- `app/components/ContactCTA.vue` (baru)

**Data & types**

- `app/composables/info.ts`
- `app/composables/project.ts`
- `app/composables/working-experience.ts`
- `app/composables/certificate.ts`
- `app/types/project.ts`
- `app/types/working-experience.ts`
- `app/utils/date.ts` (baru)

**Config & assets**

- `nuxt.config.ts` — compression, cache, sitemap exclude, site description
- `app/assets/css/main.css` — smooth scroll, focus, reduced motion
- `public/site.webmanifest`
- `public/og/og-image.jpg`
- `public/hero/silvester-wali*.webp`
- `public/projects/*` — 4 screenshot WebP + 2 redacted SVG
- `public/companies/*` — 6 logo WebP
- `public/certificates/*` — 2 certificate WebP
- `public/android-chrome-*.png`, `apple-touch-icon.png`, `favicon-*.png` — dioptimasi

---

## 7. Catatan akhir

Perubahan terbesar bukan di tampilan, tapi di **cara klaim dibuat**: dari “saya membuat website” menjadi “masalah apa, solusi apa, hasilnya apa”. Recruiter/hiring manager bisa melihat peran, keputusan teknis, dan dampak tanpa harus menghubungi Anda dulu.

Sebelum deploy, prioritaskan 4 hal ini:

1. **Siapkan bukti untuk angka 200+ staff** — angka paling menonjol; pastikan bisa dijelaskan singkat kalau ditanya.
2. **Perbaiki Luxbali 502** — link live yang mati lebih merusak daripada tidak ada link.
3. **Konfirmasi stack School & K-Club** — ini menyangkut kredibilitas teknis.
4. **Deploy, lalu audit Lighthouse production** — angka lokal 88–89 / 100 / 100; desktop 99, tapi production bisa berbeda karena GTM, CDN, dan konfigurasi hosting.
