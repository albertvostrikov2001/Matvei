import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  className?: string;
  align?: 'left' | 'center';
  titleClassName?: string;
}

export default function SectionHeading({
  label,
  title,
  description,
  className,
  align = 'center',
  titleClassName,
}: SectionHeadingProps) {
  const isCenter = align === 'center';

  return (
    <div className={cn(isCenter ? 'text-center' : 'text-left', 'max-w-3xl', isCenter && 'mx-auto', className)}>
      {label && (
        <span className="inline-block text-[#F97316] text-sm font-semibold uppercase tracking-widest mb-3">
          {label}
        </span>
      )}
      <h2 className={cn('text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight', titleClassName)}>
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-lg text-slate-400 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
