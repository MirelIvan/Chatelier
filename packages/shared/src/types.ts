export type Locale = 'ro' | 'en';

export interface LocalizedString {
  ro: string;
  en: string;
}

export interface Service {
  id: string;
  slug: string;
  title: LocalizedString;
  description: LocalizedString;
  icon: string;
  href: string;
  color?: string;
}

export interface PricingTier {
  id: string;
  name: LocalizedString;
  price: number;
  currency: string;
  period: LocalizedString;
  features: LocalizedString[];
  highlighted?: boolean;
  ctaLabel?: LocalizedString;
}

export interface TeamMember {
  name: string;
  role: LocalizedString;
  bio?: LocalizedString;
  image?: string;
}

export interface KidsClass {
  id: string;
  name: string;
  ageRange: LocalizedString;
  description: LocalizedString;
  instructors: string[];
}

export interface NavItem {
  label: LocalizedString;
  href: string;
  children?: NavItem[];
}
