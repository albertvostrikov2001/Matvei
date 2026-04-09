import { ClipboardList, Activity, Apple, FlaskConical, BedDouble, MessageSquare } from 'lucide-react';
import AnimatedSection from '@/components/shared/AnimatedSection';
import SectionHeading from '@/components/shared/SectionHeading';

const benefits = [
  {
    icon: ClipboardList,
    title: 'Персональный план',
    description: 'Ни одного универсального шаблона. Программа тренировок и питания разрабатывается под твою физиологию, цели, расписание и уровень подготовки. То, что работает для других — не обязательно сработает для тебя.',
  },
  {
    icon: Activity,
    title: 'Контроль биомеханики',
    description: 'Разбор техники упражнений на видео, коррекция паттернов движения, работа с осанкой. Правильная механика — это и безопасность, и эффективность. Большинство людей делают базовые упражнения неправильно годами.',
  },
  {
    icon: Apple,
    title: 'Нутрициология',
    description: 'Питание без изнурительного подсчёта калорий. Индивидуальные рекомендации на основе твоих целей, образа жизни и анализов. Кето, LCHF, интуитивное питание — выбираем то, что подходит тебе.',
  },
  {
    icon: FlaskConical,
    title: 'Разбор анализов',
    description: 'Работаем с реальной биохимией: гормональный фон, дефициты микроэлементов, воспалительные маркеры. Многие проблемы с телом имеют биохимическую причину — и её можно найти и устранить.',
  },
  {
    icon: BedDouble,
    title: 'Сон и восстановление',
    description: 'Без нормального сна тренировки и диеты дают 30% эффекта. Разрабатываем протокол сна, работаем с режимом, кортизолом, мелатонином. Восстановление — это не отдых, это активный процесс.',
  },
  {
    icon: MessageSquare,
    title: 'Сопровождение в мессенджере',
    description: 'На связи в будни (в VIP — 7 дней). Можешь задать вопрос, прислать видео с техникой или написать про самочувствие. Обратная связь — в течение нескольких часов, не через неделю.',
  },
];

export default function BenefitsSection() {
  return (
    <section className="py-20 lg:py-28 bg-slate-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <AnimatedSection>
          <SectionHeading
            label="Что входит"
            title="Что даёт работа с Матвеем"
            description="Шесть элементов, которые вместе создают системное изменение — а не разовый результат."
          />
        </AnimatedSection>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, i) => (
            <AnimatedSection key={benefit.title} delay={i * 0.08}>
              <article className="group bg-slate-900/60 hover:bg-slate-900 border border-slate-800/50 hover:border-[#F97316]/20 rounded-2xl p-6 transition-all duration-300 h-full flex flex-col gap-4">
                <div className="w-12 h-12 bg-[#F97316]/15 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[#F97316]/25 transition-colors">
                  <benefit.icon className="w-6 h-6 text-[#F97316]" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg mb-2">{benefit.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{benefit.description}</p>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
