/**
 * Global TypeScript types for Matvei Denisov website
 * All shared interfaces and type definitions
 */

export interface Case {
  id: string;
  name: string;
  age: number;
  profession: string;
  goal: string;
  process: string;
  result: string;
  quote: string;
  duration: string;
  package: string;
  direction: 'forma' | 'spina' | 'energia' | 'osanka';
  metrics: { label: string; value: string }[];
}

export interface Testimonial {
  id: string;
  name: string;
  age: number;
  city: string;
  text: string;
  rating: number;
}

export interface Package {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  priceNote?: string;
  description: string;
  features: string[];
  highlighted: boolean;
  cta: string;
}

export interface Service {
  id: string;
  name: string;
  duration: string;
  price: string;
  highlighted?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: { id: string; label: string }[];
}

export interface QuizResult {
  title: string;
  description: string;
  recommendedPackage: string;
}

export interface SiteConfig {
  phone: string;
  phoneDisplay: string;
  telegram: string;
  telegramDisplay: string;
  email: string;
  siteName: string;
  siteDescription: string;
  siteUrl: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface Direction {
  id: string;
  icon: string;
  title: string;
  problem: string;
  result: string;
  description: string;
  cta: string;
}

export interface Stage {
  number: number;
  title: string;
  description: string;
}

export interface MethodBlock {
  number: number;
  title: string;
  description: string;
  icon: string;
}

export interface BeforeAfter {
  id: string;
  name: string;
  age: number;
  duration: string;
  package: string;
  before: string;
  after: string;
  beforeImageAlt: string;
  afterImageAlt: string;
}

export interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  direction?: 'up' | 'left' | 'right' | 'none';
  delay?: number;
  duration?: number;
}
