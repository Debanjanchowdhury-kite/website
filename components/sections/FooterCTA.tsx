import { Reveal } from '@/components/motion/Reveal';
import { MagneticButton } from '@/components/motion/MagneticButton';

export function FooterCTA() {
  return (
    <section
      aria-labelledby="footer-cta-heading"
      className="relative isolate overflow-hidden bg-accent py-section text-white"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-30 mix-blend-overlay [background:radial-gradient(circle_at_20%_20%,#fff,transparent_40%),radial-gradient(circle_at_80%_70%,#fff,transparent_40%)]"
      />
      <div className="container text-center">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/80">
            Ready when you are
          </p>
        </Reveal>
        <Reveal delay={80} as="h2">
          <span
            id="footer-cta-heading"
            className="mt-4 block font-display text-display-xl text-white"
          >
            Let&apos;s build the next chapter.
          </span>
        </Reveal>
        <Reveal delay={140}>
          <p className="mx-auto mt-6 max-w-measure text-white/85">
            A 30-minute call with a partner. No pitch, no decks — just a candid read on what would
            move your business next.
          </p>
        </Reveal>
        <Reveal delay={200}>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <MagneticButton href="/contact">Book a diagnostic</MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
