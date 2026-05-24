import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { services, getService } from '@/content/services';
import { buildMetadata } from '@/lib/seo';
import { Reveal } from '@/components/motion/Reveal';
import { MagneticButton } from '@/components/motion/MagneticButton';
import {
  BreadcrumbSchema,
  FAQSchema,
  ServiceSchema,
} from '@/components/schema/JsonLd';

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = getService(params.slug);
  if (!service) return buildMetadata({ title: 'Not found', description: '', noindex: true });
  return buildMetadata({
    title: service.name,
    description: service.summary,
    path: `/services/${service.slug}`,
  });
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = getService(params.slug);
  if (!service) notFound();

  return (
    <>
      <ServiceSchema
        name={service.name}
        description={service.summary}
        slug={service.slug}
        serviceType={service.serviceType}
      />
      <FAQSchema faqs={service.faqs} />
      <BreadcrumbSchema
        items={[
          { name: 'Home', href: '/' },
          { name: 'Services', href: '/services' },
          { name: service.name, href: `/services/${service.slug}` },
        ]}
      />

      {/* F-pattern editorial layout */}
      <article className="bg-ink-50 pb-section pt-[calc(var(--header-h)+3rem)]">
        <div className="container">
          <nav aria-label="Breadcrumb" className="mb-8 text-xs uppercase tracking-widest text-ink-500">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link href="/">Home</Link></li>
              <li aria-hidden>/</li>
              <li><Link href="/services">Services</Link></li>
              <li aria-hidden>/</li>
              <li className="text-ink-900">{service.name}</li>
            </ol>
          </nav>

          <div className="container-grid">
            <header className="col-span-12 md:col-span-8">
              <Reveal>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                  {service.serviceType}
                </p>
              </Reveal>
              <Reveal delay={80}>
                <h1 className="mt-3 font-display text-display-xl text-ink-900">{service.name}</h1>
              </Reveal>
              <Reveal delay={140}>
                <p className="mt-6 max-w-prose text-xl leading-relaxed text-ink-700">
                  {service.summary}
                </p>
              </Reveal>
              <Reveal delay={200}>
                <div className="mt-8 flex flex-wrap gap-4">
                  <MagneticButton href="/contact">Start a project</MagneticButton>
                </div>
              </Reveal>
            </header>

            <aside className="col-span-12 md:col-span-4 md:pl-8">
              <Reveal delay={220}>
                <div className="rounded-2xl border border-ink-100 bg-white p-6">
                  <p className="font-mono text-xs uppercase tracking-widest text-ink-500">
                    Outcomes
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-ink-900">
                    {service.outcomes.map((o) => (
                      <li key={o} className="flex items-start gap-2">
                        <span aria-hidden className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </article>

      <section aria-labelledby="methodology-heading" className="bg-white py-section">
        <div className="container">
          <div className="container-grid">
            <div className="col-span-12 md:col-span-4">
              <Reveal>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-500">
                  Methodology
                </p>
              </Reveal>
              <Reveal delay={80}>
                <h2 id="methodology-heading" className="mt-3 font-display text-display-lg text-ink-900">
                  How we work.
                </h2>
              </Reveal>
            </div>

            <ol className="col-span-12 md:col-span-8 space-y-6">
              {service.methodology.map((m, i) => (
                <Reveal key={m.title} delay={i * 60} as="li">
                  <div className="rounded-2xl border border-ink-100 bg-ink-50 p-6">
                    <p className="font-mono text-xs uppercase tracking-widest text-ink-500">
                      Step {String(i + 1).padStart(2, '0')}
                    </p>
                    <h3 className="mt-2 font-display text-2xl text-ink-900">{m.title}</h3>
                    <p className="mt-2 max-w-prose text-ink-700">{m.body}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="bg-ink-50 py-section">
        <div className="container">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-500">FAQ</p>
          </Reveal>
          <Reveal delay={80}>
            <h2 id="faq-heading" className="mt-3 max-w-prose font-display text-display-lg text-ink-900">
              Questions we get asked.
            </h2>
          </Reveal>

          <ul className="mt-12 divide-y divide-ink-100 border-y border-ink-100">
            {service.faqs.map((f, i) => (
              <Reveal key={f.question} delay={i * 40} as="li">
                <details className="group py-6">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6">
                    <span className="font-display text-xl text-ink-900">{f.question}</span>
                    <span
                      aria-hidden
                      className="mt-1 inline-block h-5 w-5 flex-shrink-0 text-ink-500 transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-4 max-w-prose text-ink-700">{f.answer}</p>
                </details>
              </Reveal>
            ))}
          </ul>

          <aside className="mt-12 rounded-2xl bg-white p-8">
            <p className="font-mono text-xs uppercase tracking-widest text-ink-500">
              Related practices
            </p>
            <ul className="mt-4 flex flex-wrap gap-3">
              {services
                .filter((s) => s.slug !== service.slug)
                .slice(0, 4)
                .map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.slug}`}
                      className="inline-block rounded-full border border-ink-100 px-4 py-2 text-sm text-ink-900 hover:border-ink-900"
                    >
                      {s.name}
                    </Link>
                  </li>
                ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
