import type { Metadata } from 'next';
import Link from 'next/link';
import { Star, ArrowRight, User, Video, Image as ImageIcon } from 'lucide-react';
import AnimatedSection from '@/components/shared/AnimatedSection';
import { testimonials } from '@/content/data/testimonials';
import { siteConfig } from '@/content/config/site';

export const metadata: Metadata = {
  title: 'Отзывы клиентов — рейтинг 4.9/5',
  description: 'Отзывы клиентов о работе с тренером Матвеем Денисовым. 200+ мужчин прошли трансформацию. Рейтинг 4.9 из 5.',
  alternates: { canonical: `${siteConfig.siteUrl}/otzyvy` },
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex">
      {[...Array(5)].map((_, i) => (
        <Star key={i} className={`w-3.5 h-3.5 ${i < rating ? 'fill-[#F97316] text-[#F97316]' : 'text-slate-600'}`} />
      ))}
    </div>
  );
}

export default function OtzyvyPage() {
  const avgRating = 4.9;

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-20 relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern" aria-hidden="true" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          <AnimatedSection className="text-center">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#F97316]/15 text-[#F97316] text-xs font-semibold uppercase tracking-widest mb-6 border border-[#F97316]/30">
              Мнения клиентов
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">Отзывы</h1>

            {/* Rating summary */}
            <div className="inline-flex items-center gap-6 bg-slate-900 border border-slate-800 rounded-2xl px-8 py-5">
              <div className="text-center">
                <div className="text-5xl font-black text-[#F97316]">{avgRating}</div>
                <div className="flex mt-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#F97316] text-[#F97316]" />
                  ))}
                </div>
              </div>
              <div className="w-px h-12 bg-slate-700" />
              <div className="text-left">
                <div className="text-white font-bold text-lg">200+ клиентов</div>
                <div className="text-slate-400 text-sm">Рейтинг по всем платформам</div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Text testimonials */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimatedSection>
            <h2 className="text-2xl font-bold text-white mb-8">Текстовые отзывы</h2>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <AnimatedSection key={t.id} delay={i * 0.05}>
                <article className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 transition-colors h-full flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center flex-shrink-0">
                      <User className="w-5 h-5 text-slate-500" />
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm">{t.name}, {t.age}</div>
                      <div className="text-slate-500 text-xs">{t.city}</div>
                    </div>
                    <div className="ml-auto">
                      <StarRating rating={t.rating} />
                    </div>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed flex-1">{t.text}</p>
                </article>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Screenshot placeholder section */}
      <section className="py-12 bg-slate-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimatedSection>
            <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-2">
              <ImageIcon className="w-6 h-6 text-[#F97316]" />
              Скриншоты переписок
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="aspect-[9/16] bg-slate-900 border border-slate-800 rounded-xl flex flex-col items-center justify-center gap-3 p-4">
                  <ImageIcon className="w-8 h-8 text-slate-600" />
                  <p className="text-slate-500 text-xs text-center">Скриншот отзыва из{i % 2 === 0 ? ' Telegram' : ' мессенджера'}</p>
                  <p className="text-slate-600 text-xs text-center">Будет добавлен с согласия клиента</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Video placeholder section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <AnimatedSection>
            <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-2">
              <Video className="w-6 h-6 text-[#F97316]" />
              Видеоотзывы
            </h2>
            <div className="grid sm:grid-cols-3 gap-5">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="aspect-video bg-slate-900 border border-slate-800 rounded-xl flex flex-col items-center justify-center gap-3">
                  <div className="w-14 h-14 bg-[#F97316]/20 rounded-full flex items-center justify-center">
                    <Video className="w-7 h-7 text-[#F97316]" />
                  </div>
                  <p className="text-slate-500 text-sm">Видеоотзыв #{i + 1}</p>
                  <p className="text-slate-600 text-xs px-4 text-center">Записывается с клиентами, будет добавлен в ближайшее время</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-slate-950/50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <AnimatedSection>
            <h2 className="text-3xl font-bold text-white mb-4">Присоединяйся к 200+ мужчинам</h2>
            <p className="text-slate-400 mb-8">Запишись на бесплатную консультацию — и стань следующей историей трансформации.</p>
            <Link
              href="/kontakty"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#F97316] hover:bg-[#EA580C] text-white font-bold rounded-xl transition-colors shadow-xl shadow-[#F97316]/25"
            >
              Записаться на консультацию
              <ArrowRight className="w-5 h-5" />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
