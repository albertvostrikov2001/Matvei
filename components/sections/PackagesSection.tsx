import { Check, Star } from 'lucide-react';
import AnimatedSection from '@/components/shared/AnimatedSection';
import SectionHeading from '@/components/shared/SectionHeading';
import { packages } from '@/content/data/packages';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export default function PackagesSection() {
  return (
    <section id="packages" className="py-20 lg:py-28 bg-slate-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <AnimatedSection>
          <SectionHeading
            label="Пакеты"
            title="Пакеты работы"
            description="Выбери формат под свой запрос и готовность к изменениям."
          />
        </AnimatedSection>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {packages.map((pkg, i) => (
            <AnimatedSection key={pkg.id} delay={i * 0.08}>
              <article
                className={cn(
                  'relative rounded-2xl p-6 flex flex-col h-full transition-all duration-300',
                  pkg.highlighted
                    ? 'bg-gradient-to-b from-[#F97316]/15 to-slate-900 border-2 border-[#F97316] shadow-xl shadow-[#F97316]/10'
                    : 'bg-slate-900 border border-slate-800 hover:border-slate-700',
                )}
              >
                {pkg.highlighted && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1 px-4 py-1 bg-[#F97316] rounded-full text-white text-xs font-bold whitespace-nowrap">
                    <Star className="w-3 h-3 fill-current" />
                    Популярный выбор
                  </div>
                )}

                <div className="mb-5">
                  <h3 className={cn('text-xl font-black mb-0.5', pkg.highlighted ? 'text-[#F97316]' : 'text-white')}>
                    {pkg.name}
                  </h3>
                  <p className="text-slate-500 text-xs font-medium uppercase tracking-wide">{pkg.subtitle}</p>
                </div>

                <div className="mb-5">
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-black text-white">{pkg.price}</span>
                    {pkg.priceNote && <span className="text-slate-500 text-sm">{pkg.priceNote}</span>}
                  </div>
                  <p className="text-slate-400 text-xs mt-1.5 leading-relaxed">{pkg.description}</p>
                </div>

                <ul className="space-y-2.5 flex-1 mb-6">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check className={cn('w-4 h-4 flex-shrink-0 mt-0.5', pkg.highlighted ? 'text-[#F97316]' : 'text-emerald-400')} />
                      <span className="text-slate-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/kontakty"
                  className={cn(
                    'w-full py-3 rounded-xl font-semibold text-sm text-center transition-colors',
                    pkg.highlighted
                      ? 'bg-[#F97316] hover:bg-[#EA580C] text-white shadow-lg shadow-[#F97316]/25'
                      : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700',
                  )}
                >
                  {pkg.cta}
                </Link>
              </article>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.5} className="mt-8 text-center">
          <p className="text-slate-500 text-sm">
            Не уверен, какой пакет подходит?{' '}
            <Link href="/kontakty" className="text-[#F97316] hover:underline">
              Напиши — разберёмся вместе
            </Link>
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
