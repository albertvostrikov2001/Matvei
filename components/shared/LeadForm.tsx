'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface LeadFormProps {
  source?: string;
  className?: string;
  submitLabel?: string;
}

interface FormData {
  name: string;
  phone: string;
  comment: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
}

function formatPhone(value: string): string {
  const digits = value.replace(/\D/g, '');
  if (digits.length === 0) return '';

  const local = digits.startsWith('7') || digits.startsWith('8')
    ? digits.slice(1)
    : digits;

  let result = '+7';
  if (local.length > 0) result += ' (' + local.slice(0, 3);
  if (local.length >= 3) result += ') ' + local.slice(3, 6);
  if (local.length >= 6) result += '-' + local.slice(6, 8);
  if (local.length >= 8) result += '-' + local.slice(8, 10);

  return result;
}

export default function LeadForm({ source = 'general', className, submitLabel = 'Записаться на консультацию' }: LeadFormProps) {
  const [formData, setFormData] = useState<FormData>({ name: '', phone: '', comment: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [shake, setShake] = useState(false);

  function validate(): boolean {
    const newErrors: FormErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = 'Введи имя (минимум 2 символа)';
    }
    const digits = formData.phone.replace(/\D/g, '');
    if (digits.length < 11) {
      newErrors.phone = 'Введи корректный номер телефона';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) {
      setShake(true);
      setTimeout(() => setShake(false), 600);
      return;
    }

    setIsLoading(true);
    try {
      // Stub: replace with real API call
      console.log('Lead form submission:', { ...formData, source });
      // await fetch('/api/lead', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ ...formData, source }),
      // });

      await new Promise((resolve) => setTimeout(resolve, 1200));
      setIsSuccess(true);
    } finally {
      setIsLoading(false);
    }
  }

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className={cn('text-center py-8', className)}
      >
        <div className="flex justify-center mb-4">
          <CheckCircle className="w-16 h-16 text-[#F97316]" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">Заявка отправлена!</h3>
        <p className="text-slate-400">
          Матвей свяжется с тобой в течение дня и договорится о времени мини-разбора.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      animate={shake ? { x: [-6, 6, -6, 6, 0] } : {}}
      transition={{ duration: 0.4 }}
      className={cn('space-y-4', className)}
      noValidate
      aria-label="Форма записи на консультацию"
    >
      <div>
        <label htmlFor="form-name" className="block text-sm font-medium text-slate-300 mb-1.5">
          Имя <span className="text-[#F97316]">*</span>
        </label>
        <input
          id="form-name"
          type="text"
          autoComplete="given-name"
          placeholder="Как тебя зовут?"
          value={formData.name}
          onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
          className={cn(
            'w-full px-4 py-3 rounded-xl bg-slate-800 border text-white placeholder:text-slate-500',
            'focus:outline-none focus:ring-2 focus:ring-[#F97316] transition-colors',
            errors.name ? 'border-red-500' : 'border-slate-700 hover:border-slate-600',
          )}
        />
        <AnimatePresence>
          {errors.name && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-red-400 text-xs mt-1"
            >
              {errors.name}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <div>
        <label htmlFor="form-phone" className="block text-sm font-medium text-slate-300 mb-1.5">
          Телефон <span className="text-[#F97316]">*</span>
        </label>
        <input
          id="form-phone"
          type="tel"
          autoComplete="tel"
          placeholder="+7 (___) ___-__-__"
          value={formData.phone}
          onChange={(e) => setFormData((p) => ({ ...p, phone: formatPhone(e.target.value) }))}
          className={cn(
            'w-full px-4 py-3 rounded-xl bg-slate-800 border text-white placeholder:text-slate-500',
            'focus:outline-none focus:ring-2 focus:ring-[#F97316] transition-colors',
            errors.phone ? 'border-red-500' : 'border-slate-700 hover:border-slate-600',
          )}
        />
        <AnimatePresence>
          {errors.phone && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-red-400 text-xs mt-1"
            >
              {errors.phone}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <div>
        <label htmlFor="form-comment" className="block text-sm font-medium text-slate-300 mb-1.5">
          Комментарий <span className="text-slate-500 text-xs">(необязательно)</span>
        </label>
        <textarea
          id="form-comment"
          rows={3}
          placeholder="Расскажи кратко о своей ситуации или задай вопрос..."
          value={formData.comment}
          onChange={(e) => setFormData((p) => ({ ...p, comment: e.target.value }))}
          className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 hover:border-slate-600 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#F97316] transition-colors resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-4 px-6 bg-[#F97316] hover:bg-[#EA580C] disabled:opacity-70 text-white font-semibold rounded-xl transition-all duration-200 flex items-center justify-center gap-2 shadow-lg shadow-[#F97316]/25"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Отправляем...
          </>
        ) : (
          submitLabel
        )}
      </button>

      <p className="text-center text-xs text-slate-500">
        Нажимая кнопку, ты соглашаешься с{' '}
        <Link href="/privacy" className="text-slate-400 hover:text-[#F97316] underline transition-colors">
          политикой конфиденциальности
        </Link>
      </p>
    </motion.form>
  );
}
