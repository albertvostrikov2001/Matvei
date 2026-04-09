import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import AnimatedSection from '@/components/shared/AnimatedSection';
import SectionHeading from '@/components/shared/SectionHeading';
import { directions } from '@/content/data/directions';

export default function DirectionsSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <AnimatedSection>
          <SectionHeading
            label="Направления"
            title="Выбери своё направление"
            description="У каждой проблемы — своя архитектура решения."
          />
        </AnimatedSection>

        <div className="mt-14 grid sm:grid-cols-2 gap-6">
          {directions.map((dir, i) => (
            <AnimatedSection key={dir.id} delay={i * 0.1}>
              <article className="group bg-slate-900 hover:bg-slate-800/80 border border-slate-800 hover:border-[#F97316]/30 rounded-2xl p-8 transition-all duration-300 h-full flex flex-col">
                <span className="text-4xl mb-5 block">{dir.icon}</span>
                <h3 className="text-white font-bold text-xl mb-3">{dir.title}</h3>

                <div className="space-y-3 flex-1">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block mb-1">Проблема</span>
                    <p className="text-slate-300 text-sm leading-relaxed">{dir.problem}</p>
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#F97316] block mb-1">Результат</span>
                    <p className="text-slate-300 text-sm leading-relaxed">{dir.result}</p>
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed">{dir.description}</p>
                </div>

                <Link
                  href="/kontakty"
                  className="mt-6 inline-flex items-center gap-2 text-[#F97316] font-semibold text-sm group/link hover:gap-3 transition-all"
                >
                  {dir.cta}
                  <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
