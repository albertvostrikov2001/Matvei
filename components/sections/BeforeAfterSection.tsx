import AnimatedSection from '@/components/shared/AnimatedSection';
import SectionHeading from '@/components/shared/SectionHeading';

const examples = [
  {
    id: 'ba1',
    name: 'Алексей К.',
    age: 31,
    duration: '3 месяца',
    package: 'Под ключ',
    before: 'Хроническая боль в пояснице, +14 кг лишнего веса, сон 5–6 часов, постоянная усталость',
    after: '−14 кг, боль прошла полностью, сон нормализовался до 7–8 ч, уровень энергии вырос в 2 раза',
    beforeImageDesc: 'Фото клиента до начала работы — выраженная сутулость, лишний вес',
    afterImageDesc: 'Фото клиента через 3 месяца — прямая осанка, минус 14 кг, заметный рельеф',
  },
  {
    id: 'ba2',
    name: 'Дмитрий В.',
    age: 28,
    duration: '4 месяца',
    package: 'VIP',
    before: 'Тонкое телосложение без мышц, нарушенная осанка, периодические боли в шее',
    after: '+9 кг мышечной массы, осанка выровнялась, боли в шее прошли, уверенный вид',
    beforeImageDesc: 'Фото клиента до — явно выраженная сутулость и дефицит мышечной массы',
    afterImageDesc: 'Фото клиента через 4 месяца — хорошая осанка, виден набор мышечной массы',
  },
  {
    id: 'ba3',
    name: 'Никита Р.',
    age: 29,
    duration: '5 месяцев',
    package: 'Под ключ',
    before: '+22 кг выше нормы, апатия, нарушенный сон, минимальная двигательная активность',
    after: '−18 кг жира, нормализованный сон, активный образ жизни, без срывов в питании',
    beforeImageDesc: 'Фото клиента до — заметный лишний вес, выраженный живот',
    afterImageDesc: 'Фото клиента через 5 месяцев — минус 18 кг, плоский живот, хорошая осанка',
  },
];

export default function BeforeAfterSection() {
  return (
    <section className="py-20 lg:py-28 bg-slate-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <AnimatedSection>
          <SectionHeading
            label="До и после"
            title="До и после"
            description="Реальные трансформации клиентов. Фото добавляются с согласия."
          />
        </AnimatedSection>

        <div className="mt-14 grid lg:grid-cols-3 gap-6">
          {examples.map((ex, i) => (
            <AnimatedSection key={ex.id} delay={i * 0.1}>
              <article className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
                {/* Photos */}
                <div className="grid grid-cols-2">
                  {/* Before */}
                  <div className="relative aspect-[3/4] bg-slate-800 flex flex-col items-center justify-center p-4 border-r border-slate-700">
                    <div className="absolute top-2 left-2 px-2 py-0.5 bg-slate-700 text-slate-300 text-xs font-semibold rounded">
                      ДО
                    </div>
                    <div className="w-16 h-16 bg-slate-700 rounded-full flex items-center justify-center mb-3">
                      <span className="text-2xl">👤</span>
                    </div>
                    <p className="text-slate-500 text-xs text-center leading-snug">{ex.beforeImageDesc}</p>
                  </div>

                  {/* After */}
                  <div className="relative aspect-[3/4] bg-[#F97316]/5 flex flex-col items-center justify-center p-4">
                    <div className="absolute top-2 right-2 px-2 py-0.5 bg-[#F97316] text-white text-xs font-semibold rounded">
                      ПОСЛЕ
                    </div>
                    <div className="w-16 h-16 bg-[#F97316]/20 rounded-full flex items-center justify-center mb-3">
                      <span className="text-2xl">💪</span>
                    </div>
                    <p className="text-slate-400 text-xs text-center leading-snug">{ex.afterImageDesc}</p>
                  </div>
                </div>

                {/* Info */}
                <div className="p-5 border-t border-slate-800">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-white font-bold text-sm">{ex.name}, {ex.age} лет</span>
                    <span className="text-xs text-slate-500">{ex.duration}</span>
                  </div>

                  <div className="space-y-2">
                    <div>
                      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">До</span>
                      <p className="text-slate-400 text-xs mt-0.5 leading-relaxed">{ex.before}</p>
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-[#F97316] uppercase tracking-wide">После</span>
                      <p className="text-slate-300 text-xs mt-0.5 leading-relaxed">{ex.after}</p>
                    </div>
                  </div>

                  <div className="mt-3 pt-3 border-t border-slate-800">
                    <span className="text-xs text-slate-600">Пакет: {ex.package}</span>
                  </div>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.4} className="mt-8 text-center">
          <p className="text-slate-500 text-xs">
            * Результаты индивидуальны и зависят от исходных данных, соблюдения рекомендаций и вложенных усилий
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
