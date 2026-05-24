import Link from 'next/link';
import type { Metadata } from 'next';
import { services } from '@/content/services';
import { buildMetadata } from '@/lib/seo';
import { Reveal } from '@/components/motion/Reveal';
import { BreadcrumbSchema } from '@/components/schema/JsonLd';

export const metadata: Metadata = buildMetadata({
  title: 'Services',
  description:
    'Nine integrated practices — performance media, SEO, lifecycle, brand, conversion design, content, web engineering, analytics, and AI activation.',
  path: '/services',
});

export default function ServicesIndex() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', href: '/' },
          { name: 'Services', href: '/services' },
        ]}
      />
      <section className="bg-ink-50 pb-section pt-[calc(var(--header-h)+3rem)]">
        <div className="container">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-500">
              Services
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-3 max-w-prose font-display text-display-xl text-ink-900">
              An integrated growth practice, modular by service.
            </h1>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-6 max-w-prose text-ink-700">
              Hire one practice or all nine. Every engagement is staffed from the same pod, with the
              same measurement stack underneath.
            </p>
          </Reveal>

          <ul className="mt-16 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={i * 40}>
                <Link
                  href={`/services/${s.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-ink-100 bg-white p-6 transition-all duration-300 ease-out-expo hover:-translate-y-1 hover:border-ink-900"
                >
                  <span className="font-mono text-xs uppercase tracking-widest text-ink-500">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h2 className="mt-3 font-display text-2xl text-ink-900">{s.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-ink-700">{s.tagline}</p>
                  <span className="mt-auto pt-6 text-sm font-medium text-accent">Explore →</span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
