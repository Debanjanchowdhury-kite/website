import Link from 'next/link';
import { Reveal } from '@/components/motion/Reveal';
import { services } from '@/content/services';

export function ServicesGrid() {
  return (
    <section
      aria-labelledby="services-heading"
      className="bg-ink-50 py-section"
    >
      <div className="container">
        <div className="container-grid">
          <div className="col-span-12 md:col-span-5">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-500">
                What we do
              </p>
            </Reveal>
            <Reveal delay={80} as="h2">
              <span
                id="services-heading"
                className="mt-3 block font-display text-display-lg text-ink-900"
              >
                Nine practices, one operating system.
              </span>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-4 max-w-measure text-ink-700">
                Each engagement is staffed from a single integrated pod — strategy, creative,
                engineering, and analytics — so insights compound instead of leaking between
                vendors.
              </p>
            </Reveal>
          </div>

          <ul className="col-span-12 mt-12 grid grid-cols-1 gap-3 md:col-span-7 md:mt-0 md:grid-cols-2">
            {services.map((service, i) => (
              <Reveal key={service.slug} delay={i * 40}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex h-full flex-col rounded-2xl border border-ink-100 bg-white p-6 transition-all duration-300 ease-out-expo hover:-translate-y-1 hover:border-ink-900"
                >
                  <span className="font-mono text-xs uppercase tracking-widest text-ink-500">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-3 font-display text-2xl text-ink-900">{service.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-700">{service.tagline}</p>
                  <span className="mt-auto pt-6 text-sm font-medium text-accent">
                    Explore →
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
