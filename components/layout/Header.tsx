'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { nav, site } from '@/lib/site';
import { MegaMenu } from './MegaMenu';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      data-scrolled={scrolled}
      className="sticky top-0 z-40 transition-[background-color,backdrop-filter,box-shadow] duration-300 ease-out-expo
        data-[scrolled=true]:bg-ink-50/80 data-[scrolled=true]:backdrop-blur-md
        data-[scrolled=true]:shadow-[0_1px_0_rgba(11,13,18,0.06)]"
    >
      <div className="container flex items-center justify-between gap-8 py-4">
        <Link href="/" className="flex items-center gap-2 font-display text-xl tracking-tight">
          <span
            aria-hidden
            className="inline-block h-7 w-7 rounded-md bg-ink-900 text-center font-mono text-sm leading-7 text-accent"
          >
            N
          </span>
          <span>{site.name}</span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.primary.map((item) => {
              const hasMega = 'megaSections' in item && item.megaSections;
              return (
                <li
                  key={item.href}
                  onMouseEnter={() => hasMega && setOpenMenu(item.label)}
                  onMouseLeave={() => hasMega && setOpenMenu(null)}
                  className="relative"
                >
                  <Link
                    href={item.href}
                    className="inline-block rounded-md px-3 py-2 text-sm font-medium text-ink-700 transition-colors hover:text-ink-900"
                    aria-expanded={hasMega ? openMenu === item.label : undefined}
                  >
                    {item.label}
                  </Link>
                  {hasMega && openMenu === item.label && (
                    <MegaMenu sections={item.megaSections!} />
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-ink-900 px-5 py-2.5 text-sm font-medium text-white transition-transform duration-300 ease-out-expo hover:-translate-y-0.5"
          >
            Start a project
            <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5">
              →
            </span>
          </Link>
        </div>

        <button
          type="button"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label="Toggle navigation"
          onClick={() => setMobileOpen((s) => !s)}
          className="lg:hidden rounded-md p-2 text-ink-900"
        >
          <span className="block h-0.5 w-5 bg-current" />
          <span className="mt-1.5 block h-0.5 w-5 bg-current" />
          <span className="mt-1.5 block h-0.5 w-5 bg-current" />
        </button>
      </div>

      {mobileOpen && (
        <div id="mobile-nav" className="lg:hidden border-t border-ink-100 bg-ink-50">
          <ul className="container flex flex-col gap-1 py-4">
            {nav.primary.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block rounded-md px-2 py-2 text-base font-medium text-ink-900"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="mt-2">
              <Link
                href="/contact"
                className="block rounded-full bg-ink-900 px-5 py-3 text-center text-sm font-medium text-white"
              >
                Start a project
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
