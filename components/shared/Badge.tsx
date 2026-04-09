import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'orange' | 'dark' | 'outline';
  className?: string;
}

export default function Badge({ children, variant = 'orange', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider',
        variant === 'orange' && 'bg-[#F97316]/20 text-[#F97316] border border-[#F97316]/30',
        variant === 'dark' && 'bg-slate-800 text-slate-300 border border-slate-700',
        variant === 'outline' && 'border border-[#F97316] text-[#F97316]',
        className,
      )}
    >
      {children}
    </span>
  );
}
