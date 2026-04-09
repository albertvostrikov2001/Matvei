import type { Service } from '@/types';

export const services: Service[] = [
  {
    id: 'free-review',
    name: 'Бесплатный мини-разбор',
    duration: '20–30 минут',
    price: '0 ₽',
    highlighted: true,
  },
  {
    id: 'individual',
    name: 'Индивидуальное занятие',
    duration: '1 час',
    price: '2 500 ₽',
  },
  {
    id: 'posture',
    name: 'Консультация по осанке',
    duration: '1 час',
    price: '3 500 ₽',
  },
  {
    id: 'online',
    name: 'Онлайн-занятие',
    duration: '1 ч 15 мин',
    price: '2 000 ₽',
  },
];
