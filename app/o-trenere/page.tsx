import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Award, BookOpen, Heart, CheckCircle } from 'lucide-react';
import AnimatedSection from '@/components/shared/AnimatedSection';
import SectionHeading from '@/components/shared/SectionHeading';
import { siteConfig } from '@/content/config/site';

export const metadata: Metadata = {
  title: 'О тренере Матвее Денисове',
  description: 'Тренер по биомеханике и нутрициолог Матвей Денисов. Образование, сертификаты, подход к работе и ценности.',
  alternates: { canonical: `${siteConfig.siteUrl}/o-trenere` },
};

const certifications = [
  { name: 'NSCA — Certified Personal Trainer (CPT)', year: '2019' },
  { name: 'FMS — Functional Movement Screen (Level 1 & 2)', year: '2020' },
  { name: 'Нутрициология — базовый и продвинутый уровень', year: '2020' },
  { name: 'Биохакинг и оптимизация здоровья', year: '2021' },
  { name: 'Работа с паттернами движений (Postural Restoration Institute)', year: '2021' },
  { name: 'Специализация по спортивной нутрициологии', year: '2022' },
  { name: 'Диагностика и коррекция осанки', year: '2022' },
];

const values = [
  {
    icon: Heart,
    title: 'Честность важнее продаж',
    description: 'Если методика не подходит конкретному человеку — скажу об этом прямо. Не обещаю невозможного и не продаю воздух.',
  },
  {
    icon: BookOpen,
    title: 'Доказательный подход',
    description: 'Всё, что я рекомендую, основано на исследованиях и клинической практике. Никакой "диетологии из интернета" и тренировок по ощущениям.',
  },
  {
    icon: Award,
    title: 'Результат, а не процесс',
    description: 'Цель не в том, чтобы ты посещал сессии. Цель — чтобы ты получил результат и мог поддерживать его самостоятельно.',
  },
];

const whyThreeAxes = [
  {
    title: 'Биомеханика',
    description: 'Большинство людей тренируются с плохой техникой годами — и удивляются болям и отсутствию прогресса. Биомеханика позволяет устранить причину, а не лечить симптомы.',
  },
  {
    title: 'Нутрициология',
    description: 'Питание отвечает за 60–70% изменений состава тела. Без нутрициологии тренировки — это лишь 30% от возможного результата. Я не разделяю эти две вещи.',
  },
  {
    title: 'Сон и восстановление',
    description: 'Это третья ось, которую большинство тренеров игнорируют. Но именно во сне тело меняется. Без качественного восстановления все усилия дают лишь часть результата.',
  },
];

export default function OTrenerePage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-20 relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern" aria-hidden="true" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection direction="left">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#F97316]/15 text-[#F97316] text-xs font-semibold uppercase tracking-widest mb-6 border border-[#F97316]/30">
                О тренере
              </span>
              <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Матвей Денисов</h1>
              <p className="text-[#F97316] font-semibold text-lg mb-6">
                Тренер по биомеханике · Нутрициолог · Специалист по здоровью
              </p>
              <p className="text-slate-300 text-base leading-relaxed mb-6">
                Помогаю мужчинам 20–35 лет системно трансформировать тело и восстановить энергию. Не просто тренировки — авторская методика «Архитектура Тела», которая работает с телом как с единой системой.
              </p>
              <p className="text-slate-400 text-sm leading-relaxed">
                За 6+ лет практики прошёл путь от классического персонального тренера до специалиста, который объединяет биомеханику, нутрициологию и оптимизацию восстановления в единый подход. Работаю только с мужчинами — это моя специализация, и я делаю её хорошо.
              </p>
            </AnimatedSection>

            <AnimatedSection direction="right" delay={0.2}>
              <div className="relative">
                <div className="aspect-[4/5] bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
                  <Image
                    src="/images/matvei-hero.png"
                    alt="Матвей Денисов — тренер по биомеханике"
                    fill
                    className="object-cover object-[center_10%]"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  {/* Bottom gradient */}
                  <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-900/80 to-transparent" />
                </div>

                {/* Stats */}
                <div className="absolute -bottom-4 -left-4 bg-slate-900 border border-slate-700 rounded-xl p-4 shadow-xl">
                  <div className="text-2xl font-black text-[#F97316]">6+</div>
                  <div className="text-slate-400 text-xs">лет практики</div>
                </div>
                <div className="absolute -top-4 -right-4 bg-slate-900 border border-slate-700 rounded-xl p-4 shadow-xl">
                  <div className="text-2xl font-black text-[#F97316]">200+</div>
                  <div className="text-slate-400 text-xs">клиентов</div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Bio */}
      <section className="py-16 bg-slate-950/50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <AnimatedSection>
            <h2 className="text-2xl font-bold text-white mb-6">История</h2>
            <div className="space-y-4 text-slate-300 text-sm leading-relaxed">
              <p>
                Я начинал как обычный тренер в зале — программы, упражнения, контроль веса. Это работало, но со временем стало понятно: большинство клиентов получали временный результат, а потом возвращались к исходной точке. Чего-то не хватало.
              </p>
              <p>
                Следующие несколько лет я погрузился в изучение биомеханики, нутрициологии и восстановления. Прошёл сертификации NSCA, FMS, получил квалификацию в нутрициологии. Постепенно сформировалось понимание: тело — это система, и её нельзя улучшить, воздействуя только на одну составляющую.
              </p>
              <p>
                Так появилась «Архитектура Тела» — авторская методика, которая работает с тремя осями одновременно: биомеханикой, питанием и восстановлением. Это позволяет получать результаты, которые остаются надолго.
              </p>
              <p>
                Сегодня работаю исключительно онлайн — это позволяет работать с мужчинами из любой точки мира и не привязываться к расписанию зала. Специализируюсь только на мужчинах — это осознанное решение: мужская физиология, запросы и психология работы отличаются от женских, и быть экспертом в одном лучше, чем середнячком во всём.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <AnimatedSection>
            <SectionHeading
              label="Образование"
              title="Сертификаты и квалификации"
              align="left"
            />
            <div className="mt-8 space-y-3">
              {certifications.map((cert, i) => (
                <div key={i} className="flex items-start gap-3 bg-slate-900 border border-slate-800 rounded-xl p-4">
                  <CheckCircle className="w-5 h-5 text-[#F97316] flex-shrink-0 mt-0.5" />
                  <div className="flex-1 flex items-start justify-between gap-3">
                    <span className="text-slate-300 text-sm">{cert.name}</span>
                    <span className="text-slate-500 text-xs flex-shrink-0">{cert.year}</span>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-slate-600 text-xs mt-4">* Демо-список для презентации. Будет заменён на реальные данные.</p>
          </AnimatedSection>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-slate-950/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <AnimatedSection>
            <SectionHeading label="Ценности" title="Как я работаю" />
            <div className="mt-10 grid sm:grid-cols-3 gap-6">
              {values.map((v) => (
                <div key={v.title} className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                  <div className="w-11 h-11 bg-[#F97316]/15 rounded-xl flex items-center justify-center mb-4">
                    <v.icon className="w-5 h-5 text-[#F97316]" />
                  </div>
                  <h3 className="text-white font-bold mb-2">{v.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{v.description}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Why 3 axes */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <AnimatedSection>
            <SectionHeading label="Философия" title="Почему три оси — биомеханика, питание, сон" align="left" />
            <div className="mt-8 space-y-4">
              {whyThreeAxes.map((item) => (
                <div key={item.title} className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex gap-4">
                  <div className="w-2 h-2 rounded-full bg-[#F97316] flex-shrink-0 mt-2" />
                  <div>
                    <h3 className="text-white font-bold mb-1">{item.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-slate-950/50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <AnimatedSection>
            <h2 className="text-3xl font-bold text-white mb-4">Готов к системной работе?</h2>
            <p className="text-slate-400 mb-8">Запишись на бесплатную консультацию — познакомимся и разберём твою ситуацию.</p>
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
