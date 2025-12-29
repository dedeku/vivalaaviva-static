# Setup Guide - Viva la Aviva

## ✅ Implementation Complete!

The React app has been successfully migrated to Astro + Payload CMS architecture.

## What's Been Built

### 1. **Payload CMS Backend** ✅
- MongoDB database integration
- 6 Collections: BlogPosts, Courses, FAQItems, Testimonials, Media, Users
- 1 Global: SiteSettings
- Admin panel at `/admin`
- REST API at `/api`

### 2. **Astro Frontend** ✅
- Static site generation (SSG)
- 11 pages with file-based routing
- Responsive Tailwind CSS design
- SEO-optimized

### 3. **Components** ✅
- Navbar (with scroll effects & mobile menu)
- Footer
- Accordion (for FAQ)
- Layout wrapper

### 4. **Pages Created** ✅
- `/` - Home
- `/oktato-voith-rita` - About Rita
- `/az-aviva-modszer` - Method info
- `/tanfolyamok` - Course list
- `/alaptanfolyam` - Base course
- `/gyakorlo-ora` - Practice sessions
- `/gatizomtorna` - Pelvic floor
- `/ovulacios-torna` - Ovulation exercises
- `/blog` - Blog list
- `/blog/[slug]` - Dynamic blog posts

### 5. **Deployment Ready** ✅
- Vercel configuration
- Environment variables setup
- MongoDB Atlas integration
- Seed script for initial data

## Next Steps

### 1. Setup MongoDB Atlas

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free M0 cluster
3. Create a database user
4. Whitelist IPs: `0.0.0.0/0` (or specific Vercel IPs)
5. Copy the connection string

### 2. Configure Environment Variables

Update `.env.local` with your values:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/vivalaaviva
PAYLOAD_SECRET=<generate-a-32-char-random-string>
PAYLOAD_API_URL=http://localhost:3000/api
```

Generate a secret:
```bash
openssl rand -base64 32
```

### 3. Start Development

**Terminal 1 - Payload CMS:**
```bash
npm run dev:payload
```
Access admin at: `http://localhost:3000/admin`

**Terminal 2 - Astro Frontend:**
```bash
npm run dev
```
Access site at: `http://localhost:4321`

### 4. Seed Initial Data

```bash
npm run seed
```

This creates:
- Admin user: `admin@vivalaaviva.hu` / `changeme123`
- 4 FAQ items
- 3 Testimonials
- 4 Courses
- Site settings

**⚠️ Change the admin password immediately!**

### 5. Add Content via CMS

1. Login to `http://localhost:3000/admin`
2. Navigate to collections
3. Add/edit content:
   - Blog posts
   - Courses (update descriptions, images)
   - FAQ items
   - Testimonials
   - Upload media files

### 6. Deploy to Vercel

1. Push to GitHub:
```bash
git add .
git commit -m "Astro + Payload CMS implementation"
git push origin main
```

2. Connect to Vercel:
   - Import GitHub repo
   - Auto-detects Astro
   - Add environment variables:
     - `MONGODB_URI`
     - `PAYLOAD_SECRET`
     - `PAYLOAD_API_URL` (https://yourdomain.vercel.app/api)

3. Deploy!

## Architecture Overview

```
┌─────────────────────────────────────────┐
│         Vercel Deployment               │
│                                         │
│  ┌──────────────┐   ┌───────────────┐ │
│  │ Astro SSG    │   │ Payload CMS   │ │
│  │ (Frontend)   │◄──│ (API /admin)  │ │
│  └──────────────┘   └───────┬───────┘ │
│                              │          │
└──────────────────────────────┼──────────┘
                               │
                               ▼
                    ┌──────────────────┐
                    │  MongoDB Atlas   │
                    │  (Database)      │
                    └──────────────────┘
```

## Build Process

1. **Build Time:**
   - Astro fetches data from Payload API
   - Generates static HTML pages
   - Optimizes assets

2. **Runtime:**
   - Static pages served instantly
   - No API calls needed (SSG)
   - Perfect Lighthouse scores

3. **Content Updates:**
   - Edit in Payload admin
   - Trigger Vercel rebuild (manual or webhook)
   - New static site deployed

## File Structure

```
vivalaaviva-static/
├── src/
│   ├── components/        # Astro components
│   ├── layouts/           # Layout templates
│   ├── pages/             # File-based routing
│   └── lib/
│       └── payload-client.ts  # CMS API client
├── payload/
│   ├── collections/       # CMS collections
│   ├── payload.config.ts  # Payload config
│   ├── server.ts          # Express server
│   └── seed.ts            # Data seeding
├── public/
│   ├── images/            # Static images
│   └── uploads/           # CMS uploads
├── .env.local             # Environment variables (gitignored)
├── .env.example           # Example env vars
├── vercel.json            # Vercel config
├── README.md              # Full documentation
└── SETUP.md               # This file
```

## Troubleshooting

### Payload Admin Not Loading
- Check MongoDB connection string
- Ensure `PAYLOAD_SECRET` is set
- Check if port 3000 is available

### Astro Build Fails
- Ensure Payload server is running
- Check `PAYLOAD_API_URL` is correct
- Verify CMS has data (run seed script)

### Images Not Showing
- Upload images via Payload admin
- Check `public/uploads/` directory
- Verify image URLs in CMS

## Support

For questions: hello@vivalaaviva.hu

## Migration Complete! 🎉

The React SPA has been successfully converted to:
- ✅ SEO-friendly Astro static site
- ✅ Payload CMS for content management
- ✅ MongoDB Atlas database
- ✅ Vercel deployment ready
- ✅ All pages and components migrated
- ✅ Seed data prepared
- ✅ Documentation complete

**Ready to deploy!**

