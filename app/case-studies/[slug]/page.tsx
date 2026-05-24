import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { caseStudies, getCaseStudy } from '@/content/case-studies';
import { buildMetadata } from '@/lib/seo';
import { Reveal } from '@/components/motion/Reveal';
import { Parallax } from '@/components/motion/Parallax';
import { MagneticButton } from '@/components/motion/MagneticButton';
import { BreadcrumbSchema, CaseStudySchema } from '@/components/schema/JsonLd';

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const study = getCaseStudy(params.slug);
  if (!study) return buildMetadata({ title: 'Not found', description: '', noindex: true });
  return buildMetadata({
    title: study.title,
    description: study.summary,
    path: `/case-studies/${study.slug}`,
    type: 'article',
    image: study.cover,
  });
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const study = getCaseStudy(params.slug);
  if (!study) notFound();

  return (
    <>
      <CaseStudySchema
        title={study.title}
        slug={study.slug}
        client={study.client}
        summary={study.summary}
        datePublished={study.datePublished}
        image={study.cover}
      />
      <BreadcrumbSchema
        items={[
          { name: 'Home', href: '/' },
          { name: 'Case Studies', href: '/case-studies' },
          { name: study.title, href: `/case-studies/${study.slug}` },
        ]}
      />

      <article>
        <header className="relative isolate overflow-hidden bg-ink-900 pb-section pt-[calc(var(--header-h)+3rem)] text-white">
          <Parallax
            speed={0.06}
            className="absolute inset-0 -z-10 opacity-50 [background:radial-gradient(circle_at_20%_30%,#ff5b3a,transparent_50%),radial-gradient(circle_at_80%_60%,#1f7aff,transparent_55%)]"
          >
            <span className="sr-only" />
          </Parallax>
          <div className="container">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                {study.client} · {study.industry}
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-3 max-w-prose font-display text-display-2xl text-white">
                {study.headline}
              </h1>
            </Reveal>
          </div>
        </header>

        <section aria-label="Outcomes" className="bg-white py-section">
          <div className="container">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-500">
                Outcomes
              </p>
            </Reveal>
            <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
              {study.metrics.map((m, i) => (
                <Reveal key={m.label} delay={i * 60}>
                  <dt className="font-display text-display-lg text-ink-900">{m.value}</dt>
                  <dd className="mt-2 text-sm text-ink-500">{m.label}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </section>

        <section className="bg-ink-50 py-section">
          <div className="container">
            <div className="container-grid">
              <div className="col-span-12 md:col-span-3 md:sticky md:top-32 md:self-start">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-500">
                  The story
                </p>
              </div>
              <div className="col-span-12 space-y-12 md:col-span-9">
                {study.chapters.map((ch, i) => (
                  <Reveal key={ch.title} delay={i * 60} as="section">
                    <h2 className="font-display text-display-lg text-ink-900">{ch.title}</h2>
                    <p className="mt-4 max-w-prose text-lg leading-relaxed text-ink-700">
                      {ch.body}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-section">
          <div className="container">
            <Reveal>
              <h2 className="max-w-prose font-display text-display-lg text-ink-900">
                More work like this →
              </h2>
            </Reveal>
            <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {caseStudies
                .filter((c) => c.slug !== study.slug)
                .map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/case-studies/${c.slug}`}
                      className="group block rounded-2xl border border-ink-100 p-6 transition-all hover:border-ink-900"
                    >
                      <p className="font-mono text-xs uppercase tracking-widest text-ink-500">
                        {c.client}
                      </p>
                      <p className="mt-2 font-display text-2xl text-ink-900 group-hover:text-accent">
                        {c.title}
                      </p>
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </section>

        <section className="bg-accent py-section text-white">
          <div className="container text-center">
            <h2 className="mx-auto max-w-prose font-display text-display-xl text-white">
              Want a number like this on your roadmap?
            </h2>
            <div className="mt-8 flex justify-center">
              <MagneticButton href="/contact">Book a diagnostic</MagneticButton>
            </div>
          </div>
        </section>
      </article>
    </>
  );
}
