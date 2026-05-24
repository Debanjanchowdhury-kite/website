import Link from 'next/link';
import { Reveal } from '@/components/motion/Reveal';
import { Parallax } from '@/components/motion/Parallax';
import { caseStudies } from '@/content/case-studies';

export function FeaturedCaseStudy() {
  const study = caseStudies[0];

  return (
    <section
      aria-labelledby="featured-heading"
      className="bg-ink-900 py-section text-ink-100"
    >
      <div className="container">
        <div className="container-grid items-center">
          <div className="col-span-12 md:col-span-7">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                Featured case study · {study.industry}
              </p>
            </Reveal>
            <Reveal delay={80} as="h2">
              <span
                id="featured-heading"
                className="mt-3 block font-display text-display-xl text-white"
              >
                {study.headline}
              </span>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-6 max-w-prose text-ink-300">{study.summary}</p>
            </Reveal>

            <Reveal delay={180}>
              <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-ink-700 pt-6">
                {study.metrics.slice(0, 3).map((m) => (
                  <div key={m.label}>
                    <dt className="font-display text-3xl text-white">{m.value}</dt>
                    <dd className="mt-1 text-xs uppercase tracking-wider text-ink-300">{m.label}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={220}>
              <Link
                href={`/case-studies/${study.slug}`}
                className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-white hover:text-accent"
              >
                Read the full story <span aria-hidden>→</span>
              </Link>
            </Reveal>
          </div>

          <div className="col-span-12 md:col-span-5">
            <Parallax speed={0.08} className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <div
                aria-hidden
                className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,#ff5b3a,transparent_55%),radial-gradient(circle_at_70%_70%,#1f7aff,transparent_55%)]"
              />
              <div className="absolute inset-0 mix-blend-overlay opacity-30 bg-[linear-gradient(45deg,#fff_25%,transparent_25%,transparent_50%,#fff_50%,#fff_75%,transparent_75%,transparent)] bg-[length:6px_6px]" />
              <div className="absolute bottom-6 left-6 right-6 rounded-xl bg-white/10 p-4 backdrop-blur">
                <p className="font-mono text-[10px] uppercase tracking-widest text-white/80">
                  {study.client}
                </p>
                <p className="mt-1 font-display text-lg text-white">{study.title}</p>
              </div>
            </Parallax>
          </div>
        </div>
      </div>
    </section>
  );
}
