export type Metric = { label: string; value: string; delta?: string };

export type CaseStudy = {
  slug: string;
  client: string;
  industry: string;
  title: string;
  headline: string;
  summary: string;
  datePublished: string;
  cover: string;
  metrics: Metric[];
  chapters: { title: string; body: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'mercato-paid-engine-rebuild',
    client: 'Mercato',
    industry: 'Marketplace · B2C',
    title: 'Rebuilding the paid engine for a category leader',
    headline:
      'How we cut Mercato’s blended CAC by 38% while doubling new-customer revenue in nine months.',
    summary:
      'A four-quarter engagement spanning measurement, creative production, and channel rebalancing. By replacing last-click with incrementality-led decisioning, Mercato now reinvests every saved dollar into the next test cell.',
    datePublished: '2026-02-14',
    cover: '/case-studies/mercato.jpg',
    metrics: [
      { label: 'Blended CAC', value: '-38%', delta: 'YoY' },
      { label: 'New-customer revenue', value: '2.1×', delta: 'YoY' },
      { label: 'Creative test velocity', value: '+412%' },
      { label: 'Time to first incrementality read', value: '14 days' },
    ],
    chapters: [
      {
        title: 'The problem',
        body: 'Mercato had hit a ceiling. Three platforms claimed credit for the same conversion, and every quarterly reforecast meant a fresh disagreement between finance and marketing.',
      },
      {
        title: 'The intervention',
        body: 'We deployed a server-side conversion API, switched the buying motion to a geo-holdout cadence, and rebuilt the creative pipeline around 60 monthly variants.',
      },
      {
        title: 'The outcome',
        body: 'Within nine months, blended CAC fell by 38% and the contribution margin on paid-acquired cohorts crossed the threshold to fund further reinvestment.',
      },
    ],
  },
  {
    slug: 'linear-health-organic-rebuild',
    client: 'Linear Health',
    industry: 'Healthcare · B2B SaaS',
    title: 'From invisible to category-defining in search',
    headline:
      'A 14-month content and infrastructure rebuild that took Linear Health from 600 to 92,000 monthly organic sessions.',
    summary:
      'A full re-architecture of the marketing site, schema graph, and editorial program — built to win both classical SERPs and AI Overview citations.',
    datePublished: '2026-01-20',
    cover: '/case-studies/linear.jpg',
    metrics: [
      { label: 'Monthly organic sessions', value: '600 → 92k' },
      { label: 'AI citation share-of-voice', value: '+62%' },
      { label: 'Sales-qualified opportunities', value: '3.4×' },
      { label: 'Average page load (FCP)', value: '0.9s' },
    ],
    chapters: [
      {
        title: 'Diagnosis',
        body: 'A bloated CMS, duplicate canonicalization, and a thin blog produced by an outsourced team that had never spoken to a clinician.',
      },
      {
        title: 'Rebuild',
        body: 'A new headless stack, a 240-entity topical map, and a publishing cadence anchored by in-house clinical editors.',
      },
      {
        title: 'Compounding',
        body: 'Once topical authority crossed an inflection point at month seven, growth became non-linear and now sustains roughly 20% MoM.',
      },
    ],
  },
  {
    slug: 'forty-two-launch',
    client: 'Forty-Two',
    industry: 'Consumer Hardware',
    title: 'A launch that sold out two production runs',
    headline:
      'How we engineered a launch sequence that hit 142% of the pre-order goal in week one.',
    summary:
      'Brand system, narrative, performance media, owned channels, and PR — orchestrated from a single pod against a single dashboard.',
    datePublished: '2025-11-02',
    cover: '/case-studies/forty-two.jpg',
    metrics: [
      { label: 'Week-1 pre-orders vs goal', value: '142%' },
      { label: 'Earned media impressions', value: '38M' },
      { label: 'Owned-channel revenue share', value: '31%' },
    ],
    chapters: [
      { title: 'Positioning', body: 'A category-redefining narrative built on three proprietary studies.' },
      { title: 'Launch', body: 'A 21-day, multi-channel release sequence with daily learning loops.' },
    ],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
