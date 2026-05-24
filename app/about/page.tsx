import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import { Reveal } from '@/components/motion/Reveal';
import { BreadcrumbSchema } from '@/components/schema/JsonLd';

export const metadata: Metadata = buildMetadata({
  title: 'About',
  description:
    'A growth studio founded in 2017. Operators, engineers, and editors building category-defining brands.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', href: '/' },
          { name: 'About', href: '/about' },
        ]}
      />
      <section className="bg-ink-50 pb-section pt-[calc(var(--header-h)+3rem)]">
        <div className="container">
          <div className="container-grid">
            <header className="col-span-12 md:col-span-8">
              <Reveal>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-500">About</p>
              </Reveal>
              <Reveal delay={80}>
                <h1 className="mt-3 font-display text-display-xl text-ink-900">
                  Operators, engineers, and editors — under one roof.
                </h1>
              </Reveal>
              <Reveal delay={140}>
                <p className="mt-6 max-w-prose text-lg leading-relaxed text-ink-700">
                  Northbound was founded in 2017 by a team that had run growth inside category
                  leaders and wanted to bring that level of rigor to founders who didn&apos;t yet
                  have it in-house. Today, we partner with 42 active brands across nine industries.
                </p>
              </Reveal>
            </header>
          </div>

          <div className="container-grid mt-section">
            <div className="col-span-12 md:col-span-4">
              <Reveal>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-500">
                  Principles
                </p>
              </Reveal>
            </div>
            <ul className="col-span-12 md:col-span-8 space-y-8">
              {[
                {
                  k: 'Compound the work',
                  v: 'Every quarter should leave behind infrastructure that makes the next one cheaper.',
                },
                {
                  k: 'Measure what moves the P&L',
                  v: 'Last-click is a story, not an answer. We hold ourselves to incrementality.',
                },
                {
                  k: 'Ship like a product team',
                  v: 'Marketing is a system, not a deliverable. We work in sprints, ship code, and write postmortems.',
                },
                {
                  k: 'Exit gracefully',
                  v: 'Our best engagements end with our partners not needing us anymore.',
                },
              ].map((p, i) => (
                <Reveal key={p.k} delay={i * 60} as="li">
                  <h2 className="font-display text-2xl text-ink-900">{p.k}</h2>
                  <p className="mt-2 max-w-prose text-ink-700">{p.v}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
