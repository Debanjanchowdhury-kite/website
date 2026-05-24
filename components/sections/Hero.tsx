import { Reveal } from '@/components/motion/Reveal';
import { MagneticButton } from '@/components/motion/MagneticButton';
import { LiquidCanvas } from './LiquidCanvas';

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate overflow-hidden bg-ink-50 pb-section pt-[calc(var(--header-h)+1rem)]"
    >
      <LiquidCanvas />

      <div className="container relative">
        <div className="container-grid items-end">
          <div className="col-span-12 md:col-span-8">
            <Reveal>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-500">
                Growth · Brand · Engineering
              </p>
            </Reveal>

            <Reveal delay={80} as="h1">
              <span id="hero-heading" className="block font-display text-display-2xl text-ink-900">
                Compounding growth,{' '}
                <span className="italic text-accent">engineered.</span>
              </span>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-6 max-w-prose text-lg leading-relaxed text-ink-700">
                We build the acquisition systems, brand surface area, and measurement infrastructure
                behind some of the fastest-growing consumer and B2B companies of the last decade.
              </p>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <MagneticButton href="/contact">Start a project</MagneticButton>
                <MagneticButton href="/case-studies" variant="ghost">
                  See the work
                </MagneticButton>
              </div>
            </Reveal>
          </div>

          <Reveal delay={280} className="col-span-12 md:col-span-4 md:pl-8">
            <dl className="grid grid-cols-2 gap-y-6">
              <Stat value="3.1×" label="Median revenue lift, year one" />
              <Stat value="42" label="Active growth partners" />
              <Stat value="$2.4B" label="Pipeline influenced (TTM)" />
              <Stat value="9" label="Industry verticals" />
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <dt className="font-display text-3xl text-ink-900">{value}</dt>
      <dd className="mt-1 text-xs uppercase tracking-wider text-ink-500">{label}</dd>
    </div>
  );
}
