import Link from 'next/link';
import { Zap, Phone, MessageCircle, Mail } from 'lucide-react';
import { siteConfig } from '@/content/config/site';
import { mainNav, legalNav } from '@/content/config/navigation';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4 group" aria-label="На главную">
              <div className="w-9 h-9 bg-[#F97316] rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-white font-bold text-base leading-tight">Матвей Денисов</div>
                <div className="text-slate-500 text-xs leading-tight">Архитектура Тела</div>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Тренер по биомеханике и специалист по здоровью тела. Помогаю мужчинам прокачать форму, убрать боли и вернуть энергию — системно.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Разделы</h3>
            <nav aria-label="Навигация в подвале">
              <ul className="space-y-2.5">
                {mainNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-slate-400 hover:text-white text-sm transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/blog" className="text-slate-400 hover:text-white text-sm transition-colors">
                    Блог
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Документы</h3>
            <ul className="space-y-2.5">
              {legalNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-400 hover:text-white text-sm transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Контакты</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex items-center gap-2.5 text-slate-400 hover:text-white text-sm transition-colors group"
                >
                  <Phone className="w-4 h-4 text-[#F97316] flex-shrink-0" />
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-slate-400 hover:text-white text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#F97316] flex-shrink-0" />
                  {siteConfig.telegramDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-2.5 text-slate-400 hover:text-white text-sm transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#F97316] flex-shrink-0" />
                  {siteConfig.email}
                </a>
              </li>
            </ul>
            <Link
              href="/kontakty"
              className="mt-5 inline-flex items-center px-5 py-2.5 bg-[#F97316] hover:bg-[#EA580C] text-white text-sm font-semibold rounded-xl transition-colors"
            >
              Записаться
            </Link>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © {currentYear} Матвей Денисов. Все права защищены.
          </p>
          <p className="text-slate-600 text-xs">
            Информация на сайте не является медицинской консультацией
          </p>
        </div>
      </div>
    </footer>
  );
}
