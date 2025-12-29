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

const config = buildConfig({
  serverURL: process.env.PAYLOAD_API_URL || 'http://localhost:3000',
  admin: {
    user: 'users',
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
    outputFile: path.resolve(__dirname, 'payload-types.ts'),
  },
  db: mongooseAdapter({
    url: process.env.MONGODB_URI || 'mongodb://localhost:27017/vivalaaviva',
  }),
  editor: lexicalEditor({}),
  secret: process.env.PAYLOAD_SECRET || 'your-secret-key-change-this',
})

const seed = async () => {
  await payload.init({
    config,
    local: true,
  })

  console.log('Seeding blog posts...')

  const blogPosts = [
    {
      title: "Stressz, kortizol és a 'lefagyott' medence – Így mentsd meg a karácsonyt (és a hormonjaidat) Aviva szemmel",
      slug: "stressz-kortizol-medence",
      excerpt: "Volt már olyan karácsonyod, amikor december elején még idilli hóesést és családi békét vizionáltál, de szenteste a fa alatt ülve csak egyetlen dolgot éreztél: végtelen kimerültséget?",
      content: {
        root: {
          type: 'root',
          children: [
            {
              type: 'paragraph',
              children: [
                {
                  type: 'text',
                  text: 'Volt már olyan karácsonyod, amikor december elején még idilli hóesést és családi békét vizionáltál, de szenteste a fa alatt ülve csak egyetlen dolgot éreztél: végtelen kimerültséget? Ha igen, nem vagy egyedül.'
                }
              ]
            }
          ]
        }
      },
      category: 'stressz',
      publishedAt: new Date('2024-12-20'),
    },
    {
      title: "Tudományos kutatás támasztja alá az Aviva Módszert",
      slug: "tudomanyos-kutatas-aviva",
      excerpt: "Idén zárult le az a hét évig (2019-2025) tartó tudományos kutatás és azt követő publikációs munka, ami a világon először kutatta és bizonyította orvosilag is az Aviva torna hatásmechanizmusát.",
      content: {
        root: {
          type: 'root',
          children: [
            {
              type: 'paragraph',
              children: [
                {
                  type: 'text',
                  text: 'Idén zárult le az a hét évig (2019-2025) tartó tudományos kutatás és azt követő publikációs munka, ami a világon először kutatta és bizonyította orvosilag is az Aviva torna hatásmechanizmusát.'
                }
              ]
            }
          ]
        }
      },
      category: 'kutatas',
      publishedAt: new Date('2025-01-10'),
    },
    {
      title: "Aviva Módszer gyakorlatok részletesen – Természetes segítség a női egészségért",
      slug: "aviva-modszer-gyakorlatok",
      excerpt: "Ha még nem ismered az Aviva Módszer gyakorlatait, biztosan felmerült már benned a kérdés, hogyan is néznek ki ezek a gyakorlatok a valóságban. Mi a különbség az intimtorna és az Aviva között?",
      content: {
        root: {
          type: 'root',
          children: [
            {
              type: 'paragraph',
              children: [
                {
                  type: 'text',
                  text: 'Ha még nem ismered az Aviva Módszer gyakorlatait, biztosan felmerült már benned a kérdés, hogyan is néznek ki ezek a gyakorlatok a valóságban.'
                }
              ]
            }
          ]
        }
      },
      category: 'gyakorlatok',
      publishedAt: new Date('2024-11-15'),
    },
  ]

  for (const post of blogPosts) {
    try {
      await payload.create({
        collection: 'blog-posts',
        data: post,
      })
      console.log(`✓ Created blog post: ${post.title}`)
    } catch (error: any) {
      if (error.message?.includes('unique')) {
        console.log(`- Blog post already exists: ${post.title}`)
      } else {
        console.error(`Error creating blog post ${post.title}:`, error.message)
      }
    }
  }

  console.log('\n✅ Blog posts seeding complete!')
  process.exit(0)
}

seed().catch((error) => {
  console.error('Error seeding:', error)
  process.exit(1)
})

