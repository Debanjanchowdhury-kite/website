export const site = {
  name: 'Northbound',
  legalName: 'Northbound Strategy, Inc.',
  domain: 'https://www.northbound.studio',
  description:
    'A growth studio for category-defining brands. We pair editorial storytelling with measurable performance systems.',
  locale: 'en_US',
  email: 'hello@northbound.studio',
  phone: '+1-415-555-0188',
  address: {
    street: '548 Market Street',
    city: 'San Francisco',
    region: 'CA',
    postal: '94104',
    country: 'US',
  },
  social: {
    linkedin: 'https://www.linkedin.com/company/northbound-studio',
    x: 'https://x.com/northboundhq',
    youtube: 'https://www.youtube.com/@northbound',
  },
  founded: '2017',
} as const;

type NavLink = { label: string; href: string };
type NavSection = { heading: string; links: NavLink[] };
type NavItem = { label: string; href: string; megaSections?: NavSection[] };

export const nav: { primary: NavItem[] } = {
  primary: [
    {
      label: 'Services',
      href: '/services',
      megaSections: [
        {
          heading: 'Acquisition',
          links: [
            { label: 'Performance Media', href: '/services/performance-media' },
            { label: 'SEO & Generative Search', href: '/services/seo-geo' },
            { label: 'Lifecycle & CRM', href: '/services/lifecycle' },
          ],
        },
        {
          heading: 'Experience',
          links: [
            { label: 'Brand Systems', href: '/services/brand-systems' },
            { label: 'Conversion Design', href: '/services/conversion-design' },
            { label: 'Content Studios', href: '/services/content-studios' },
          ],
        },
        {
          heading: 'Platform',
          links: [
            { label: 'Web Engineering', href: '/services/web-engineering' },
            { label: 'Analytics & MMM', href: '/services/analytics' },
            { label: 'AI Activation', href: '/services/ai-activation' },
          ],
        },
      ],
    },
    { label: 'Case Studies', href: '/case-studies' },
    { label: 'Insights', href: '/insights' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
};
