'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';
import { mainNav } from '@/content/config/navigation';
import { siteConfig } from '@/content/config/site';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMobileOpen]);

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled
            ? 'bg-slate-950/90 backdrop-blur-xl border-b border-slate-800/50 py-3'
            : 'bg-transparent py-5',
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group" aria-label="На главную">
            <div className="w-9 h-9 bg-[#F97316] rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-[#EA580C] transition-colors">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-white font-bold text-base leading-tight group-hover:text-[#F97316] transition-colors">
                {siteConfig.siteName}
              </div>
              <div className="text-slate-500 text-xs leading-tight">Архитектура Тела</div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Основная навигация" className="hidden lg:flex items-center gap-1">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
                  pathname === item.href
                    ? 'text-[#F97316] bg-[#F97316]/10'
                    : 'text-slate-300 hover:text-white hover:bg-white/5',
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={siteConfig.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-slate-400 hover:text-white transition-colors"
            >
              {siteConfig.telegramDisplay}
            </a>
            <Link
              href="/kontakty"
              className="px-5 py-2.5 bg-[#F97316] hover:bg-[#EA580C] text-white text-sm font-semibold rounded-xl transition-colors shadow-lg shadow-[#F97316]/20"
            >
              Записаться
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            aria-label={isMobileOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={isMobileOpen}
            className="lg:hidden w-10 h-10 flex items-center justify-center text-slate-300 hover:text-white transition-colors"
          >
            {isMobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-72 bg-slate-950 border-l border-slate-800 flex flex-col lg:hidden"
            >
              <div className="flex items-center justify-between p-5 border-b border-slate-800">
                <span className="text-white font-bold">Меню</span>
                <button
                  onClick={() => setIsMobileOpen(false)}
                  aria-label="Закрыть меню"
                  className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav aria-label="Мобильная навигация" className="flex-1 p-5 space-y-1">
                {mainNav.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        'flex items-center px-4 py-3 rounded-xl text-base font-medium transition-colors',
                        pathname === item.href
                          ? 'text-[#F97316] bg-[#F97316]/10'
                          : 'text-slate-300 hover:text-white hover:bg-white/5',
                      )}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="p-5 border-t border-slate-800 space-y-3">
                <a
                  href={siteConfig.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-slate-700 text-slate-300 hover:text-white hover:border-slate-500 transition-colors text-sm font-medium"
                >
                  Написать в Telegram
                </a>
                <Link
                  href="/kontakty"
                  className="flex items-center justify-center w-full py-3 bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold rounded-xl transition-colors"
                >
                  Записаться
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
