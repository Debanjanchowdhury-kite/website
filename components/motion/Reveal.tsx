'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

type Props = {
  children: ReactNode;
  as?: keyof JSX.IntrinsicElements;
  delay?: number;
  translate?: number;
  className?: string;
  rootMargin?: string;
};

export function Reveal({
  children,
  as: Tag = 'div',
  delay = 0,
  translate = 16,
  className = '',
  rootMargin = '0px 0px -10% 0px',
}: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin, threshold: 0.05 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [rootMargin]);

  const style: React.CSSProperties = {
    transform: visible ? 'translate3d(0,0,0)' : `translate3d(0,${translate}px,0)`,
    opacity: visible ? 1 : 0,
    transition: `transform 700ms cubic-bezier(0.16,1,0.3,1) ${delay}ms, opacity 700ms ease ${delay}ms`,
    willChange: 'transform, opacity',
  };

  return (
    // @ts-expect-error - dynamic tag
    <Tag ref={ref} style={style} className={className}>
      {children}
    </Tag>
  );
}
