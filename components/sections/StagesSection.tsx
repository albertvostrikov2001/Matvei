import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import AnimatedSection from '@/components/shared/AnimatedSection';
import SectionHeading from '@/components/shared/SectionHeading';
import { stages } from '@/content/data/stages';

export default function StagesSection() {
  return (
    <section className="py-20 lg:py-28 bg-slate-950/50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <AnimatedSection>
          <SectionHeading
            label="Процесс"
            title="Как мы работаем — 5 этапов"
            description="От первого контакта до устойчивого результата — понятный процесс без сюрпризов."
          />
        </AnimatedSection>

        <div className="mt-14 relative">
          {/* Vertical line */}
          <div className="absolute left-5 top-4 bottom-4 w-0.5 bg-gradient-to-b from-[#F97316] via-[#F97316]/50 to-transparent hidden sm:block" aria-hidden="true" />

          <div className="space-y-6">
            {stages.map((stage, i) => (
              <AnimatedSection key={stage.number} delay={i * 0.1} direction="left">
                <article className="group relative sm:pl-16 flex gap-4 sm:gap-0">
                  {/* Number bubble */}
                  <div className="flex-shrink-0 sm:absolute sm:left-0 w-10 h-10 bg-[#F97316] text-white font-black text-sm rounded-full flex items-center justify-center shadow-lg shadow-[#F97316]/30 z-10">
                    {stage.number}
                  </div>

                  <div className="bg-slate-900/60 hover:bg-slate-900 border border-slate-800/50 hover:border-[#F97316]/20 rounded-2xl p-5 transition-all duration-300 flex-1">
                    <h3 className="text-white font-bold text-base mb-2">{stage.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{stage.description}</p>
                    {stage.number === 1 && (
                      <div className="mt-3">
                        <span className="inline-flex items-center gap-1 text-[#F97316] text-xs font-semibold">
                          Бесплатно — без обязательств
                        </span>
                      </div>
                    )}
                  </div>
                </article>
              </AnimatedSection>
            ))}
          </div>
        </div>

        <AnimatedSection delay={0.6} className="mt-10 text-center">
          <Link
            href="/kontakty"
            className="inline-flex items-center gap-2 px-7 py-4 bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold rounded-xl transition-colors shadow-lg shadow-[#F97316]/25 group"
          >
            Начать с первого шага
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
