import { Briefcase, Monitor, TrendingUp, Dumbbell, AlertCircle, Moon } from 'lucide-react';
import AnimatedSection from '@/components/shared/AnimatedSection';
import SectionHeading from '@/components/shared/SectionHeading';
import { cn } from '@/lib/utils';

const avatars = [
  {
    icon: Briefcase,
    title: 'Занятой руководитель',
    description: 'Работаешь по 10–14 часов, некогда думать о себе. Физическая форма деградирует, энергии едва хватает на работу.',
    tag: 'Нет времени',
  },
  {
    icon: Monitor,
    title: 'IT-специалист',
    description: 'Сидячая работа, боль в спине и шее стала нормой. Хочется и убрать дискомфорт, и выглядеть лучше.',
    tag: 'Боль в спине',
  },
  {
    icon: TrendingUp,
    title: 'Предприниматель',
    description: 'Бизнес забирает всё, на себя ничего не остаётся. Тело и энергия — последнее, о чём думаешь, хотя должны быть первым.',
    tag: 'Нет энергии',
  },
  {
    icon: Dumbbell,
    title: 'Хочу форму',
    description: 'Хочешь выглядеть хорошо — чтобы нравиться себе в зеркале, чувствовать уверенность. Пробовал, но без системы — не идёт.',
    tag: 'Эстетика',
  },
  {
    icon: AlertCircle,
    title: 'Проблемы с осанкой',
    description: 'Годы за столом сделали своё дело. Сутулость, скованность, иногда головные боли. Знаешь, что это не норма.',
    tag: 'Осанка',
  },
  {
    icon: Moon,
    title: 'Плохой сон',
    description: 'Засыпаешь поздно, просыпаешься разбитым. После сна нет ощущения отдыха. Это бьёт по работоспособности каждый день.',
    tag: 'Восстановление',
  },
];

export default function AudienceSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <AnimatedSection>
          <SectionHeading
            label="Для кого"
            title="Этот подход для тебя, если..."
            description="Работаю с мужчинами 20–35 лет, у которых есть конкретный запрос и готовность работать системно."
          />
        </AnimatedSection>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {avatars.map((avatar, i) => (
            <AnimatedSection key={avatar.title} delay={i * 0.08}>
              <article className={cn(
                'group relative bg-slate-900/60 hover:bg-slate-900 border border-slate-800/50 hover:border-slate-700 rounded-2xl p-6 transition-all duration-300',
                'flex gap-4 items-start',
              )}>
                <div className="w-10 h-10 bg-[#F97316]/15 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[#F97316]/25 transition-colors">
                  <avatar.icon className="w-5 h-5 text-[#F97316]" />
                </div>
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-white font-semibold text-base">{avatar.title}</h3>
                    <span className="flex-shrink-0 text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
                      {avatar.tag}
                    </span>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed">{avatar.description}</p>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
