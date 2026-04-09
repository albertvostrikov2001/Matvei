import Link from 'next/link';
import { ArrowRight, Quote } from 'lucide-react';
import AnimatedSection from '@/components/shared/AnimatedSection';
import SectionHeading from '@/components/shared/SectionHeading';
import { cases } from '@/content/data/cases';

const directionLabels = {
  forma: 'Форма и мышцы',
  spina: 'Спина и осанка',
  energia: 'Энергия',
  osanka: 'Осанка',
};

export default function CasesSection() {
  const featured = cases.slice(0, 3);

  return (
    <section className="py-20 lg:py-28 bg-slate-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <AnimatedSection>
          <SectionHeading
            label="Кейсы"
            title="Реальные трансформации"
            description="Не скриншоты с цифрами — истории с деталями, процессом и честными результатами."
          />
        </AnimatedSection>

        <div className="mt-14 grid lg:grid-cols-3 gap-6">
          {featured.map((c, i) => (
            <AnimatedSection key={c.id} delay={i * 0.1}>
              <article className="group bg-slate-900 border border-slate-800 hover:border-[#F97316]/20 rounded-2xl overflow-hidden transition-all duration-300 h-full flex flex-col">
                {/* Top bar */}
                <div className="bg-gradient-to-r from-[#F97316]/10 to-transparent px-6 py-4 border-b border-slate-800">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-white font-bold">{c.name}, {c.age} лет</h3>
                      <p className="text-slate-500 text-xs">{c.profession}</p>
                    </div>
                    <span className="text-xs px-2 py-1 rounded-full bg-[#F97316]/15 text-[#F97316] border border-[#F97316]/20">
                      {directionLabels[c.direction]}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1 gap-4">
                  {/* Metrics */}
                  <div className="flex flex-wrap gap-2">
                    {c.metrics.map((m) => (
                      <div key={m.label} className="flex items-center gap-1 px-3 py-1.5 bg-slate-800/80 rounded-lg">
                        <span className="text-[#F97316] font-bold text-sm">{m.value}</span>
                        <span className="text-slate-400 text-xs">{m.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* Goal */}
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 block mb-1">Запрос</span>
                    <p className="text-slate-300 text-sm leading-relaxed line-clamp-3">{c.goal}</p>
                  </div>

                  {/* Result */}
                  <div className="flex-1">
                    <span className="text-xs font-semibold uppercase tracking-wide text-[#F97316] block mb-1">Результат</span>
                    <p className="text-slate-300 text-sm leading-relaxed">{c.result}</p>
                  </div>

                  {/* Quote */}
                  <div className="pt-3 border-t border-slate-800">
                    <div className="flex gap-2">
                      <Quote className="w-4 h-4 text-[#F97316] flex-shrink-0 mt-0.5" />
                      <p className="text-slate-400 text-xs leading-relaxed italic line-clamp-3">{c.quote}</p>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-xs text-slate-600">Пакет: {c.package}</span>
                      <span className="text-xs text-slate-600">{c.duration}</span>
                    </div>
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
            Смотреть все кейсы
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
