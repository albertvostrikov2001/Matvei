import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Search, Move, Utensils, Moon, Dumbbell, MessageSquare, CheckCircle } from 'lucide-react';
import AnimatedSection from '@/components/shared/AnimatedSection';
import SectionHeading from '@/components/shared/SectionHeading';
import { siteConfig } from '@/content/config/site';

export const metadata: Metadata = {
  title: 'Методика «Архитектура Тела»',
  description: 'Авторская система тренировок и здоровья: биомеханика, питание, сон, восстановление. Подробное описание 6 блоков методики Матвея Денисова.',
  alternates: { canonical: `${siteConfig.siteUrl}/metodika` },
};

const methodBlocks = [
  {
    number: '01',
    icon: Search,
    title: 'Диагностика',
    subtitle: 'Анализ тела, анализов, образа жизни',
    description: 'Всё начинается с точной диагностики. Мы проводим комплексный анализ: визуальная оценка осанки и паттернов движения, замеры тела, разбор рациона питания, анализ расписания и уровня физической активности. В VIP-формате добавляется разбор анализов крови.',
    details: [
      'Визуальная оценка осанки и выявление мышечного дисбаланса',
      'Разбор текущей программы тренировок (если есть)',
      'Аудит питания: режим, макросы, дефициты',
      'Анализ образа жизни: сон, стресс, активность',
      'Разбор анализов: гормоны, биохимия, дефициты (VIP)',
    ],
    result: 'Чёткое понимание исходной точки и причин текущих проблем',
  },
  {
    number: '02',
    icon: Move,
    title: 'Биомеханика',
    subtitle: 'Правильные движения, осанка, работа суставов',
    description: 'Биомеханика — это фундамент всего. Прежде чем добавлять нагрузку, нужно убедиться, что тело движется правильно. Неправильные паттерны движений — причина большинства болей и травм, и они же блокируют эффективность тренировок.',
    details: [
      'Анализ паттернов базовых движений: приседание, тяга, жим',
      'Работа с осанкой: грудной отдел, поясница, шея',
      'Коррекция мышечного дисбаланса через целевые упражнения',
      'Укрепление мышц-стабилизаторов позвоночника',
      'Разбор техники упражнений на видео с обратной связью',
    ],
    result: 'Свобода движений, уход болей, правильная механика нагрузок',
  },
  {
    number: '03',
    icon: Utensils,
    title: 'Питание',
    subtitle: 'Индивидуальная нутрициология',
    description: 'Питание — это не диета, это стратегия. Подход выбирается индивидуально на основе целей, образа жизни, пищевых предпочтений и анализов. Никаких универсальных протоколов — только то, что работает для конкретного человека.',
    details: [
      'Расчёт индивидуальных потребностей в калориях и макросах',
      'Составление гибкого плана питания без жёстких ограничений',
      'Работа с протоколами: LCHF, кето, интуитивное питание',
      'Рекомендации по добавкам и микронутриентам',
      'Стратегии питания в условиях занятого графика',
    ],
    result: 'Устойчивые изменения состава тела без голода и срывов',
  },
  {
    number: '04',
    icon: Moon,
    title: 'Сон и восстановление',
    subtitle: 'Протоколы сна, работа с кортизолом',
    description: 'Сон — это когда происходит большая часть адаптаций: растут мышцы, снижается жир, восстанавливается ЦНС. Без нормального сна ни тренировки, ни питание не дадут полного эффекта. Работаем с этим блоком как с отдельной системой.',
    details: [
      'Диагностика качества сна: хронотип, латентность, фазы',
      'Протокол вечерних ритуалов для быстрого засыпания',
      'Работа с кортизолом: утренний протокол, управление стрессом',
      'Рекомендации по мелатонину и другим нутрицевтикам',
      'Температурный и световой протокол для циркадных ритмов',
    ],
    result: 'Глубокий сон, быстрое засыпание, полноценное восстановление',
  },
  {
    number: '05',
    icon: Dumbbell,
    title: 'Тренинг',
    subtitle: 'Программа под цель, уровень, формат',
    description: 'Тренировочная программа разрабатывается с нуля под конкретного человека. Учитываются цель (сила, гипертрофия, жиросжигание, осанка), уровень подготовки, доступный инвентарь, расписание и текущее состояние суставов и связок.',
    details: [
      'Периодизация: линейная, волновая — в зависимости от уровня',
      'Прогрессивная нагрузка с еженедельным контролем',
      'Работа в зале, дома или с минимальным инвентарём',
      'Разминочные и заминочные протоколы под задачи',
      'Корректировки программы на основе обратной связи',
    ],
    result: 'Стабильный прогресс без перетренированности и плато',
  },
  {
    number: '06',
    icon: MessageSquare,
    title: 'Сопровождение',
    subtitle: 'Регулярная обратная связь, корректировки',
    description: 'Самая важная часть работы — это не разработка программы, а сопровождение во время её выполнения. Жизнь непредсказуема: расписание меняется, тело реагирует иначе, чем ожидалось. Я корректирую систему в реальном времени.',
    details: [
      'Ответы на вопросы в мессенджере в течение нескольких часов',
      'Разбор видео с техникой упражнений',
      'Еженедельные или двухнедельные чек-ины (в зависимости от пакета)',
      'Корректировки программы на основе прогресса и самочувствия',
      'Видеосессии в VIP и Под ключ (2 раза в месяц)',
    ],
    result: 'Системность и адаптивность — программа всегда актуальна',
  },
];

const principles = [
  'Причина важнее симптома — всегда ищем корень проблемы',
  'Устойчивость важнее скорости — строим привычки, а не временные изменения',
  'Данные важнее мнений — решения принимаются на основе анализов и обратной связи',
  'Индивидуальность — нет универсальных решений, есть правильные для конкретного человека',
];

export default function MetodikaPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-20 relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern" aria-hidden="true" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#F97316]/5 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <AnimatedSection>
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#F97316]/15 text-[#F97316] text-xs font-semibold uppercase tracking-widest mb-6 border border-[#F97316]/30">
              Авторская методика
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Архитектура Тела
            </h1>
            <p className="text-xl text-slate-300 leading-relaxed max-w-2xl mx-auto">
              Системный подход к трансформации: шесть взаимосвязанных блоков, которые вместе создают устойчивый результат.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 bg-slate-950/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <AnimatedSection>
            <div className="bg-[#F97316]/10 border border-[#F97316]/20 rounded-2xl p-8">
              <h2 className="text-white font-bold text-xl mb-4">Почему система, а не набор упражнений</h2>
              <div className="space-y-3 text-slate-300 text-sm leading-relaxed">
                <p>
                  Большинство тренеров работают с симптомами: хочешь похудеть — вот диета, хочешь мышцы — вот программа. Это работает на короткой дистанции, но не даёт устойчивого результата.
                </p>
                <p>
                  «Архитектура Тела» — это другой подход. Мы рассматриваем тело как систему с взаимосвязями: биомеханика влияет на эффективность тренировок, питание влияет на гормоны, гормоны влияют на сон, сон влияет на восстановление. Убери одно звено — и вся система даёт сбой.
                </p>
                <p>
                  Поэтому работаем со всеми шестью блоками одновременно — но с разным акцентом в зависимости от твоей ситуации.
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Method blocks */}
      <section className="py-16 lg:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <AnimatedSection>
            <SectionHeading
              label="Шесть блоков"
              title="Структура методики"
              align="left"
            />
          </AnimatedSection>

          <div className="mt-12 space-y-8">
            {methodBlocks.map((block, i) => (
              <AnimatedSection key={block.number} delay={0.1}>
                <article className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
                  <div className="grid lg:grid-cols-[280px,1fr] divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
                    {/* Left */}
                    <div className="p-6 lg:p-8 flex flex-col gap-4">
                      <div className="flex items-center gap-3">
                        <span className="text-5xl font-black text-slate-700">{block.number}</span>
                        <div className="w-10 h-10 bg-[#F97316]/15 rounded-xl flex items-center justify-center">
                          <block.icon className="w-5 h-5 text-[#F97316]" />
                        </div>
                      </div>
                      <div>
                        <h2 className="text-white font-bold text-xl">{block.title}</h2>
                        <p className="text-[#F97316] text-sm font-medium mt-0.5">{block.subtitle}</p>
                      </div>
                      <div className="mt-auto pt-3 border-t border-slate-800">
                        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide block mb-1">Результат блока</span>
                        <p className="text-slate-300 text-sm leading-relaxed">{block.result}</p>
                      </div>
                    </div>

                    {/* Right */}
                    <div className="p-6 lg:p-8">
                      <p className="text-slate-300 text-sm leading-relaxed mb-5">{block.description}</p>
                      <ul className="space-y-2">
                        {block.details.map((d) => (
                          <li key={d} className="flex items-start gap-2.5">
                            <CheckCircle className="w-4 h-4 text-[#F97316] flex-shrink-0 mt-0.5" />
                            <span className="text-slate-400 text-sm">{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="py-16 bg-slate-950/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <AnimatedSection>
            <SectionHeading
              label="Принципы"
              title="На чём держится система"
            />
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {principles.map((p, i) => (
                <div key={i} className="flex items-start gap-3 bg-slate-900 border border-slate-800 rounded-xl p-4">
                  <div className="w-6 h-6 rounded-full bg-[#F97316]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-[#F97316] font-bold text-xs">{i + 1}</span>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed">{p}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <AnimatedSection>
            <h2 className="text-3xl font-bold text-white mb-4">Хочешь попробовать систему на себе?</h2>
            <p className="text-slate-400 mb-8">Первая консультация — бесплатно. Разберём твою ситуацию и скажем, с чего начать.</p>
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
