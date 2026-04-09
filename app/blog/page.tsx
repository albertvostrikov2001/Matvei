import type { Metadata } from 'next';
import { Clock, BookOpen, Bell } from 'lucide-react';
import AnimatedSection from '@/components/shared/AnimatedSection';
import BlogSubscribeForm from '@/components/shared/BlogSubscribeForm';
import { siteConfig } from '@/content/config/site';

export const metadata: Metadata = {
  title: 'Блог — скоро',
  description: 'Блог Матвея Денисова о биомеханике, нутрициологии и системном подходе к здоровью мужчины. Скоро.',
  alternates: { canonical: `${siteConfig.siteUrl}/blog` },
};

const upcomingPosts = [
  {
    category: 'Биомеханика',
    title: 'Почему болит спина у IT-специалистов и что с этим делать',
    description: 'Разбор типичных паттернов: гиперлордоз, синдром нижнего скрещивания, слабые ягодичные. Практические упражнения.',
    readTime: '8 мин',
  },
  {
    category: 'Нутрициология',
    title: '5 дефицитов, которые убивают твою энергию',
    description: 'Ферритин, Д3, магний, B12 и цинк — как выглядит дефицит, как его найти и как устранить без лекарств.',
    readTime: '10 мин',
  },
  {
    category: 'Восстановление',
    title: 'Протокол сна: как засыпать за 10 минут и просыпаться бодрым',
    description: 'Практическая система оптимизации сна без снотворных и дорогих гаджетов. Основано на хронобиологии.',
    readTime: '12 мин',
  },
];

export default function BlogPage() {
  return (
    <>
      <section className="pt-32 pb-20 lg:pt-44 lg:pb-28 relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern" aria-hidden="true" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          <AnimatedSection className="text-center mb-16">
            <div className="w-20 h-20 bg-[#F97316]/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <BookOpen className="w-10 h-10 text-[#F97316]" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Блог скоро</h1>
            <p className="text-xl text-slate-300 max-w-xl mx-auto">
              Готовлю материалы о биомеханике, питании и системном подходе к здоровью мужчины. Без воды — только то, что работает.
            </p>
          </AnimatedSection>

          {/* Upcoming posts */}
          <AnimatedSection delay={0.2}>
            <h2 className="text-xl font-bold text-white mb-6">Ближайшие статьи</h2>
            <div className="grid sm:grid-cols-3 gap-5 mb-12">
              {upcomingPosts.map((post, i) => (
                <div key={i} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 relative overflow-hidden">
                  <div className="absolute top-3 right-3 px-2 py-0.5 bg-slate-800 text-slate-500 text-xs rounded-full flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </div>
                  <span className="text-xs font-semibold text-[#F97316] uppercase tracking-wide block mb-2">{post.category}</span>
                  <h3 className="text-white font-bold text-sm leading-snug mb-2">{post.title}</h3>
                  <p className="text-slate-500 text-xs leading-relaxed">{post.description}</p>
                  <div className="mt-4 text-xs text-slate-600 italic">Скоро...</div>
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* Email subscribe */}
          <AnimatedSection delay={0.3}>
            <div className="bg-slate-900 border border-[#F97316]/20 rounded-2xl p-8 text-center">
              <Bell className="w-10 h-10 text-[#F97316] mx-auto mb-4" />
              <h2 className="text-white font-bold text-xl mb-2">Получи уведомление о запуске</h2>
              <p className="text-slate-400 text-sm mb-6 max-w-sm mx-auto">
                Оставь email — и ты первым узнаешь, когда выйдет первая статья.
              </p>
              <BlogSubscribeForm />
              <p className="text-slate-600 text-xs mt-3">Без спама. Только важные материалы.</p>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
