const API_URL = import.meta.env.VITE_API_URL || 
  (typeof window !== 'undefined' && window.location.hostname !== 'localhost' 
    ? '/api' 
    : 'http://localhost:3000/api');

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: any;
  image: {
    url: string;
    alt: string;
  };
  category: string;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  courseType: string;
  description: any;
  shortDescription: string;
  price: number;
  duration: string;
  schedule?: string;
  features: Array<{ feature: string }>;
  image?: {
    url: string;
    alt: string;
  };
  benefits?: Array<{ benefit: string }>;
  createdAt: string;
  updatedAt: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: any;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  title: string;
  text: string;
  order: number;
  image?: {
    url: string;
    alt: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface SiteSettings {
  siteName: string;
  contactEmail: string;
  phone?: string;
  address?: string;
  socialLinks?: Array<{
    platform: string;
    url: string;
  }>;
}

// Helper function to extract plain text from Lexical rich text
export const extractPlainText = (richText: any): string => {
  if (!richText || !richText.root || !richText.root.children) return '';
  
  const extractText = (node: any): string => {
    if (node.type === 'text') {
      return node.text || '';
    }
    if (node.children && Array.isArray(node.children)) {
      return node.children.map(extractText).join(' ');
    }
    return '';
  };
  
  return richText.root.children.map(extractText).join('\n');
};

// API Service Functions
export const getBlogPosts = async (): Promise<BlogPost[]> => {
  try {
    const response = await fetch(`${API_URL}/blog-posts?sort=-publishedAt`);
    if (!response.ok) throw new Error('Failed to fetch blog posts');
    const data = await response.json();
    return data.docs || [];
  } catch (error) {
    console.error('Error fetching blog posts:', error);
    return [];
  }
};

export const getBlogPostBySlug = async (slug: string): Promise<BlogPost | null> => {
  try {
    const response = await fetch(`${API_URL}/blog-posts/${slug}`);
    if (!response.ok) {
      if (response.status === 404) return null;
      throw new Error('Failed to fetch blog post');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching blog post:', error);
    return null;
  }
};

export const getCourses = async (): Promise<Course[]> => {
  try {
    const response = await fetch(`${API_URL}/courses`);
    if (!response.ok) throw new Error('Failed to fetch courses');
    const data = await response.json();
    return data.docs || [];
  } catch (error) {
    console.error('Error fetching courses:', error);
    return [];
  }
};

export const getCourseBySlug = async (slug: string): Promise<Course | null> => {
  try {
    const response = await fetch(`${API_URL}/courses?where[slug][equals]=${slug}`);
    if (!response.ok) throw new Error('Failed to fetch course');
    const data = await response.json();
    return data.docs?.[0] || null;
  } catch (error) {
    console.error('Error fetching course:', error);
    return null;
  }
};

export const getFAQItems = async (): Promise<FAQItem[]> => {
  try {
    const response = await fetch(`${API_URL}/faq-items?sort=order`);
    if (!response.ok) throw new Error('Failed to fetch FAQ items');
    const data = await response.json();
    return data.docs || [];
  } catch (error) {
    console.error('Error fetching FAQ items:', error);
    return [];
  }
};

export const getTestimonials = async (): Promise<Testimonial[]> => {
  try {
    const response = await fetch(`${API_URL}/testimonials?sort=order`);
    if (!response.ok) throw new Error('Failed to fetch testimonials');
    const data = await response.json();
    return data.docs || [];
  } catch (error) {
    console.error('Error fetching testimonials:', error);
    return [];
  }
};

export const getSiteSettings = async (): Promise<SiteSettings | null> => {
  try {
    const response = await fetch(`${API_URL}/globals/site-settings`);
    if (!response.ok) throw new Error('Failed to fetch site settings');
    return await response.json();
  } catch (error) {
    console.error('Error fetching site settings:', error);
    return null;
  }
};

