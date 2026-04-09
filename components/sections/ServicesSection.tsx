import Link from 'next/link';
import { Clock, Zap } from 'lucide-react';
import AnimatedSection from '@/components/shared/AnimatedSection';
import SectionHeading from '@/components/shared/SectionHeading';
import { services } from '@/content/data/services';
import { cn } from '@/lib/utils';

export default function ServicesSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <AnimatedSection>
          <SectionHeading
            label="Разовые услуги"
            title="Разовые услуги"
            description="Для тех, кто хочет попробовать без долгосрочных обязательств — или решить конкретную задачу."
          />
        </AnimatedSection>

        <div className="mt-12 grid sm:grid-cols-2 gap-4">
          {services.map((service, i) => (
            <AnimatedSection key={service.id} delay={i * 0.08}>
              <article
                className={cn(
                  'group rounded-2xl p-5 flex items-center gap-5 transition-all duration-300',
                  service.highlighted
                    ? 'bg-gradient-to-r from-[#F97316]/15 to-[#F97316]/5 border border-[#F97316]/40 hover:border-[#F97316]/60'
                    : 'bg-slate-900 border border-slate-800 hover:border-slate-700',
                )}
              >
                <div className={cn(
                  'w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0',
                  service.highlighted ? 'bg-[#F97316]/20' : 'bg-slate-800',
                )}>
                  {service.highlighted ? (
                    <Zap className="w-6 h-6 text-[#F97316]" />
                  ) : (
                    <Clock className="w-5 h-5 text-slate-400" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-semibold text-base">{service.name}</h3>
                  <p className="text-slate-500 text-sm">{service.duration}</p>
                </div>

                <div className="flex flex-col items-end gap-2">
                  <span className={cn(
                    'text-xl font-black',
                    service.highlighted ? 'text-[#F97316]' : 'text-white',
                  )}>
                    {service.price}
                  </span>
                  <Link
                    href="/kontakty"
                    className={cn(
                      'text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap',
                      service.highlighted
                        ? 'bg-[#F97316] hover:bg-[#EA580C] text-white'
                        : 'bg-slate-800 hover:bg-slate-700 text-slate-300',
                    )}
                  >
                    Записаться
                  </Link>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
