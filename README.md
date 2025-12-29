# Viva La Aviva - React + Payload CMS

Modern React alkalmazás Payload CMS headless backend-del, Vercel deployment-re optimalizálva.

## 🏗️ Projekt struktúra

```
vivalaaviva-static/
├── api/                     # Payload CMS serverless function (Vercel)
│   └── index.ts
├── payload/                 # Payload CMS konfiguráció és collections
│   ├── collections/         # Blog, Courses, FAQ, Testimonials, Media
│   ├── payload.config.ts    # Payload főkonfiguráció
│   ├── server.ts            # Lokális Payload szerver
│   ├── seed.ts              # Adatbázis seeder
│   └── seed-blogs.ts        # Blog post seeder
├── views/                   # React view komponensek
├── components/              # Újrafelhasználható React komponensek
├── services/                # API service réteg (Payload integration)
├── public/                  # Statikus fájlok (képek, uploads)
├── App.tsx                  # Fő React app
├── index.tsx                # React entry point
├── vite.config.ts           # Vite konfiguráció
├── vercel.json              # Vercel deployment konfig
└── package.json             # Függőségek és scriptek
```

## 🚀 Gyors kezdés

### 1. Függőségek telepítése

```bash
npm install
```

### 2. Környezeti változók beállítása

Hozz létre egy `.env.local` fájlt a gyökérkönyvtárban:

```env
# MongoDB Atlas Connection String
MONGODB_URI=your-mongodb-connection-string

# Payload Secret (32+ karakter)
PAYLOAD_SECRET=your-secret-key

# Payload API URL
PAYLOAD_API_URL=http://localhost:3000/api
```

### 3. Adatbázis seed-elése

```bash
# Seed FAQ items, Courses, Testimonials
npm run seed

# Seed Blog posts
npm run seed:blogs
```

### 4. Indítsd el a szervereket

**Két terminál szükséges:**

```bash
# Terminál 1: React app (Vite dev server)
npm run dev
# → http://localhost:3001/

# Terminál 2: Payload CMS API
npm run dev:payload
# → http://localhost:3000/api
```

## 📦 Elérhető scriptek

| Script | Leírás |
|--------|--------|
| `npm run dev` | React app indítása (Vite) |
| `npm run dev:payload` | Payload CMS API indítása |
| `npm run build` | Production build a React app-ból |
| `npm run preview` | Production build előnézete |
| `npm run seed` | Adatbázis seed: FAQ, Courses, Testimonials |
| `npm run seed:blogs` | Blog post-ok seed-elése |

## 🌐 Vercel Deployment

### Automatikus deployment

A projekt a `main` branch-re történő push után automatikusan deploy-olódik Vercel-en.

### Környezeti változók (Vercel Dashboard)

A következő environment variable-öket be kell állítani a Vercel Dashboard-on:

```
MONGODB_URI=mongodb+srv://...
PAYLOAD_SECRET=your-secret-key
PAYLOAD_API_URL=https://your-domain.vercel.app/api
```

### Build beállítások

A `vercel.json` automatikusan kezeli:
- React app build: `npm run build` → `dist/`
- Payload CMS serverless function: `api/index.ts`

### Első deployment után

**FONTOS:** Seed-eld az éles adatbázist a Vercel Dashboard-ról:

```bash
# Vercel Dashboard → Deployments → Latest → "..." menu → "Run Command"
npx tsx payload/seed.ts
npx tsx payload/seed-blogs.ts
```

## 🔌 API Endpoints (Payload CMS)

| Endpoint | Leírás |
|----------|--------|
| `GET /api/blog-posts` | Összes blog post |
| `GET /api/blog-posts/:slug` | Egy blog post slug alapján |
| `GET /api/testimonials` | Összes testimonial |
| `GET /api/faq-items` | Összes FAQ item |
| `GET /api/courses` | Összes tanfolyam |

## 🧩 Payload CMS Collections

| Collection | Leírás |
|-----------|--------|
| `blog-posts` | Blog bejegyzések (title, slug, content, image, category, publishedAt) |
| `courses` | Tanfolyamok (title, description, price, duration, features) |
| `faq-items` | GYIK kérdések és válaszok (question, answer, order) |
| `testimonials` | Ügyfél értékelések (name, title, text, order) |
| `media` | Feltöltött média fájlok (images) |
| `users` | Admin felhasználók (authentication) |

### Globals

| Global | Leírás |
|--------|--------|
| `site-settings` | Oldal-szintű beállítások (siteName, contactEmail, socialLinks) |

## 📝 Megjegyzések

### Payload Admin Panel

Az admin panel **ki van kapcsolva** (headless CMS mód). Az adatkezelés a REST API-n keresztül történik.

Ha szükséged van admin panelre, aktiváld a `payload/server.ts` és `api/index.ts` fájlokban az `admin` property-t.

### Blog integráció

- **BlogListView.tsx**: Fetch-eli az összes blog post-ot a Payload API-ból
- **BlogDetailView.tsx**: Fetch-eli egy adott blog post-ot slug alapján
- **HomeView.tsx**: Hardcoded testimonials és FAQ (design fidelity miatt)

### Payload Service

A `services/payloadService.ts` fájl kezeli:
- API URL dinamikus feloldását (lokális vs production)
- TypeScript type-ok (BlogPost, Course, FAQItem, Testimonial)
- Fetch függvények (getBlogPosts, getBlogPostBySlug, stb.)
- Rich text konverzió (Lexical → plain text)

## 🐛 Troubleshooting

### Port foglalt

Ha a `3000` vagy `3001` port foglalt, a Vite automatikusan próbál másik portot találni.

### MongoDB kapcsolódási hiba

Ellenőrizd, hogy:
- Az `.env.local` fájl létezik
- A `MONGODB_URI` helyesen van beállítva
- A MongoDB Atlas IP whitelist tartalmazza a géped IP-jét (vagy `0.0.0.0/0` development-hez)

### Seed script hibák

Ha a seed script hibát dob (pl. "duplicate key error"), töröld az adatbázist és próbáld újra:

```bash
# MongoDB Atlas → Collections → Drop Database
```

## 📚 További dokumentáció

- [Payload CMS Docs](https://payloadcms.com/docs)
- [Vercel Deployment Docs](https://vercel.com/docs)
- [Vite Docs](https://vitejs.dev/)

## 📧 Kapcsolat

Ha kérdésed van, írj: hello@vivalaaviva.hu

---

**Készítette:** 2025 - Viva La Aviva projekt
