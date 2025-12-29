# Viva la Aviva - Astro + Payload CMS

Modern, SEO-optimized website for Viva la Aviva Aviva-torna oktatás, built with Astro and Payload CMS.

## Tech Stack

- **Frontend:** Astro 4.x + Tailwind CSS (Static Site Generation)
- **CMS:** Payload CMS 3.x (Headless CMS)
- **Database:** MongoDB Atlas
- **Deployment:** Vercel

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Setup Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

Required environment variables:
- `MONGODB_URI`: Your MongoDB Atlas connection string
- `PAYLOAD_SECRET`: A random 32+ character string
- `PAYLOAD_API_URL`: API URL (http://localhost:3000/api for dev)

### 3. Start Development Servers

**Terminal 1 - Payload CMS:**
```bash
npm run dev:payload
```

This starts the Payload admin panel at `http://localhost:3000/admin`

**Terminal 2 - Astro Frontend:**
```bash
npm run dev
```

This starts the Astro dev server at `http://localhost:4321`

### 4. Seed Initial Data (Optional)

```bash
npm run seed
```

This will populate the CMS with:
- FAQ items
- Testimonials
- Courses
- Site settings

Default admin credentials after seeding:
- Email: `admin@vivalaaviva.hu`
- Password: `changeme123`

**⚠️ Change these immediately in production!**

## Project Structure

```
vivalaaviva-static/
├── src/                      # Astro frontend
│   ├── components/           # Astro components
│   │   ├── Navbar.astro
│   │   ├── Footer.astro
│   │   └── Accordion.astro
│   ├── layouts/
│   │   └── Layout.astro
│   ├── pages/                # File-based routing
│   │   ├── index.astro       # Home page
│   │   ├── oktato-voith-rita.astro
│   │   ├── az-aviva-modszer.astro
│   │   ├── tanfolyamok.astro
│   │   ├── alaptanfolyam.astro
│   │   ├── gyakorlo-ora.astro
│   │   ├── gatizomtorna.astro
│   │   ├── ovulacios-torna.astro
│   │   └── blog/
│   │       ├── index.astro
│   │       └── [slug].astro  # Dynamic blog posts
│   └── lib/
│       └── payload-client.ts # Payload API client
├── payload/                  # Payload CMS
│   ├── collections/          # CMS collections
│   │   ├── BlogPosts.ts
│   │   ├── Courses.ts
│   │   ├── FAQItems.ts
│   │   ├── Testimonials.ts
│   │   ├── Media.ts
│   │   └── SiteSettings.ts
│   ├── payload.config.ts
│   ├── server.ts
│   └── seed.ts               # Data seeding script
├── public/
│   ├── images/
│   └── uploads/              # CMS uploaded files
├── astro.config.mjs
├── tailwind.config.mjs
├── package.json
└── vercel.json
```

## Content Management

### Accessing the CMS

1. Start the Payload server: `npm run dev:payload`
2. Navigate to `http://localhost:3000/admin`
3. Log in with your credentials
4. Manage content through the admin UI

### Collections

- **Blog Posts:** Articles and blog content
- **Courses:** Course information (Alaptanfolyam, Gyakorló, Gátizom, Ovulációs)
- **FAQ Items:** Frequently asked questions
- **Testimonials:** Client testimonials and reviews
- **Media:** Uploaded images and files
- **Site Settings:** Global site configuration

## Building for Production

```bash
npm run build
```

This generates a static site in the `dist/` directory.

## Deployment to Vercel

### 1. Push to GitHub

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

### 2. Connect to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Vercel will auto-detect Astro

### 3. Configure Environment Variables

In Vercel Project Settings → Environment Variables, add:

- `MONGODB_URI`: Your MongoDB Atlas connection string
- `PAYLOAD_SECRET`: Your secret key
- `PAYLOAD_API_URL`: `https://yourdomain.vercel.app/api`

### 4. Deploy

Vercel will automatically deploy on every push to main.

## MongoDB Atlas Setup

1. Create a free account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new M0 (free) cluster
3. Create a database user
4. Whitelist Vercel IPs or use `0.0.0.0/0` (allow from anywhere)
5. Get your connection string and add it to environment variables

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Astro dev server |
| `npm run dev:payload` | Start Payload CMS server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run seed` | Seed database with initial data |
| `npm run payload:generate` | Generate TypeScript types from Payload |

## Features

- ✅ SEO-optimized static pages
- ✅ Headless CMS for content management
- ✅ Responsive design with Tailwind CSS
- ✅ Blog with dynamic routing
- ✅ Course management
- ✅ FAQ and testimonials
- ✅ Contact forms
- ✅ Fast loading times (SSG)
- ✅ Vercel deployment ready

## Support

For questions or issues, contact: hello@vivalaaviva.hu

## License

© 2025 Viva La Aviva. All rights reserved.
