'use client';

import Link from 'next/link';
import { useRef, type ReactNode } from 'react';

type Props = {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'ghost';
  className?: string;
};

export function MagneticButton({ href, children, variant = 'primary', className = '' }: Props) {
  const ref = useRef<HTMLAnchorElement | null>(null);

  const onMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = node.getBoundingClientRect();
    const x = e.clientX - (rect.left + rect.width / 2);
    const y = e.clientY - (rect.top + rect.height / 2);
    node.style.transform = `translate3d(${x * 0.18}px, ${y * 0.22}px, 0)`;
  };

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = 'translate3d(0,0,0)';
  };

  const base =
    'group relative inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium transition-colors duration-300 ease-out-expo';
  const styles =
    variant === 'primary'
      ? 'bg-ink-900 text-white hover:bg-accent'
      : 'border border-ink-900 text-ink-900 hover:bg-ink-900 hover:text-white';

  return (
    <Link
      ref={ref}
      href={href}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={`${base} ${styles} ${className}`}
      style={{
        transition: 'transform 250ms cubic-bezier(0.16,1,0.3,1), background-color 300ms, color 300ms',
        willChange: 'transform',
      }}
    >
      <span className="relative z-10">{children}</span>
      <span aria-hidden className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5">
        →
      </span>
    </Link>
  );
}
