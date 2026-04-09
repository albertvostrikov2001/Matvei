'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface CardMetricProps {
  value: string;
  label: string;
  className?: string;
  delay?: number;
}

export default function CardMetric({ value, label, className, delay = 0 }: CardMetricProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className={cn(
        'bg-slate-800/80 backdrop-blur border border-slate-700/50 rounded-xl p-4',
        'flex flex-col items-center gap-1 text-center',
        className,
      )}
    >
      <span className="text-2xl font-bold text-[#F97316]">{value}</span>
      <span className="text-xs text-slate-400 font-medium">{label}</span>
    </motion.div>
  );
}
