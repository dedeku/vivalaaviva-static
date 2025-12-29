import express from 'express'
import payload from 'payload'
import dotenv from 'dotenv'
import { buildConfig } from 'payload'
import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { fileURLToPath } from 'url'

// Collections
import { BlogPosts } from './collections/BlogPosts.js'
import { Courses } from './collections/Courses.js'
import { FAQItems } from './collections/FAQItems.js'
import { Testimonials } from './collections/Testimonials.js'
import { SiteSettings } from './collections/SiteSettings.js'
import { Media } from './collections/Media.js'

dotenv.config({ path: '../.env.local' })

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = process.env.PORT || 3000

// Enable CORS for React app  
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
})

const config = buildConfig({
  serverURL: process.env.PAYLOAD_API_URL || 'http://localhost:3000',
  admin: {
    user: 'users',
    meta: {
      titleSuffix: '- Viva La Aviva CMS',
      favicon: '/favicon.ico',
      ogImage: '/og-image.jpg',
    },
  },
  collections: [
    BlogPosts,
    Courses,
    FAQItems,
    Testimonials,
    Media,
    // Users collection for admin authentication
    {
      slug: 'users',
      auth: true,
      admin: {
        useAsTitle: 'email',
      },
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
        },
      ],
    },
  ],
  globals: [
    SiteSettings,
  ],
  typescript: {
    outputFile: path.resolve(__dirname, 'payload-types.ts'),
  },
  db: mongooseAdapter({
    url: process.env.MONGODB_URI || 'mongodb://localhost:27017/vivalaaviva',
  }),
  editor: lexicalEditor({}),
  secret: process.env.PAYLOAD_SECRET || 'your-secret-key-change-this',
})

// Initialize Payload
const start = async () => {
  try {
    await payload.init({
      config,
      express: app,
      onInit: async (payload) => {
        payload.logger.info(`Payload initialized successfully`)
        payload.logger.info(`Admin URL: ${payload.getAdminURL()}`)
        payload.logger.info(`API URL: ${payload.getAPIURL()}`)
      },
    })

  // Custom REST API endpoints
  app.get('/api/blog-posts', async (req, res) => {
    try {
      const result = await payload.find({
        collection: 'blog-posts',
        sort: '-publishedAt',
        limit: req.query.limit ? parseInt(req.query.limit as string) : 100,
      })
      res.json(result)
    } catch (error) {
      console.error('Error fetching blog posts:', error)
      res.status(500).json({ error: 'Failed to fetch blog posts' })
    }
  })

  app.get('/api/blog-posts/:slug', async (req, res) => {
    try {
      const result = await payload.find({
        collection: 'blog-posts',
        where: {
          slug: {
            equals: req.params.slug,
          },
        },
      })
      
      if (result.docs.length === 0) {
        return res.status(404).json({ error: 'Blog post not found' })
      }
      
      res.json(result.docs[0])
    } catch (error) {
      console.error('Error fetching blog post:', error)
      res.status(500).json({ error: 'Failed to fetch blog post' })
    }
  })

  app.get('/api/testimonials', async (req, res) => {
    try {
      const result = await payload.find({
        collection: 'testimonials',
        sort: 'order',
      })
      res.json(result)
    } catch (error) {
      console.error('Error fetching testimonials:', error)
      res.status(500).json({ error: 'Failed to fetch testimonials' })
    }
  })

  app.get('/api/faq-items', async (req, res) => {
    try {
      const result = await payload.find({
        collection: 'faq-items',
        sort: 'order',
      })
      res.json(result)
    } catch (error) {
      console.error('Error fetching FAQ items:', error)
      res.status(500).json({ error: 'Failed to fetch FAQ items' })
    }
  })

  // Redirect root to admin
  app.get('/', (req, res) => {
    res.redirect('/admin')
  })

  app.listen(PORT, () => {
    console.log(`\n✅ Server listening on port ${PORT}`)
    console.log(`📦 Admin panel: http://localhost:${PORT}/admin`)
    console.log(`🔌 Custom API: http://localhost:${PORT}/api/blog-posts\n`)
  })
  } catch (error) {
    console.error('❌ Error starting server:', error)
    process.exit(1)
  }
}

start()
