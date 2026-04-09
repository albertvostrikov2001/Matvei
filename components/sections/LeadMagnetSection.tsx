'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, FileText, Loader2, Check } from 'lucide-react';
import Link from 'next/link';
import AnimatedSection from '@/components/shared/AnimatedSection';
import { cn } from '@/lib/utils';

const checklistPoints = [
  { number: '01', text: 'Почему диеты не работают — и что реально влияет на вес' },
  { number: '02', text: 'Скрытые дефициты, которые блокируют прогресс (и как их найти)' },
  { number: '03', text: 'Ошибка в тренировках, из-за которой нет гипертрофии' },
  { number: '04', text: 'Как сон напрямую влияет на состав тела и тестостерон' },
  { number: '05', text: 'Почему боль в спине не проходит от растяжки — и что делать' },
  { number: '06', text: 'Кортизол и усталость: связь, которую игнорируют тренеры' },
  { number: '07', text: 'Три главные точки входа для быстрого старта изменений' },
];

function formatPhone(value: string): string {
  const digits = value.replace(/\D/g, '');
  if (digits.length === 0) return '';
  const local = digits.startsWith('7') || digits.startsWith('8') ? digits.slice(1) : digits;
  let result = '+7';
  if (local.length > 0) result += ' (' + local.slice(0, 3);
  if (local.length >= 3) result += ') ' + local.slice(3, 6);
  if (local.length >= 6) result += '-' + local.slice(6, 8);
  if (local.length >= 8) result += '-' + local.slice(8, 10);
  return result;
}

export default function LeadMagnetSection() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [errors, setErrors] = useState<{ name?: string; contact?: string }>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const newErrors: { name?: string; contact?: string } = {};
    if (!name.trim() || name.trim().length < 2) newErrors.name = 'Введи имя';
    if (!contact.trim() || contact.trim().length < 5) newErrors.contact = 'Введи телефон или Telegram';
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setIsLoading(true);
    // Stub
    console.log('Lead magnet submission:', { name, contact });
    await new Promise((r) => setTimeout(r, 1000));
    setIsLoading(false);
    setIsSuccess(true);
  }

  return (
    <section className="py-20 lg:py-28 bg-slate-950/70">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Left: Checklist */}
          <AnimatedSection direction="left">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-[#F97316]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <FileText className="w-6 h-6 text-[#F97316]" />
              </div>
              <div>
                <span className="text-[#F97316] text-xs font-semibold uppercase tracking-wider block">Бесплатный материал</span>
                <h2 className="text-white font-bold text-xl leading-tight">Чек-лист</h2>
              </div>
            </div>

            <h3 className="text-white font-bold text-2xl lg:text-3xl mb-3 leading-tight">
              7 причин, почему твоё тело не меняется — и как это исправить
            </h3>
            <p className="text-slate-400 text-sm mb-8 leading-relaxed">
              Конкретный разбор системных ошибок, которые блокируют прогресс у большинства мужчин. Никакой воды — только то, что реально работает.
            </p>

            <div className="space-y-3">
              {checklistPoints.map((point, i) => (
                <motion.div
                  key={point.number}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                  className="flex items-start gap-3"
                >
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#F97316]/20 text-[#F97316] text-xs font-bold flex items-center justify-center mt-0.5">
                    {i + 1}
                  </span>
                  <p className="text-slate-300 text-sm leading-relaxed">{point.text}</p>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>

          {/* Right: Form */}
          <AnimatedSection direction="right" delay={0.2}>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-6"
                  >
                    <div className="flex justify-center mb-4">
                      <CheckCircle className="w-16 h-16 text-[#F97316]" />
                    </div>
                    <h3 className="text-white font-bold text-xl mb-2">Готово!</h3>
                    <p className="text-slate-300 text-sm leading-relaxed mb-1">
                      Матвей свяжется с тобой в течение дня и пришлёт чек-лист.
                    </p>
                    <p className="text-slate-500 text-xs">
                      Если не получишь сообщение в течение нескольких часов — напиши сам в Telegram.
                    </p>
                  </motion.div>
                ) : (
                  <motion.div key="form" initial={false}>
                    <h3 className="text-white font-bold text-lg mb-2">Получи чек-лист бесплатно</h3>
                    <p className="text-slate-400 text-sm mb-6">
                      Оставь контакт — и Матвей пришлёт чек-лист лично вместе с коротким комментарием по твоей ситуации.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                      <div>
                        <label htmlFor="magnet-name" className="block text-sm font-medium text-slate-300 mb-1.5">
                          Имя <span className="text-[#F97316]">*</span>
                        </label>
                        <input
                          id="magnet-name"
                          type="text"
                          placeholder="Как тебя зовут?"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className={cn(
                            'w-full px-4 py-3 rounded-xl bg-slate-800 border text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#F97316] transition-colors',
                            errors.name ? 'border-red-500' : 'border-slate-700',
                          )}
                        />
                        {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                      </div>

                      <div>
                        <label htmlFor="magnet-contact" className="block text-sm font-medium text-slate-300 mb-1.5">
                          Телефон или Telegram <span className="text-[#F97316]">*</span>
                        </label>
                        <input
                          id="magnet-contact"
                          type="text"
                          placeholder="+7 (___) или @username"
                          value={contact}
                          onChange={(e) => {
                            const val = e.target.value;
                            if (val.startsWith('+7') || val.startsWith('7') || val.startsWith('8') || /^\d/.test(val)) {
                              setContact(formatPhone(val));
                            } else {
                              setContact(val);
                            }
                          }}
                          className={cn(
                            'w-full px-4 py-3 rounded-xl bg-slate-800 border text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#F97316] transition-colors',
                            errors.contact ? 'border-red-500' : 'border-slate-700',
                          )}
                        />
                        {errors.contact && <p className="text-red-400 text-xs mt-1">{errors.contact}</p>}
                      </div>

                      <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full py-4 bg-[#F97316] hover:bg-[#EA580C] disabled:opacity-70 text-white font-semibold rounded-xl transition-colors flex items-center justify-center gap-2"
                      >
                        {isLoading ? (
                          <><Loader2 className="w-5 h-5 animate-spin" /> Отправляем...</>
                        ) : (
                          <><Check className="w-5 h-5" /> Получить чек-лист</>
                        )}
                      </button>

                      <p className="text-center text-xs text-slate-500">
                        Нажимая кнопку, ты соглашаешься с{' '}
                        <Link href="/privacy" className="text-slate-400 hover:text-[#F97316] underline transition-colors">
                          политикой конфиденциальности
                        </Link>
                      </p>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
