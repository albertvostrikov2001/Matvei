import Link from 'next/link';
import { ArrowRight, MessageCircle } from 'lucide-react';
import AnimatedSection from '@/components/shared/AnimatedSection';
import { siteConfig } from '@/content/config/site';

export default function CtaSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <AnimatedSection>
          <div className="relative bg-gradient-to-br from-slate-900 via-slate-900 to-[#F97316]/10 border border-[#F97316]/20 rounded-3xl p-10 lg:p-16 overflow-hidden">
            {/* Background glow */}
            <div className="absolute inset-0 bg-[#F97316]/5 rounded-3xl" aria-hidden="true" />
            <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-80 h-80 bg-[#F97316]/10 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />

            <div className="relative z-10">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#F97316]/15 text-[#F97316] text-xs font-semibold uppercase tracking-widest mb-6 border border-[#F97316]/30">
                Первый шаг бесплатный
              </span>

              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-5 leading-tight">
                Готов запустить апгрейд<br className="hidden sm:block" /> своего тела?
              </h2>

              <p className="text-slate-300 text-lg mb-8 max-w-xl mx-auto leading-relaxed">
                Первый шаг — бесплатная консультация. Разберём твою ситуацию и определим точку входа. Без обязательств.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/kontakty"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#F97316] hover:bg-[#EA580C] text-white font-bold rounded-xl transition-colors shadow-xl shadow-[#F97316]/25 text-lg"
                >
                  Записаться на консультацию
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <a
                  href={siteConfig.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/20 hover:border-white/40 text-white hover:bg-white/5 font-semibold rounded-xl transition-colors text-lg"
                >
                  <MessageCircle className="w-5 h-5" />
                  Написать в Telegram
                </a>
              </div>

              <p className="mt-6 text-slate-500 text-sm">
                Отвечаю в течение нескольких часов · Без навязчивых продаж
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
