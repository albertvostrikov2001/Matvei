import type { Metadata } from 'next';
import { Phone, MessageCircle, Clock, Mail } from 'lucide-react';
import AnimatedSection from '@/components/shared/AnimatedSection';
import LeadForm from '@/components/shared/LeadForm';
import { siteConfig } from '@/content/config/site';

export const metadata: Metadata = {
  title: 'Контакты — записаться на консультацию',
  description: 'Запишись на бесплатную консультацию к тренеру Матвею Денисову. Телефон, Telegram, форма заявки. Ответ в течение нескольких часов.',
  alternates: { canonical: `${siteConfig.siteUrl}/kontakty` },
};

export default function KontaktyPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-12 lg:pt-40 lg:pb-16 relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern" aria-hidden="true" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <AnimatedSection>
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#F97316]/15 text-[#F97316] text-xs font-semibold uppercase tracking-widest mb-6 border border-[#F97316]/30">
              Первый шаг бесплатно
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Записаться на консультацию</h1>
            <p className="text-xl text-slate-300 max-w-xl mx-auto">
              Оставь заявку — и Матвей свяжется с тобой в течение дня для назначения бесплатного мини-разбора.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Main content */}
      <section className="py-12 lg:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Form */}
            <AnimatedSection direction="left">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
                <h2 className="text-white font-bold text-xl mb-2">Оставить заявку</h2>
                <p className="text-slate-400 text-sm mb-6">
                  Заполни форму — и я свяжусь с тобой для назначения бесплатного мини-разбора (20–30 минут).
                </p>
                <LeadForm source="contacts-page" submitLabel="Записаться на бесплатный разбор" />
              </div>
            </AnimatedSection>

            {/* Info */}
            <AnimatedSection direction="right" delay={0.15}>
              <div className="space-y-5">
                {/* Direct contacts */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                  <h2 className="text-white font-bold text-lg mb-5">Прямые контакты</h2>
                  <div className="space-y-4">
                    <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-4 group">
                      <div className="w-11 h-11 bg-[#F97316]/15 rounded-xl flex items-center justify-center group-hover:bg-[#F97316]/25 transition-colors">
                        <Phone className="w-5 h-5 text-[#F97316]" />
                      </div>
                      <div>
                        <div className="text-slate-400 text-xs">Позвонить</div>
                        <div className="text-white font-semibold group-hover:text-[#F97316] transition-colors">{siteConfig.phoneDisplay}</div>
                      </div>
                    </a>
                    <a href={siteConfig.telegram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group">
                      <div className="w-11 h-11 bg-[#F97316]/15 rounded-xl flex items-center justify-center group-hover:bg-[#F97316]/25 transition-colors">
                        <MessageCircle className="w-5 h-5 text-[#F97316]" />
                      </div>
                      <div>
                        <div className="text-slate-400 text-xs">Telegram</div>
                        <div className="text-white font-semibold group-hover:text-[#F97316] transition-colors">{siteConfig.telegramDisplay}</div>
                      </div>
                    </a>
                    <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-4 group">
                      <div className="w-11 h-11 bg-[#F97316]/15 rounded-xl flex items-center justify-center group-hover:bg-[#F97316]/25 transition-colors">
                        <Mail className="w-5 h-5 text-[#F97316]" />
                      </div>
                      <div>
                        <div className="text-slate-400 text-xs">Email</div>
                        <div className="text-white font-semibold group-hover:text-[#F97316] transition-colors">{siteConfig.email}</div>
                      </div>
                    </a>
                  </div>
                </div>

                {/* Schedule */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Clock className="w-5 h-5 text-[#F97316]" />
                    <h2 className="text-white font-bold">Режим работы</h2>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between items-start gap-4">
                      <span className="text-slate-400">Консультации (Zoom/звонок)</span>
                      <span className="text-white text-right">Пн – Пт<br />10:00 – 20:00</span>
                    </div>
                    <div className="border-t border-slate-800" />
                    <div className="flex justify-between items-start gap-4">
                      <span className="text-slate-400">Telegram-ответы</span>
                      <span className="text-white text-right">Ежедневно<br />в течение дня</span>
                    </div>
                    <div className="border-t border-slate-800" />
                    <div className="flex justify-between items-center gap-4">
                      <span className="text-slate-400">Время первого ответа</span>
                      <span className="text-[#F97316] font-semibold">до 4 часов</span>
                    </div>
                  </div>
                </div>

                {/* What to expect */}
                <div className="bg-[#F97316]/10 border border-[#F97316]/20 rounded-2xl p-6">
                  <h3 className="text-white font-bold mb-3">Что будет после заявки</h3>
                  <ol className="space-y-2">
                    {[
                      'Матвей напишет тебе в течение дня',
                      'Назначим время для мини-разбора (20–30 мин)',
                      'Разберём твою ситуацию — без продаж в лоб',
                      'Ты поймёшь, чем я могу помочь',
                    ].map((step, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-slate-300 text-sm">
                        <span className="w-5 h-5 rounded-full bg-[#F97316]/20 text-[#F97316] text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}
