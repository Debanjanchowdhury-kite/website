import { Reveal } from '@/components/motion/Reveal';

const quotes = [
  {
    text: 'Northbound rebuilt our acquisition stack in 11 weeks and added a measurement layer that finally tied paid spend to recurring revenue.',
    name: 'Priya Anand',
    role: 'CMO, Linear Health',
  },
  {
    text: 'They treat the brand like a product. Every quarter we ship something that compounds — copy systems, infra, a measurement primitive.',
    name: 'Caleb Ostrom',
    role: 'VP Growth, Mercato',
  },
  {
    text: 'The cleanest handoff we have ever experienced. The instrumentation alone was worth the engagement.',
    name: 'Mae Iwasaki',
    role: 'Founder, Forty-Two',
  },
];

export function Testimonials() {
  return (
    <section aria-labelledby="testimonials-heading" className="bg-white py-section">
      <div className="container">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-500">
            What partners say
          </p>
        </Reveal>
        <Reveal delay={80}>
          <h2
            id="testimonials-heading"
            className="mt-3 max-w-prose font-display text-display-lg text-ink-900"
          >
            We measure success on whether you re-sign.
          </h2>
        </Reveal>

        <ul className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {quotes.map((q, i) => (
            <Reveal key={q.name} delay={i * 80} as="li">
              <figure className="flex h-full flex-col rounded-2xl bg-ink-50 p-6">
                <blockquote className="font-display text-xl leading-snug text-ink-900">
                  “{q.text}”
                </blockquote>
                <figcaption className="mt-6 border-t border-ink-100 pt-4 text-sm">
                  <span className="font-medium text-ink-900">{q.name}</span>
                  <span className="ml-2 text-ink-500">{q.role}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
