import { site } from '@/lib/site';

function Script({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function OrganizationSchema() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${site.domain}#organization`,
    name: site.name,
    legalName: site.legalName,
    url: site.domain,
    logo: `${site.domain}/brand/logo.svg`,
    foundingDate: site.founded,
    sameAs: [site.social.linkedin, site.social.x, site.social.youtube],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: site.email,
        telephone: site.phone,
        areaServed: ['US', 'CA', 'GB', 'EU'],
        availableLanguage: ['English'],
      },
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postal,
      addressCountry: site.address.country,
    },
  };
  return <Script data={data} />;
}

export function WebSiteSchema() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site.domain}#website`,
    url: site.domain,
    name: site.name,
    publisher: { '@id': `${site.domain}#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: `${site.domain}/search?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
  return <Script data={data} />;
}

type ServiceProps = {
  name: string;
  description: string;
  slug: string;
  serviceType: string;
};

export function ServiceSchema({ name, description, slug, serviceType }: ServiceProps) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${site.domain}/services/${slug}#service`,
    name,
    description,
    serviceType,
    provider: { '@id': `${site.domain}#organization` },
    areaServed: ['United States', 'Canada', 'United Kingdom', 'European Union'],
    url: `${site.domain}/services/${slug}`,
  };
  return <Script data={data} />;
}

type FAQ = { question: string; answer: string };

export function FAQSchema({ faqs }: { faqs: FAQ[] }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
  return <Script data={data} />;
}

type Crumb = { name: string; href: string };

export function BreadcrumbSchema({ items }: { items: Crumb[] }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: new URL(c.href, site.domain).toString(),
    })),
  };
  return <Script data={data} />;
}

type CaseStudy = {
  title: string;
  slug: string;
  client: string;
  summary: string;
  datePublished: string;
  image: string;
};

export function CaseStudySchema(study: CaseStudy) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: study.title,
    description: study.summary,
    datePublished: study.datePublished,
    author: { '@id': `${site.domain}#organization` },
    publisher: { '@id': `${site.domain}#organization` },
    image: new URL(study.image, site.domain).toString(),
    mainEntityOfPage: `${site.domain}/case-studies/${study.slug}`,
    about: study.client,
  };
  return <Script data={data} />;
}
