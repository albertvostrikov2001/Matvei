'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import AnimatedSection from '@/components/shared/AnimatedSection';
import SectionHeading from '@/components/shared/SectionHeading';
import { faqItems } from '@/content/data/faq';
import { cn } from '@/lib/utils';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-20 lg:py-28 bg-slate-950/50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <AnimatedSection>
          <SectionHeading
            label="FAQ"
            title="Частые вопросы"
            description="Честные ответы на самые популярные вопросы о работе."
          />
        </AnimatedSection>

        <div className="mt-12 space-y-3">
          {faqItems.map((item, i) => (
            <AnimatedSection key={i} delay={i * 0.05}>
              <div
                className={cn(
                  'bg-slate-900 border rounded-2xl overflow-hidden transition-colors duration-200',
                  openIndex === i ? 'border-[#F97316]/40' : 'border-slate-800 hover:border-slate-700',
                )}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  aria-expanded={openIndex === i}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className={cn('font-semibold text-base transition-colors', openIndex === i ? 'text-[#F97316]' : 'text-white')}>
                    {item.question}
                  </span>
                  <span className="flex-shrink-0 w-7 h-7 rounded-full bg-slate-800 flex items-center justify-center">
                    {openIndex === i ? (
                      <Minus className="w-4 h-4 text-[#F97316]" />
                    ) : (
                      <Plus className="w-4 h-4 text-slate-400" />
                    )}
                  </span>
                </button>

                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-5 border-t border-slate-800/50">
                        <p className="text-slate-300 text-sm leading-relaxed pt-4">{item.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
