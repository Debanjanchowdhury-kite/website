import type { Metadata } from 'next';
import { site } from './site';

type PageSEO = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: 'website' | 'article';
  noindex?: boolean;
};

export function buildMetadata({
  title,
  description,
  path = '/',
  image = '/og/default.png',
  type = 'website',
  noindex = false,
}: PageSEO): Metadata {
  const canonical = new URL(path, site.domain).toString();
  const ogImage = new URL(image, site.domain).toString();

  return {
    metadataBase: new URL(site.domain),
    title: { absolute: `${title} — ${site.name}` },
    description,
    alternates: { canonical },
    robots: noindex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          'max-snippet': -1,
          'max-image-preview': 'large',
          'max-video-preview': -1,
        },
    openGraph: {
      type,
      url: canonical,
      siteName: site.name,
      title,
      description,
      locale: site.locale,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
      creator: '@northboundhq',
    },
  };
}
