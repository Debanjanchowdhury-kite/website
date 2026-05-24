import { Reveal } from '@/components/motion/Reveal';

const clients = [
  'Mercato',
  'Linear Health',
  'Forty-Two',
  'Plinth',
  'Kinetic',
  'Argo',
  'Northshore',
  'Lumens',
];

export function SocialProof() {
  return (
    <section
      aria-labelledby="social-proof-heading"
      className="border-y border-ink-100 bg-white py-12"
    >
      <div className="container">
        <Reveal>
          <h2
            id="social-proof-heading"
            className="text-center font-mono text-xs uppercase tracking-[0.18em] text-ink-500"
          >
            Trusted by category leaders across nine industries
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <ul className="mt-8 grid grid-cols-2 items-center gap-x-6 gap-y-8 opacity-80 sm:grid-cols-4 lg:grid-cols-8">
            {clients.map((c) => (
              <li
                key={c}
                className="font-display text-xl tracking-tight text-ink-700 text-center grayscale transition-all hover:grayscale-0 hover:text-ink-900"
              >
                {c}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
