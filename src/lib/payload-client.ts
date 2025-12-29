// Payload API Client for fetching CMS data

const PAYLOAD_API_URL = import.meta.env.PAYLOAD_API_URL || 'http://localhost:3000/api'

export interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string
  content: any
  image: {
    url: string
    alt: string
  }
  category: 'stressz' | 'kutatas' | 'gyakorlatok'
  publishedAt: string
  createdAt: string
  updatedAt: string
}

export interface Course {
  id: string
  title: string
  slug: string
  courseType: 'alaptanfolyam' | 'gyakorlo' | 'gatizom' | 'ovulacios'
  description: any
  shortDescription: string
  price: number
  duration: string
  schedule?: string
  features: Array<{ feature: string; id?: string }>
  benefits?: Array<{ benefit: string; id?: string }>
  image?: {
    url: string
    alt: string
  }
  createdAt: string
  updatedAt: string
}

export interface FAQItem {
  id: string
  question: string
  answer: any
  order: number
  createdAt: string
  updatedAt: string
}

export interface Testimonial {
  id: string
  name: string
  title: string
  text: string
  order: number
  image?: {
    url: string
    alt: string
  }
  createdAt: string
  updatedAt: string
}

export interface SiteSettings {
  siteName: string
  contactEmail: string
  phone?: string
  address?: string
  socialLinks?: Array<{
    platform: 'facebook' | 'instagram' | 'youtube' | 'linkedin'
    url: string
    id?: string
  }>
}

interface PayloadResponse<T> {
  docs: T[]
  totalDocs: number
  limit: number
  totalPages: number
  page: number
  pagingCounter: number
  hasPrevPage: boolean
  hasNextPage: boolean
  prevPage: number | null
  nextPage: number | null
}

// Blog Posts
export async function getBlogPosts(limit = 100): Promise<BlogPost[]> {
  try {
    const res = await fetch(`${PAYLOAD_API_URL}/blog-posts?limit=${limit}&sort=-publishedAt`)
    if (!res.ok) throw new Error('Failed to fetch blog posts')
    const data: PayloadResponse<BlogPost> = await res.json()
    return data.docs
  } catch (error) {
    console.error('Error fetching blog posts:', error)
    return []
  }
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  try {
    const res = await fetch(`${PAYLOAD_API_URL}/blog-posts?where[slug][equals]=${slug}&limit=1`)
    if (!res.ok) throw new Error('Failed to fetch blog post')
    const data: PayloadResponse<BlogPost> = await res.json()
    return data.docs[0] || null
  } catch (error) {
    console.error('Error fetching blog post:', error)
    return null
  }
}

export async function getLatestBlogPosts(limit = 3): Promise<BlogPost[]> {
  return getBlogPosts(limit)
}

// Courses
export async function getCourses(): Promise<Course[]> {
  try {
    const res = await fetch(`${PAYLOAD_API_URL}/courses?limit=100`)
    if (!res.ok) throw new Error('Failed to fetch courses')
    const data: PayloadResponse<Course> = await res.json()
    return data.docs
  } catch (error) {
    console.error('Error fetching courses:', error)
    return []
  }
}

export async function getCourseBySlug(slug: string): Promise<Course | null> {
  try {
    const res = await fetch(`${PAYLOAD_API_URL}/courses?where[slug][equals]=${slug}&limit=1`)
    if (!res.ok) throw new Error('Failed to fetch course')
    const data: PayloadResponse<Course> = await res.json()
    return data.docs[0] || null
  } catch (error) {
    console.error('Error fetching course:', error)
    return null
  }
}

// FAQ Items
export async function getFAQItems(): Promise<FAQItem[]> {
  try {
    const res = await fetch(`${PAYLOAD_API_URL}/faq-items?limit=100&sort=order`)
    if (!res.ok) throw new Error('Failed to fetch FAQ items')
    const data: PayloadResponse<FAQItem> = await res.json()
    return data.docs
  } catch (error) {
    console.error('Error fetching FAQ items:', error)
    return []
  }
}

// Testimonials
export async function getTestimonials(): Promise<Testimonial[]> {
  try {
    const res = await fetch(`${PAYLOAD_API_URL}/testimonials?limit=100&sort=order`)
    if (!res.ok) throw new Error('Failed to fetch testimonials')
    const data: PayloadResponse<Testimonial> = await res.json()
    return data.docs
  } catch (error) {
    console.error('Error fetching testimonials:', error)
    return []
  }
}

// Site Settings
export async function getSiteSettings(): Promise<SiteSettings | null> {
  try {
    const res = await fetch(`${PAYLOAD_API_URL}/globals/site-settings`)
    if (!res.ok) throw new Error('Failed to fetch site settings')
    const data: SiteSettings = await res.json()
    return data
  } catch (error) {
    console.error('Error fetching site settings:', error)
    return null
  }
}

