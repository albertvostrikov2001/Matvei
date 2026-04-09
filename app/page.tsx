import type { Metadata } from 'next';
import { siteConfig } from '@/content/config/site';

import HeroSection from '@/components/sections/HeroSection';
import UspSection from '@/components/sections/UspSection';
import AudienceSection from '@/components/sections/AudienceSection';
import PainSection from '@/components/sections/PainSection';
import ResultsSection from '@/components/sections/ResultsSection';
import BenefitsSection from '@/components/sections/BenefitsSection';
import MethodSection from '@/components/sections/MethodSection';
import StagesSection from '@/components/sections/StagesSection';
import DirectionsSection from '@/components/sections/DirectionsSection';
import PackagesSection from '@/components/sections/PackagesSection';
import ServicesSection from '@/components/sections/ServicesSection';
import CasesSection from '@/components/sections/CasesSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import BeforeAfterSection from '@/components/sections/BeforeAfterSection';
import QuizSection from '@/components/sections/QuizSection';
import LeadMagnetSection from '@/components/sections/LeadMagnetSection';
import FaqSection from '@/components/sections/FaqSection';
import CtaSection from '@/components/sections/CtaSection';
import ContactSection from '@/components/sections/ContactSection';

export const metadata: Metadata = {
  title: 'Матвей Денисов — тренер по биомеханике и специалист по здоровью тела',
  description: 'Авторская методика «Архитектура Тела» для мужчин 20–35 лет. Форма, энергия, здоровье — системный подход без лишнего. Запишись на бесплатную консультацию.',
  keywords: ['тренер по биомеханике', 'онлайн тренер для мужчин', 'Матвей Денисов', 'архитектура тела', 'нутрициолог онлайн', 'персональный тренер'],
  alternates: { canonical: siteConfig.siteUrl },
  openGraph: {
    title: 'Матвей Денисов — тренер по биомеханике',
    description: 'Авторская методика «Архитектура Тела». Системный подход к форме, энергии и здоровью.',
    url: siteConfig.siteUrl,
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <UspSection />
      <AudienceSection />
      <PainSection />
      <ResultsSection />
      <BenefitsSection />
      <MethodSection />
      <StagesSection />
      <DirectionsSection />
      <PackagesSection />
      <ServicesSection />
      <CasesSection />
      <TestimonialsSection />
      <BeforeAfterSection />
      <QuizSection />
      <LeadMagnetSection />
      <FaqSection />
      <CtaSection />
      <ContactSection />
    </>
  );
}
