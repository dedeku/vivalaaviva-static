import express from 'express'
import payload from 'payload'
import { buildConfig } from 'payload'
import { mongooseAdapter } from '@payloadcms/db-mongodb'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { fileURLToPath } from 'url'

// Collections
import { BlogPosts } from '../payload/collections/BlogPosts.js'
import { Courses } from '../payload/collections/Courses.js'
import { FAQItems } from '../payload/collections/FAQItems.js'
import { Testimonials } from '../payload/collections/Testimonials.js'
import { SiteSettings } from '../payload/collections/SiteSettings.js'
import { Media } from '../payload/collections/Media.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

let isInitialized = false
let app: express.Application | null = null

const config = buildConfig({
  serverURL: process.env.PAYLOAD_API_URL || process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000',
  admin: {
    disable: true, // Admin panel disabled - headless CMS mode
  },
  collections: [
    BlogPosts,
    Courses,
    FAQItems,
    Testimonials,
    Media,
    {
      slug: 'users',
      auth: true,
      fields: [{ name: 'name', type: 'text', required: true }],
    },
  ],
  globals: [SiteSettings],
  typescript: {
    outputFile: path.resolve(__dirname, '../payload/payload-types.ts'),
  },
  db: mongooseAdapter({
    url: process.env.MONGODB_URI || 'mongodb://localhost:27017/vivalaaviva',
  }),
  editor: lexicalEditor({}),
  secret: process.env.PAYLOAD_SECRET || 'your-secret-key-change-this',
})

const initPayload = async () => {
  if (isInitialized && app) {
    return app
  }

  app = express()

  // Enable CORS for React app
  app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*')
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization')
    if (req.method === 'OPTIONS') {
      return res.sendStatus(200)
    }
    next()
  })

  await payload.init({
    config,
    secret: process.env.PAYLOAD_SECRET || 'your-secret-key-change-this',
    express: app,
    local: false,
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

  isInitialized = true
  return app
}

// Vercel serverless function handler
export default async (req: any, res: any) => {
  const app = await initPayload()
  return app(req, res)
}

