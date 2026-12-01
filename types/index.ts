export type SectionType =
  | 'HERO'
  | 'ABOUT'
  | 'SERVICES'
  | 'FEATURES'
  | 'STATS'
  | 'PORTFOLIO'
  | 'TESTIMONIALS'
  | 'TEAM'
  | 'PRICING'
  | 'FAQ'
  | 'CTA'
  | 'CONTACT'
  | 'CUSTOM';

export interface SectionButton {
  label: string;
  href: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  openNewTab?: boolean;
}

export interface SectionImage {
  url: string;
  alt?: string;
  caption?: string;
}

export interface SectionItem {
  id?: string;
  title: string;
  subtitle?: string;
  description?: string;
  icon?: string;
  imageUrl?: string;
  value?: string; // For stats (e.g. "99.9%", "250+")
  link?: string;
  category?: string;
}

export interface PageSectionConfig {
  badge?: string;
  heading?: string;
  subheading?: string;
  description?: string;
  backgroundColor?: string; // hex or tailwind class
  textColor?: string;
  backgroundImageUrl?: string;
  align?: 'left' | 'center' | 'right';
  buttons?: SectionButton[];
  images?: SectionImage[];
  items?: SectionItem[];
  customHtml?: string;
  columns?: number; // 2, 3, 4
  showPattern?: boolean;
}

export interface DynamicSectionProps {
  id: string;
  type: SectionType | string;
  name: string;
  config: PageSectionConfig;
}

export interface NavigationLink {
  label: string;
  href: string;
  order: number;
  openNewTab?: boolean;
}

export interface SiteSettingsData {
  companyName: string;
  tagline?: string | null;
  logoUrl?: string | null;
  faviconUrl?: string | null;
  email: string;
  phone: string;
  address: string;
  socialLinks?: {
    twitter?: string;
    linkedin?: string;
    github?: string;
    facebook?: string;
    instagram?: string;
    youtube?: string;
  } | null;
  headerNavigation?: NavigationLink[] | null;
  footerNavigation?: {
    columns: Array<{
      title: string;
      links: Array<{ label: string; href: string }>;
    }>;
  } | null;
  copyrightText: string;
  metaTitle: string;
  metaDescription: string;
  maintenanceMode: boolean;
}
