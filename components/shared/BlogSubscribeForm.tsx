'use client';

import { useState } from 'react';
import { Bell, Check } from 'lucide-react';

export default function BlogSubscribeForm() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (email.includes('@')) {
      console.log('Blog subscribe:', email);
      setSubmitted(true);
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-3 py-4">
        <Check className="w-10 h-10 text-[#F97316]" />
        <p className="text-white font-semibold">Подписка оформлена!</p>
        <p className="text-slate-400 text-sm">Пришлём уведомление на {email}</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row gap-3 max-w-sm mx-auto"
      aria-label="Форма подписки на блог"
    >
      <input
        type="email"
        placeholder="твой@email.ru"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="flex-1 px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#F97316]"
        aria-label="Email для подписки"
      />
      <button
        type="submit"
        className="px-5 py-3 bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold rounded-xl transition-colors whitespace-nowrap"
      >
        Подписаться
      </button>
    </form>
  );
}
