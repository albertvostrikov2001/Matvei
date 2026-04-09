import AnimatedSection from '@/components/shared/AnimatedSection';
import SectionHeading from '@/components/shared/SectionHeading';

const pains = [
  {
    emoji: '🔋',
    text: 'Просыпаешься уже уставшим. К обеду — ноль. Кофе помогает всё меньше.',
  },
  {
    emoji: '🦴',
    text: 'Спина болит постоянно. Уже привык, но знаешь — это не нормально.',
  },
  {
    emoji: '⚖️',
    text: 'Месяц "пытаешься похудеть" — результата ноль. Снова.',
  },
  {
    emoji: '🏋️',
    text: 'Ходишь в зал, но зеркало не меняется. Тренируешься — как будто впустую.',
  },
  {
    emoji: '😴',
    text: 'Спишь 7–8 часов, но утром как после боя. Сон не восстанавливает.',
  },
  {
    emoji: '🪞',
    text: 'Хочешь выглядеть лучше, но не понимаешь с чего начать и что правильно.',
  },
  {
    emoji: '⏱️',
    text: 'Нет времени разбираться в питании, тренировках, биохакинге. Голова и так занята.',
  },
  {
    emoji: '🔄',
    text: 'Пробовал диеты, зал, YouTube — ничего не прижилось. Уже не веришь, что получится.',
  },
];

export default function PainSection() {
  return (
    <section className="py-20 lg:py-28 bg-slate-950/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <AnimatedSection>
          <SectionHeading
            label="Болевые точки"
            title="Узнаёшь себя?"
            description="Если хотя бы один из этих пунктов про тебя — ты пришёл по адресу."
          />
        </AnimatedSection>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {pains.map((pain, i) => (
            <AnimatedSection key={i} delay={i * 0.07} direction="up">
              <div className="group bg-slate-900/50 hover:bg-slate-900 border border-slate-800/50 hover:border-[#F97316]/20 rounded-2xl p-5 transition-all duration-300 h-full">
                <span className="text-3xl mb-4 block">{pain.emoji}</span>
                <p className="text-slate-300 text-sm leading-relaxed">{pain.text}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.6} className="mt-10 text-center">
          <p className="text-slate-500 text-sm">
            Всё это — <span className="text-slate-300">не твоя слабость</span>. Это баги системы, которая работает неправильно. Их можно починить.
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
