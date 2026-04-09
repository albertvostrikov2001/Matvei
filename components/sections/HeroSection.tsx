'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, type Variants } from 'framer-motion';
import { ArrowRight, Star, MessageCircle } from 'lucide-react';
import { siteConfig } from '@/content/config/site';

const metrics = [
  { value: '+12 кг', label: 'мышечной массы' },
  { value: '−18 кг', label: 'лишнего веса' },
  { value: '−80%', label: 'боль в спине' },
  { value: '×2', label: 'уровень энергии' },
];

const stagger: { container: Variants; item: Variants } = {
  container: {
    hidden: {},
    visible: { transition: { staggerChildren: 0.13, delayChildren: 0.15 } },
  },
  item: {
    hidden: { opacity: 0, y: 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.25, 0, 0, 1] } },
  },
};

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden" aria-label="Главный экран">
      {/* ── Subtle grid background ── */}
      <div className="absolute inset-0 grid-pattern opacity-60" aria-hidden="true" />

      {/* ── Ambient glow left ── */}
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-[600px] h-[700px] bg-[#F97316]/8 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      {/* ═══════════════════════════════════
          PHOTO — right half, full-bleed
      ═══════════════════════════════════ */}
      <motion.div
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, ease: [0.25, 0, 0, 1] }}
        className="absolute inset-y-0 right-0 w-full lg:w-[52%] pointer-events-none select-none"
        aria-hidden="true"
      >
        {/* Photo */}
        <Image
          src="/images/matvei-hero.png"
          alt="Матвей Денисов — тренер по биомеханике"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 52vw"
          className="object-cover object-[center_15%]"
        />

        {/* Left-to-right gradient — blends photo into dark bg */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#0F172A]/70 lg:via-[#0F172A]/30 to-transparent" />

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#0F172A] to-transparent" />

        {/* Top fade */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#0F172A] to-transparent" />
      </motion.div>

      {/* ═══════════════════════════════════
          CONTENT
      ═══════════════════════════════════ */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full pt-28 pb-20 lg:pt-36 lg:pb-28">
        <div className="grid lg:grid-cols-2 gap-8 items-center">

          {/* ── LEFT: text ── */}
          <motion.div
            variants={stagger.container}
            initial="hidden"
            animate="visible"
            className="max-w-lg"
          >
            {/* Badge */}
            <motion.div variants={stagger.item}>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F97316]/15 border border-[#F97316]/30 text-[#F97316] text-xs font-semibold uppercase tracking-wider mb-6">
                <Star className="w-3 h-3 fill-current" />
                Методика «Архитектура Тела»
              </span>
            </motion.div>

            {/* H1 */}
            <motion.h1
              variants={stagger.item}
              className="text-[2.6rem] sm:text-5xl lg:text-[3.4rem] font-black text-white leading-[1.08] tracking-tight"
            >
              Твоё тело —{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #F97316 0%, #FB923C 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                система.
              </span>
              <br />
              Пора сделать&nbsp;апгрейд.
            </motion.h1>

            {/* Sub */}
            <motion.p
              variants={stagger.item}
              className="mt-5 text-[1.05rem] text-slate-300 leading-relaxed"
            >
              <strong className="text-white font-semibold">Матвей Денисов</strong> — тренер по биомеханике
              и специалист по здоровью тела. Помогает мужчинам прокачать форму, убрать боли
              и вернуть энергию — системно, без лишнего.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={stagger.item} className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                href="/kontakty"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#F97316] hover:bg-[#EA580C] text-white font-bold rounded-xl transition-colors shadow-2xl shadow-[#F97316]/30 text-[0.95rem]"
              >
                Записаться на бесплатную консультацию
                <ArrowRight className="w-4 h-4 flex-shrink-0" />
              </Link>
              <a
                href={siteConfig.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 border border-white/20 hover:border-white/40 text-white hover:bg-white/5 font-semibold rounded-xl transition-colors text-[0.95rem]"
              >
                <MessageCircle className="w-4 h-4 flex-shrink-0" />
                Написать в Telegram
              </a>
            </motion.div>

            {/* Social proof */}
            <motion.div variants={stagger.item} className="mt-7 flex items-center gap-3">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#F97316] text-[#F97316]" />
                ))}
              </div>
              <span className="text-slate-400 text-sm">
                Уже <strong className="text-white">200+</strong> мужчин прошли трансформацию
              </span>
            </motion.div>
          </motion.div>

          {/* ── RIGHT: floating metric cards (on top of photo) ── */}
          <div className="hidden lg:flex flex-col items-end justify-center gap-4 pr-4 pointer-events-none">
            {/* Metrics grid — bottom-right of the photo area */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.8 }}
              className="grid grid-cols-2 gap-3 w-72"
            >
              {metrics.map((m, i) => (
                <motion.div
                  key={m.value}
                  initial={{ opacity: 0, scale: 0.88 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.9 + i * 0.08 }}
                  className="bg-slate-900/75 backdrop-blur-md border border-slate-700/60 rounded-2xl p-4 text-center shadow-xl"
                >
                  <div className="text-[1.6rem] font-black text-[#F97316] leading-none">{m.value}</div>
                  <div className="text-slate-400 text-[0.72rem] mt-1 font-medium">{m.label}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* Free consultation pill */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 1.3 }}
              className="bg-[#F97316] text-white text-xs font-bold px-5 py-2.5 rounded-full shadow-lg shadow-[#F97316]/30"
            >
              🎯 Первая консультация — бесплатно
            </motion.div>
          </div>
        </div>

        {/* ── Mobile metrics (below text, above fold) ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="lg:hidden mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3"
        >
          {metrics.map((m) => (
            <div
              key={m.value}
              className="bg-slate-900/80 backdrop-blur border border-slate-700/50 rounded-xl p-3.5 text-center"
            >
              <div className="text-xl font-black text-[#F97316]">{m.value}</div>
              <div className="text-slate-400 text-xs mt-0.5">{m.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ── Scroll indicator ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-1"
        aria-hidden="true"
      >
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          className="w-px h-10 bg-gradient-to-b from-[#F97316] to-transparent rounded-full"
        />
      </motion.div>
    </section>
  );
}
