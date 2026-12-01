import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const contactInquirySchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  subject: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

export const serviceSchema = z.object({
  title: z.string().min(2, 'Title is required'),
  slug: z.string().min(2, 'Slug is required'),
  excerpt: z.string().optional(),
  description: z.string().min(5, 'Description is required'),
  icon: z.string().optional(),
  imageUrl: z.string().optional(),
  features: z.array(z.string()).optional(),
  order: z.number().default(0),
  isPublished: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
  categoryId: z.string().optional().nullable(),
});

export const projectSchema = z.object({
  title: z.string().min(2, 'Title is required'),
  slug: z.string().min(2, 'Slug is required'),
  client: z.string().optional(),
  excerpt: z.string().optional(),
  description: z.string().min(5, 'Description is required'),
  thumbnailUrl: z.string().optional(),
  gallery: z.array(z.string()).optional(),
  projectUrl: z.string().optional(),
  githubUrl: z.string().optional(),
  technologies: z.array(z.string()).optional(),
  order: z.number().default(0),
  isPublished: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
  categoryId: z.string().optional().nullable(),
});

export const blogPostSchema = z.object({
  title: z.string().min(2, 'Title is required'),
  slug: z.string().min(2, 'Slug is required'),
  excerpt: z.string().optional(),
  content: z.string().min(10, 'Content is required'),
  coverImage: z.string().optional(),
  authorName: z.string().default('Admin'),
  status: z.enum(['DRAFT', 'PUBLISHED']).default('PUBLISHED'),
  readTime: z.string().optional(),
  categoryId: z.string().optional().nullable(),
  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),
});

export const siteSettingsSchema = z.object({
  companyName: z.string().min(1, 'Company name is required'),
  tagline: z.string().optional(),
  logoUrl: z.string().optional(),
  faviconUrl: z.string().optional(),
  email: z.string().email('Valid email is required'),
  phone: z.string().min(5, 'Phone number is required'),
  address: z.string().min(5, 'Address is required'),
  socialLinks: z.record(z.string()).optional(),
  headerNavigation: z.array(z.any()).optional(),
  footerNavigation: z.any().optional(),
  copyrightText: z.string().min(1, 'Copyright text is required'),
  metaTitle: z.string().min(1, 'SEO Meta Title is required'),
  metaDescription: z.string().min(1, 'SEO Meta Description is required'),
  maintenanceMode: z.boolean().default(false),
});
