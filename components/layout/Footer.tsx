import Link from 'next/link';
import { nav, site } from '@/lib/site';

export function Footer() {
  return (
    <footer className="mt-section bg-ink-900 text-ink-100">
      <div className="container py-section">
        <div className="container-grid">
          <div className="col-span-12 lg:col-span-5">
            <p className="font-display text-display-lg text-white">
              Build something that compounds.
            </p>
            <p className="mt-4 max-w-measure text-ink-300">
              We partner with operators who want their next quarter to outperform the last — and the
              next year to outperform the decade.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-transform duration-300 ease-out-expo hover:-translate-y-0.5"
            >
              Start a project →
            </Link>
          </div>

          <nav aria-label="Footer" className="col-span-12 lg:col-span-6 lg:col-start-7">
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              <FooterColumn
                heading="Services"
                links={nav.primary[0].megaSections!.flatMap((s) => s.links).slice(0, 6)}
              />
              <FooterColumn
                heading="Studio"
                links={[
                  { label: 'Case Studies', href: '/case-studies' },
                  { label: 'Insights', href: '/insights' },
                  { label: 'About', href: '/about' },
                  { label: 'Careers', href: '/careers' },
                ]}
              />
              <FooterColumn
                heading="Contact"
                links={[
                  { label: site.email, href: `mailto:${site.email}` },
                  { label: site.phone, href: `tel:${site.phone.replace(/[^+\d]/g, '')}` },
                  { label: 'LinkedIn', href: site.social.linkedin },
                  { label: 'X', href: site.social.x },
                ]}
              />
            </div>
          </nav>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-ink-700 pt-6 text-sm text-ink-300 md:flex-row md:items-center">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <ul className="flex gap-6">
            <li>
              <Link href="/legal/privacy" className="hover:text-white">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/legal/terms" className="hover:text-white">
                Terms
              </Link>
            </li>
            <li>
              <Link href="/legal/accessibility" className="hover:text-white">
                Accessibility
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  heading,
  links,
}: {
  heading: string;
  links: ReadonlyArray<{ label: string; href: string }>;
}) {
  return (
    <div>
      <p className="mb-3 font-mono text-xs uppercase tracking-widest text-ink-300">{heading}</p>
      <ul className="space-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-ink-100 hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
