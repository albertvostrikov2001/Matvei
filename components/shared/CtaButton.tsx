'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface CtaButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  className?: string;
  external?: boolean;
  type?: 'button' | 'submit';
  disabled?: boolean;
  'aria-label'?: string;
}

const baseStyles = 'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F97316] disabled:opacity-50 disabled:cursor-not-allowed';

const variants = {
  primary: 'bg-[#F97316] hover:bg-[#EA580C] text-white shadow-lg shadow-[#F97316]/25',
  ghost: 'border border-white/20 text-white hover:bg-white/10 hover:border-white/40',
  outline: 'border border-[#F97316] text-[#F97316] hover:bg-[#F97316] hover:text-white',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

export default function CtaButton({
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  children,
  className,
  external,
  type = 'button',
  disabled,
  'aria-label': ariaLabel,
}: CtaButtonProps) {
  const classes = cn(baseStyles, variants[variant], sizes[size], className);

  const MotionWrapper = ({ children: c }: { children: React.ReactNode }) => (
    <motion.span
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      className="contents"
    >
      {c}
    </motion.span>
  );

  if (href) {
    const linkProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
    return (
      <MotionWrapper>
        <Link href={href} className={classes} aria-label={ariaLabel} {...linkProps}>
          {children}
        </Link>
      </MotionWrapper>
    );
  }

  return (
    <MotionWrapper>
      <button
        type={type}
        onClick={onClick}
        className={classes}
        disabled={disabled}
        aria-label={ariaLabel}
      >
        {children}
      </button>
    </MotionWrapper>
  );
}
