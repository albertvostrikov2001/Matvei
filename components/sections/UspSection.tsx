import { Brain, Globe, Microscope, Layers } from 'lucide-react';
import AnimatedSection from '@/components/shared/AnimatedSection';
import SectionHeading from '@/components/shared/SectionHeading';

const usps = [
  {
    icon: Layers,
    title: 'Системный подход',
    description: 'Не просто набор упражнений, а архитектура тела: каждый элемент программы встроен в единую систему изменений, где тренировки, питание и режим работают синхронно.',
    accent: 'Архитектура, а не хаос',
  },
  {
    icon: Brain,
    title: 'Биомеханика + питание + сон',
    description: 'Тело — это система с взаимосвязями. Работаем одновременно с движением, нутрициологией и качеством восстановления. Ни одно звено не остаётся без внимания.',
    accent: 'Три оси одновременно',
  },
  {
    icon: Globe,
    title: 'Онлайн из любой точки',
    description: 'Формат полностью удалённый — звонки, мессенджер, видео-разборы техники. Работаем из Москвы, Дубая, Берлина или маленького города — без привязки к залу.',
    accent: 'Локация не имеет значения',
  },
  {
    icon: Microscope,
    title: 'Разбор анализов',
    description: 'В VIP-форматах разбираем анализы: гормоны, биохимия, дефициты. Понимание биохимии твоего тела — это конкурентное преимущество, которое большинство тренеров игнорирует.',
    accent: 'Наука, не догадки',
  },
];

export default function UspSection() {
  return (
    <section className="py-20 lg:py-28 bg-slate-950/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <AnimatedSection>
          <SectionHeading
            label="Почему Матвей Денисов"
            title="Чем этот подход отличается от остальных"
            description="Большинство тренеров продают тренировки. Мы продаём результат — и обеспечиваем его через систему."
          />
        </AnimatedSection>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {usps.map((usp, i) => (
            <AnimatedSection key={usp.title} delay={i * 0.1}>
              <article className="group bg-slate-900 hover:bg-slate-800/80 border border-slate-800 hover:border-[#F97316]/30 rounded-2xl p-6 transition-all duration-300 h-full flex flex-col">
                <div className="w-12 h-12 bg-[#F97316]/15 rounded-xl flex items-center justify-center mb-5 group-hover:bg-[#F97316]/25 transition-colors flex-shrink-0">
                  <usp.icon className="w-6 h-6 text-[#F97316]" />
                </div>
                <h3 className="text-white font-bold text-lg mb-3">{usp.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed flex-1">{usp.description}</p>
                <div className="mt-5 pt-4 border-t border-slate-700/50">
                  <span className="text-[#F97316] text-xs font-semibold uppercase tracking-wide">{usp.accent}</span>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
