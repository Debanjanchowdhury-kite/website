export type Service = {
  slug: string;
  name: string;
  serviceType: string;
  tagline: string;
  summary: string;
  outcomes: string[];
  methodology: { title: string; body: string }[];
  faqs: { question: string; answer: string }[];
};

export const services: Service[] = [
  {
    slug: 'performance-media',
    name: 'Performance Media',
    serviceType: 'Paid Media Management',
    tagline: 'Programmatic, paid social, and search — instrumented for incrementality.',
    summary:
      'A unified buying motion across Meta, Google, TikTok, programmatic, and emerging channels. Every dollar is measured against a holdout, not a vanity attribution model.',
    outcomes: [
      'Channel-level marginal ROAS modeling',
      'Incrementality testing baked into every flight',
      'Creative testing cadence with weekly winners',
      'Server-side conversions for iOS-safe measurement',
    ],
    methodology: [
      {
        title: 'Diagnose',
        body: 'Two-week intake: account audit, MMM baseline, creative inventory, conversion infrastructure check.',
      },
      {
        title: 'Instrument',
        body: 'Deploy server-side tracking, holdout architecture, creative tagging taxonomy, and weekly health dashboards.',
      },
      {
        title: 'Activate',
        body: 'Launch campaigns with built-in experiments. Every spend tier ships with a control group.',
      },
      {
        title: 'Compound',
        body: 'Monthly model retraining, creative refresh cycles, and reallocation against marginal ROAS curves.',
      },
    ],
    faqs: [
      {
        question: 'How is this different from a typical performance agency?',
        answer:
          'Most agencies optimize against last-click. We optimize against incrementality measured through geo holdouts and synthetic control. The number that moves on your P&L is the number we hold ourselves to.',
      },
      {
        question: 'What is the minimum monthly media spend you work with?',
        answer:
          'Our economic model works above roughly $250k per month in addressable spend, where measurement infrastructure pays for itself within a quarter.',
      },
      {
        question: 'Do you handle creative production?',
        answer:
          'Yes. Our in-house studio ships 40–80 variants per month for paid social across static, motion, and UGC. Creative is the largest lever in 2025-era media buying, so we treat it as a system, not a deliverable.',
      },
      {
        question: 'Can you work alongside our existing internal team?',
        answer:
          'Absolutely. About 60% of our engagements are embedded models where we augment in-house talent, transfer instrumentation, and exit when the team is self-sufficient.',
      },
    ],
  },
  {
    slug: 'seo-geo',
    name: 'SEO & Generative Search',
    serviceType: 'Search Engine Optimization',
    tagline: 'Win the SERP and the LLM answer in the same workflow.',
    summary:
      'A modern search practice that targets traditional rankings, AI Overviews, and direct LLM citations through structured data, entity coverage, and editorial depth.',
    outcomes: [
      'Topical authority modeled per entity',
      'Generative Engine Optimization (GEO) playbooks',
      'JSON-LD schema layered across the site',
      'Citation tracking inside ChatGPT, Perplexity, and Gemini',
    ],
    methodology: [
      {
        title: 'Map',
        body: 'Build a topical map across query, entity, and intent. Reconcile against business outcomes, not search volume vanity.',
      },
      {
        title: 'Structure',
        body: 'Implement crawl-safe IA, canonicalization rules, and a layered schema graph that doubles as an LLM translator.',
      },
      {
        title: 'Publish',
        body: 'Ship editorial depth on a publishing cadence. Each piece is co-engineered for ranking, citation, and conversion.',
      },
      {
        title: 'Measure',
        body: 'Track ranks, AI citations, organic revenue, and assisted conversions in one dashboard.',
      },
    ],
    faqs: [
      {
        question: 'How do you optimize for ChatGPT, Perplexity, and Gemini?',
        answer:
          'We treat LLMs as a distinct retrieval surface. That means structured data, clear entity disambiguation, conversational long-form, citable statistics, and a published facts page that crawlers can lift verbatim with attribution.',
      },
      {
        question: 'What is the realistic timeline to see organic traffic gains?',
        answer:
          'Technical wins compound within 30–60 days. Content-driven topical authority typically inflects between months 4 and 6, with non-linear growth thereafter.',
      },
      {
        question: 'Do you guarantee rankings?',
        answer:
          'No, and you should be wary of anyone who does. We guarantee a defined working scope, measurable leading indicators, and a quarterly business review against agreed-upon KPIs.',
      },
      {
        question: 'How does GEO interact with traditional SEO?',
        answer:
          'They share roughly 70% of the foundation. GEO additionally rewards conversational depth, explicit statistics, named entities, and structured citations — all of which also help classical ranking.',
      },
    ],
  },
  {
    slug: 'lifecycle',
    name: 'Lifecycle & CRM',
    serviceType: 'Email & SMS Marketing',
    tagline: 'Owned channels engineered for retention margin.',
    summary:
      'Segmented lifecycle journeys across email, SMS, push, and in-product — orchestrated against a single customer profile.',
    outcomes: ['+18–32% LTV in the first two quarters', 'Identity resolution across channels'],
    methodology: [
      { title: 'Audit', body: 'Funnel and journey audit. Decay analysis. Owned-channel revenue ceiling estimate.' },
      { title: 'Architect', body: 'Lifecycle map across acquire → activate → expand → retain → resurrect.' },
    ],
    faqs: [
      {
        question: 'Which ESP and CDP do you support?',
        answer:
          'Klaviyo, Iterable, Customer.io, Braze, and HubSpot natively. We can also work with bespoke stacks built on Segment or Rudderstack.',
      },
    ],
  },
  {
    slug: 'brand-systems',
    name: 'Brand Systems',
    serviceType: 'Brand Identity Design',
    tagline: 'Identity systems that scale across every surface and channel.',
    summary:
      'Verbal, visual, and motion identity engineered for distribution, not just a brand book PDF.',
    outcomes: ['Operating-system level brand guidelines', 'Design tokens shipped to engineering'],
    methodology: [{ title: 'Define', body: 'Stakeholder interviews, market positioning, narrative scaffolding.' }],
    faqs: [
      {
        question: 'Do you handle naming?',
        answer:
          'Yes — naming is part of our brand strategy engagements, with trademark screening, linguistic checks, and customer testing.',
      },
    ],
  },
  {
    slug: 'conversion-design',
    name: 'Conversion Design',
    serviceType: 'Conversion Rate Optimization',
    tagline: 'A research-led practice that ships, not just tests.',
    summary:
      'Qualitative research, quant analytics, design, and engineering — all under one roof — running structured experimentation against revenue.',
    outcomes: ['Quarterly conversion velocity targets', 'Validated UX patterns library'],
    methodology: [
      { title: 'Research', body: 'Session replay analysis, user interviews, heuristic audits.' },
    ],
    faqs: [
      {
        question: 'How many experiments do you ship per month?',
        answer:
          'Velocity ranges from 4 to 12 high-quality experiments per month depending on traffic volumes and surface area.',
      },
    ],
  },
  {
    slug: 'content-studios',
    name: 'Content Studios',
    serviceType: 'Content Production',
    tagline: 'A modular studio for editorial, video, and creator-led storytelling.',
    summary:
      'Editorial, motion, and UGC production calibrated to channel economics. We build a content engine, not a one-off campaign.',
    outcomes: ['Publishing cadence designed for compounding', 'Repurposing taxonomy across paid and organic'],
    methodology: [{ title: 'Plan', body: 'Editorial calendar built off keyword and channel intent maps.' }],
    faqs: [
      {
        question: 'Can you operate in our voice and style?',
        answer:
          'Yes. We codify voice through a verbal identity workshop and a model-tuned style guide that every piece of content runs through.',
      },
    ],
  },
  {
    slug: 'web-engineering',
    name: 'Web Engineering',
    serviceType: 'Web Development',
    tagline: 'Marketing infrastructure that scores green on every Core Web Vital.',
    summary:
      'Headless, performant, and instrumented marketing sites built on modern frameworks. Engineering, not theming.',
    outcomes: ['CWV pass on 95%+ of routes', 'Edge-rendered, schema-rich, A/B-ready'],
    methodology: [{ title: 'Architect', body: 'Stack selection, IA, schema graph, CMS modeling.' }],
    faqs: [
      {
        question: 'Which frameworks do you typically choose?',
        answer:
          'Next.js or Astro for marketing surfaces, Sanity or Contentful for content, Vercel or Cloudflare for compute and edge.',
      },
    ],
  },
  {
    slug: 'analytics',
    name: 'Analytics & MMM',
    serviceType: 'Marketing Analytics',
    tagline: 'Identity, instrumentation, and modeling that survives an audit.',
    summary:
      'A measurement stack that combines deterministic identity, server-side events, and Bayesian MMM to attribute revenue to causes, not correlations.',
    outcomes: ['Governance-grade event schema', 'Quarterly model recalibration'],
    methodology: [{ title: 'Inventory', body: 'Map every source of truth, every event, every model.' }],
    faqs: [
      {
        question: 'Do you replace our analytics team?',
        answer:
          'We augment, hand off, and exit. Our goal is to leave your team with stronger infrastructure than they had on day one.',
      },
    ],
  },
  {
    slug: 'ai-activation',
    name: 'AI Activation',
    serviceType: 'AI Strategy and Implementation',
    tagline: 'Operationalize generative AI inside the marketing function.',
    summary:
      'Workflow-grade AI for content velocity, personalization, and analyst-grade insights — built with guardrails, evals, and brand controls.',
    outcomes: ['Brand-safe content pipelines', 'Personalization at session granularity'],
    methodology: [
      { title: 'Identify', body: 'Map use cases to economic impact. Score on feasibility and defensibility.' },
    ],
    faqs: [
      {
        question: 'How do you handle brand safety with generative content?',
        answer:
          'Every pipeline ships with structured evals, a tone-and-claims layer, and a human-in-the-loop review gate calibrated to risk.',
      },
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
