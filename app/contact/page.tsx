import type { Metadata } from 'next';
import { LeadForm } from '@/components/forms/LeadForm';
import { buildMetadata } from '@/lib/seo';
import { Reveal } from '@/components/motion/Reveal';
import { BreadcrumbSchema } from '@/components/schema/JsonLd';
import { site } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'Contact',
  description: 'Tell us about your business. A partner will respond within one business day.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Home', href: '/' },
          { name: 'Contact', href: '/contact' },
        ]}
      />
      <section className="bg-ink-50 pb-section pt-[calc(var(--header-h)+3rem)]">
        <div className="container">
          <div className="container-grid">
            <div className="col-span-12 md:col-span-5">
              <Reveal>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-500">
                  Contact
                </p>
              </Reveal>
              <Reveal delay={80}>
                <h1 className="mt-3 font-display text-display-xl text-ink-900">
                  Tell us what you&apos;re working on.
                </h1>
              </Reveal>
              <Reveal delay={140}>
                <p className="mt-6 max-w-measure text-ink-700">
                  Send a few sentences. A partner will respond within one business day with a short
                  diagnostic and either a calendar link — or an honest referral if we&apos;re not the
                  right fit.
                </p>
              </Reveal>

              <Reveal delay={200}>
                <dl className="mt-10 space-y-4 border-t border-ink-100 pt-6 text-sm">
                  <div>
                    <dt className="font-mono text-xs uppercase tracking-widest text-ink-500">
                      Email
                    </dt>
                    <dd>
                      <a className="text-ink-900 hover:text-accent" href={`mailto:${site.email}`}>
                        {site.email}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-xs uppercase tracking-widest text-ink-500">
                      Studio
                    </dt>
                    <dd className="text-ink-900">
                      {site.address.street}, {site.address.city}, {site.address.region}{' '}
                      {site.address.postal}
                    </dd>
                  </div>
                </dl>
              </Reveal>
            </div>

            <div className="col-span-12 md:col-span-7">
              <Reveal delay={120}>
                <LeadForm />
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
