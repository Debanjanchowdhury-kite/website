import type { Metadata } from 'next';
import Link from 'next/link';
import { caseStudies } from '@/content/case-studies';
import { buildMetadata } from '@/lib/seo';
import { Reveal } from '@/components/motion/Reveal';
import { BreadcrumbSchema } from '@/components/schema/JsonLd';

export const metadata: Metadata = buildMetadata({
  title: 'Case Studies',
  description:
    'Selected work — measurable outcomes for marketplace, healthcare, consumer hardware, and B2B SaaS brands.',
  path: '/case-studies',
});

export default function CaseStudiesIndex() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', href: '/' },
          { name: 'Case Studies', href: '/case-studies' },
        ]}
      />
      <section className="bg-ink-50 pb-section pt-[calc(var(--header-h)+3rem)]">
        <div className="container">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-500">
              Selected work
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="mt-3 max-w-prose font-display text-display-xl text-ink-900">
              Outcomes that compound, documented in public.
            </h1>
          </Reveal>

          <ul className="mt-16 space-y-12">
            {caseStudies.map((c, i) => (
              <Reveal key={c.slug} delay={i * 60}>
                <Link
                  href={`/case-studies/${c.slug}`}
                  className="group block rounded-3xl border border-ink-100 bg-white p-8 transition-all duration-300 ease-out-expo hover:border-ink-900"
                >
                  <div className="container-grid items-end">
                    <div className="col-span-12 md:col-span-7">
                      <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-500">
                        {c.client} · {c.industry}
                      </p>
                      <h2 className="mt-3 font-display text-display-lg text-ink-900 group-hover:text-accent">
                        {c.title}
                      </h2>
                      <p className="mt-4 max-w-prose text-ink-700">{c.summary}</p>
                    </div>
                    <dl className="col-span-12 mt-8 grid grid-cols-3 gap-6 md:col-span-5 md:mt-0">
                      {c.metrics.slice(0, 3).map((m) => (
                        <div key={m.label}>
                          <dt className="font-display text-2xl text-ink-900">{m.value}</dt>
                          <dd className="mt-1 text-[11px] uppercase tracking-wider text-ink-500">
                            {m.label}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
