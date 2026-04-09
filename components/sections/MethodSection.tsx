import Link from 'next/link';
import { ArrowRight, Search, Move, Utensils, Moon, Dumbbell, MessageSquare } from 'lucide-react';
import AnimatedSection from '@/components/shared/AnimatedSection';
import SectionHeading from '@/components/shared/SectionHeading';

const methodBlocks = [
  {
    number: '01',
    icon: Search,
    title: 'Диагностика',
    description: 'Комплексный анализ тела: измерения, анализ осанки и паттернов движений, разбор анализов крови, оценка питания и образа жизни. Это фундамент — без точного диагноза нет точного решения.',
  },
  {
    number: '02',
    icon: Move,
    title: 'Биомеханика',
    description: 'Правильные паттерны движений, работа суставов, коррекция осанки и мышечного дисбаланса. Тело должно двигаться эффективно и без боли — это первичная задача перед любыми нагрузками.',
  },
  {
    number: '03',
    icon: Utensils,
    title: 'Питание',
    description: 'Индивидуальная нутрициологическая стратегия: макросы, микроэлементы, режим питания, работа с воспалением. Без жёстких диет и подсчёта каждой калории — но с чёткой системой.',
  },
  {
    number: '04',
    icon: Moon,
    title: 'Сон и восстановление',
    description: 'Протоколы нормализации сна, снижение кортизола, работа с хроническим стрессом. Восстановление — это не пассивное ожидание, а активный биологический процесс, которым можно управлять.',
  },
  {
    number: '05',
    icon: Dumbbell,
    title: 'Тренинг',
    description: 'Персональная программа под твою цель (сила, гипертрофия, жиросжигание, осанка), доступный инвентарь и уровень подготовки. Прогрессивная нагрузка с еженедельной корректировкой.',
  },
  {
    number: '06',
    icon: MessageSquare,
    title: 'Сопровождение',
    description: 'Регулярная обратная связь, разбор техники на видео, корректировки программы. Не бросаю после отправки плана — работаем до результата, адаптируя систему под реальную жизнь.',
  },
];

export default function MethodSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <AnimatedSection>
          <SectionHeading
            label="Методика"
            title={'Авторская система «Архитектура Тела»'}
            description="Шесть взаимосвязанных блоков, которые работают как единая система. Убери один — и вся архитектура даёт сбой."
          />
        </AnimatedSection>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {methodBlocks.map((block, i) => (
            <AnimatedSection key={block.number} delay={i * 0.08}>
              <article className="group relative bg-slate-900/60 hover:bg-slate-900 border border-slate-800/50 hover:border-[#F97316]/20 rounded-2xl p-6 transition-all duration-300 h-full flex flex-col">
                {/* Number */}
                <span className="absolute top-4 right-5 text-5xl font-black text-slate-800 select-none group-hover:text-slate-700 transition-colors">
                  {block.number}
                </span>

                <div className="w-11 h-11 bg-[#F97316]/15 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#F97316]/25 transition-colors flex-shrink-0">
                  <block.icon className="w-5 h-5 text-[#F97316]" />
                </div>

                <h3 className="text-white font-bold text-lg mb-2 pr-8">{block.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed flex-1">{block.description}</p>
              </article>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.5} className="mt-10 text-center">
          <Link
            href="/metodika"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#F97316]/10 hover:bg-[#F97316]/20 border border-[#F97316]/30 hover:border-[#F97316]/50 text-[#F97316] rounded-xl transition-colors text-sm font-medium group"
          >
            Подробнее о методике
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
