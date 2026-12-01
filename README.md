# Gaharwar Global – Full-Stack Dynamic Website & Admin CMS

A full-stack, enterprise-grade dynamic website and CMS platform built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Prisma ORM** integrated with **Neon PostgreSQL**.

---

## 🌟 Key Architecture & Features

### 1. Database & Live Neon PostgreSQL Integration
- Connected to **Neon PostgreSQL** via connection pooling:
  - Database URL: `postgresql://neondb_owner:npg_d2SVKOycfw8W@ep-patient-sky-bi8ycat6-pooler.c-5.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require`
- Complete Schema Models:
  - `SiteSettings`: Company name, logo, contact info, social links, header/footer navigation, SEO defaults.
  - `Page`: Dynamic routing, title, SEO tags, publish status.
  - `PageSection`: Configurable JSON-based section builder (Hero, About, Services, Stats, Testimonials, CTA, etc.).
  - `Service`: Comprehensive standards & inspection services with icons, descriptions, and feature lists.
  - `BlogPost`: Full publishing system with authors, categories, read times, and rich content.
  - `TeamMember`: Executive leadership and audit council profiles.
  - `ContactInquiry`: Stores contact form submissions directly in Neon DB.
  - `User`: Admin authentication with secure bcrypt hashing and role-based permissions.

### 2. Frontend Public Website
- **Home Page (`/`)**: Dynamically renders active sections (Hero with CTA & stats counters, About Company, Specialized Services, Key Statistics, Client Testimonials, and Executive CTA) directly from Neon DB.
- **Services (`/services` and `/services/[slug]`)**: Dynamic service catalog with individual detail pages, feature checklists, and inquiry integration.
- **About Us (`/about`)**: Company vision, core values, and executive leadership profiles fetched from database.
- **Blog & Insights (`/blog` and `/blog/[slug]`)**: Technical bulletins and articles with full dynamic reading experience.
- **Contact Us (`/contact`)**: Real-time inquiry form that writes directly to the Neon PostgreSQL database.

### 3. Fully Dynamic Admin Dashboard (`/admin`)
- Modern SaaS dark-mode interface with collapsible sidebar.
- **Overview (`/admin/dashboard`)**: Live counts of pages, services, bulletins, and recent inquiries.
- **Pages & Sections CMS (`/admin/pages` & `/admin/pages/[id]`)**:
  - Live reordering of sections (Move Up / Down).
  - Visibility toggles (show/hide sections on public site without touching code).
  - Full section editor for headings, badges, descriptions, and advanced JSON configurations.
- **Services Management (`/admin/services`)**: Full management of standards and inspection services.
- **Client Inquiries (`/admin/inquiries`)**: View client messages, filter status (Pending/Resolved), and manage inquiries.
- **Site Settings (`/admin/settings`)**: Update company branding, telephone, email, address, and global SEO metadata.

---

## 🔐 Admin Authentication Credentials

- **URL**: `/admin/login`
- **Email**: `admin@gaharwarglobal.com`
- **Password**: `admin123`

---

## 🚀 Running the Project

\`\`\`bash
# Install dependencies
npm install

# Push Prisma schema to Neon DB
npx prisma db push

# Seed real Gaharwar Global content
npx tsx prisma/seed.ts

# Start development server
npm run dev
\`\`\`
