'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Quote } from 'lucide-react';
import AnimatedSection from '@/components/shared/AnimatedSection';
import SectionHeading from '@/components/shared/SectionHeading';
import { cases } from '@/content/data/cases';
import { cn } from '@/lib/utils';
import type { Case } from '@/types';

const filters = [
  { id: 'all', label: 'Все' },
  { id: 'forma', label: 'Форма и мышцы' },
  { id: 'spina', label: 'Спина и осанка' },
  { id: 'energia', label: 'Энергия' },
  { id: 'osanka', label: 'Осанка' },
] as const;

const directionLabels: Record<Case['direction'], string> = {
  forma: 'Форма и мышцы',
  spina: 'Спина и осанка',
  energia: 'Энергия',
  osanka: 'Осанка',
};

export default function KejsyPage() {
  const [activeFilter, setActiveFilter] = useState<'all' | Case['direction']>('all');

  const filtered = activeFilter === 'all'
    ? cases
    : cases.filter((c) => c.direction === activeFilter);

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-20 relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern" aria-hidden="true" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <AnimatedSection>
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#F97316]/15 text-[#F97316] text-xs font-semibold uppercase tracking-widest mb-6 border border-[#F97316]/30">
              Реальные истории
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Кейсы клиентов</h1>
            <p className="text-xl text-slate-300 max-w-xl mx-auto">
              Конкретные люди, конкретные результаты. Без приукрашивания.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Filters */}
      <section className="pb-6 sticky top-[60px] z-30 bg-slate-950/90 backdrop-blur border-b border-slate-800/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex gap-2 overflow-x-auto py-3 scrollbar-hide">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id as typeof activeFilter)}
                className={cn(
                  'flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200',
                  activeFilter === f.id
                    ? 'bg-[#F97316] text-white'
                    : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700',
                )}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Cases grid */}
      <section className="py-12 lg:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <motion.div
            layout
            className="grid sm:grid-cols-2 gap-6"
          >
            {filtered.map((c, i) => (
              <motion.article
                key={c.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="bg-slate-900 border border-slate-800 hover:border-[#F97316]/20 rounded-2xl overflow-hidden transition-colors"
              >
                {/* Header */}
                <div className="bg-gradient-to-r from-[#F97316]/10 to-transparent px-6 py-4 border-b border-slate-800">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="text-white font-bold text-lg">{c.name}, {c.age} лет</h2>
                      <p className="text-slate-500 text-sm">{c.profession}</p>
                    </div>
                    <span className="flex-shrink-0 text-xs px-2.5 py-1 rounded-full bg-[#F97316]/15 text-[#F97316] border border-[#F97316]/20">
                      {directionLabels[c.direction]}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  {/* Metrics */}
                  <div className="flex flex-wrap gap-2">
                    {c.metrics.map((m) => (
                      <div key={m.label} className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 rounded-lg">
                        <span className="text-[#F97316] font-bold text-sm">{m.value}</span>
                        <span className="text-slate-400 text-xs">{m.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* Content */}
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 block mb-1">Запрос</span>
                    <p className="text-slate-300 text-sm leading-relaxed">{c.goal}</p>
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 block mb-1">Процесс</span>
                    <p className="text-slate-300 text-sm leading-relaxed">{c.process}</p>
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wide text-[#F97316] block mb-1">Результат</span>
                    <p className="text-slate-300 text-sm leading-relaxed">{c.result}</p>
                  </div>

                  {/* Quote */}
                  <div className="pt-3 border-t border-slate-800">
                    <div className="flex gap-2.5">
                      <Quote className="w-4 h-4 text-[#F97316] flex-shrink-0 mt-0.5" />
                      <p className="text-slate-400 text-xs leading-relaxed italic">{c.quote}</p>
                    </div>
                    <div className="flex items-center justify-between mt-3 text-xs text-slate-600">
                      <span>Пакет: {c.package}</span>
                      <span>{c.duration}</span>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-slate-950/50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <AnimatedSection>
            <h2 className="text-3xl font-bold text-white mb-4">Хочешь стать следующим кейсом?</h2>
            <p className="text-slate-400 mb-8 text-lg">Запишись на бесплатную консультацию — разберём твою ситуацию и скажем, что возможно.</p>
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
