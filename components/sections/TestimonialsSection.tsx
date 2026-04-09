import Link from 'next/link';
import { ArrowRight, Star, User } from 'lucide-react';
import AnimatedSection from '@/components/shared/AnimatedSection';
import SectionHeading from '@/components/shared/SectionHeading';
import { testimonials } from '@/content/data/testimonials';

export default function TestimonialsSection() {
  const featured = testimonials.slice(0, 6);

  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <AnimatedSection>
          <SectionHeading
            label="Отзывы"
            title="Что говорят клиенты"
            description="Реальные отзывы без редактирования — разговорным языком, как оно есть."
          />
        </AnimatedSection>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((t, i) => (
            <AnimatedSection key={t.id} delay={i * 0.07}>
              <article className="group bg-slate-900/60 hover:bg-slate-900 border border-slate-800/50 hover:border-slate-700 rounded-2xl p-5 transition-all duration-300 h-full flex flex-col gap-4">
                {/* Header */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="w-5 h-5 text-slate-500" />
                  </div>
                  <div>
                    <div className="text-white font-semibold text-sm">{t.name}, {t.age}</div>
                    <div className="text-slate-500 text-xs">{t.city}</div>
                  </div>
                  <div className="ml-auto flex">
                    {[...Array(t.rating)].map((_, j) => (
                      <Star key={j} className="w-3.5 h-3.5 fill-[#F97316] text-[#F97316]" />
                    ))}
                  </div>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed flex-1">{t.text}</p>
              </article>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.4} className="mt-10 text-center">
          <Link
            href="/otzyvy"
            className="inline-flex items-center gap-2 px-6 py-3 border border-slate-700 hover:border-[#F97316]/50 text-slate-300 hover:text-white rounded-xl transition-colors text-sm font-medium group"
          >
            Все отзывы
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
