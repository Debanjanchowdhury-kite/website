import Link from 'next/link';

type Section = {
  heading: string;
  links: ReadonlyArray<{ label: string; href: string }>;
};

export function MegaMenu({ sections }: { sections: ReadonlyArray<Section> }) {
  return (
    <div
      role="region"
      aria-label="Services menu"
      className="absolute left-1/2 top-full z-50 mt-2 w-[min(900px,90vw)] -translate-x-1/2 animate-reveal rounded-2xl border border-ink-100 bg-white p-6 shadow-[0_30px_60px_-20px_rgba(11,13,18,0.18)]"
    >
      <div className="grid grid-cols-3 gap-8">
        {sections.map((section) => (
          <div key={section.heading}>
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-ink-500">
              {section.heading}
            </p>
            <ul className="space-y-2">
              {section.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-baseline gap-2 text-[15px] font-medium text-ink-900 hover:text-accent"
                  >
                    {link.label}
                    <span
                      aria-hidden
                      className="opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0"
                    >
                      ↗
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-6 flex items-center justify-between rounded-xl bg-ink-50 px-4 py-3 text-sm">
        <span className="text-ink-700">Not sure where to start? Book a 30-minute diagnostic.</span>
        <Link href="/contact" className="font-medium text-accent hover:underline">
          Book →
        </Link>
      </div>
    </div>
  );
}
