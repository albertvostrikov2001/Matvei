import Link from 'next/link';
import { ArrowRight, Quote } from 'lucide-react';
import AnimatedSection from '@/components/shared/AnimatedSection';
import SectionHeading from '@/components/shared/SectionHeading';
import { cases } from '@/content/data/cases';

export default function ResultsSection() {
  const featured = cases.slice(0, 4);

  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <AnimatedSection>
          <SectionHeading
            label="Результаты"
            title="Как выглядит результат после работы с Матвеем"
            description="Не обещания — истории реальных людей с конкретными цифрами."
          />
        </AnimatedSection>

        <div className="mt-14 grid sm:grid-cols-2 gap-6">
          {featured.map((c, i) => (
            <AnimatedSection key={c.id} delay={i * 0.1}>
              <article className="group bg-slate-900 hover:bg-slate-800/80 border border-slate-800 hover:border-slate-700 rounded-2xl p-6 transition-all duration-300 h-full flex flex-col">
                {/* Header */}
                <div className="flex items-start justify-between mb-5">
                  <div>
                    <h3 className="text-white font-bold text-lg">
                      {c.name}, {c.age} лет
                    </h3>
                    <p className="text-slate-500 text-sm">{c.profession}</p>
                  </div>
                  <span className="flex-shrink-0 text-xs px-3 py-1 rounded-full bg-[#F97316]/15 text-[#F97316] border border-[#F97316]/20 font-medium">
                    {c.duration}
                  </span>
                </div>

                {/* Metrics */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {c.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800/80 rounded-lg border border-slate-700/50"
                    >
                      <span className="text-[#F97316] font-bold text-sm">{m.value}</span>
                      <span className="text-slate-400 text-xs">{m.label}</span>
                    </div>
                  ))}
                </div>

                {/* Result */}
                <p className="text-slate-300 text-sm leading-relaxed flex-1">{c.result}</p>

                {/* Quote */}
                <div className="mt-5 pt-4 border-t border-slate-700/50">
                  <div className="flex gap-2">
                    <Quote className="w-4 h-4 text-[#F97316] flex-shrink-0 mt-0.5" />
                    <p className="text-slate-400 text-xs leading-relaxed italic">{c.quote}</p>
                  </div>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.4} className="mt-10 text-center">
          <Link
            href="/kejsy"
            className="inline-flex items-center gap-2 px-6 py-3 border border-slate-700 hover:border-[#F97316]/50 text-slate-300 hover:text-white rounded-xl transition-colors text-sm font-medium group"
          >
            Все кейсы
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
