import {
  SITE_URL,
  knowsAboutTopics,
  sameAsUrls,
  siteIdentity,
} from '@/lib/site-data';

export function buildRootGraphSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: siteIdentity.name,
        url: SITE_URL,
        email: `mailto:${siteIdentity.email}`,
        jobTitle: siteIdentity.currentRole,
        worksFor: {
          '@type': 'Organization',
          name: siteIdentity.currentEmployer,
        },
        founder: {
          '@id': `${SITE_URL}/#stl-data-co`,
        },
        description: siteIdentity.declarativeStatement,
        address: {
          '@type': 'PostalAddress',
          addressLocality: siteIdentity.city,
          addressRegion: siteIdentity.region,
          addressCountry: siteIdentity.country,
        },
        knowsAbout: knowsAboutTopics,
        sameAs: sameAsUrls,
      },
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#stl-data-co`,
        name: siteIdentity.llc.name,
        url: siteIdentity.llc.url,
        description: siteIdentity.llc.summary,
        founder: {
          '@id': `${SITE_URL}/#person`,
        },
        areaServed: {
          '@type': 'State',
          name: 'Missouri',
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: 'Mark Tornga',
        description: siteIdentity.declarativeStatement,
        publisher: {
          '@id': `${SITE_URL}/#person`,
        },
        inLanguage: 'en-US',
      },
    ],
  };
}

export function buildRovingWardSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        '@id': `${SITE_URL}/roving-ward#article`,
        headline:
          'Roving Ward: 24/7 Local AI Deer Deterrent Camera System & 3-Tier Architecture',
        alternativeHeadline: 'Roving Ward, formerly DeerAI / DeerVision',
        description:
          'Production local wildlife deterrence architecture running Frigate 0.18.1-tensorrt with Apache-2.0 D-FINE-M (ONNX), torch-free TensorRT FP16 RF-DETR Medium, SQLite Path DB, SpeciesVerifier v3, and automated Rachio + Neomow X2 SE + speaker deterrence.',
        url: `${SITE_URL}/roving-ward`,
        author: { '@id': `${SITE_URL}/#person` },
        publisher: { '@id': `${SITE_URL}/#person` },
        keywords: [
          'Roving Ward',
          'AI deer deterrent camera system',
          'Frigate NVR deer deterrent',
          'TensorRT FP16',
          'RF-DETR',
          'D-FINE',
          'ONNX',
          'go2rtc',
          'Rachio deer sprinkler automation',
          'DeerBench',
          'autonomous wildlife deterrent',
        ],
        mainEntityOfPage: `${SITE_URL}/roving-ward`,
      },
      {
        '@type': 'SoftwareSourceCode',
        name: 'DeerAITrackingResponse',
        codeRepository: 'https://github.com/mtornga/DeerAITrackingResponse',
        programmingLanguage: ['Python', 'SQL', 'Kotlin'],
        author: { '@id': `${SITE_URL}/#person` },
        description:
          '24/7 local wildlife detection, 3-tier verification, SQLite trajectory database, mobile companion app, and automated multi-actuator deer deterrence pipeline.',
      },
    ],
  };
}

export function buildCountyHubSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/county#page`,
        name: 'St. Louis County Data — Local Government Research & Civic Data Commons by Mark Tornga',
        url: `${SITE_URL}/county`,
        description:
          'Open local-government data investigations, St. Louis County public records analysis, and HOA indenture extraction led by Mark Tornga.',
        author: { '@id': `${SITE_URL}/#person` },
        about: {
          '@type': 'AdministrativeArea',
          name: 'St. Louis County, Missouri',
        },
      },
      {
        '@type': 'Dataset',
        name: 'St. Louis County Data — Civic Data Commons Public Records & HOA Indenture Analyses',
        description:
          'Structured public-interest datasets and field findings derived from St. Louis County records and regional HOA indentures.',
        creator: { '@id': `${SITE_URL}/#person` },
        spatialCoverage: 'St. Louis County, Missouri',
        url: `${SITE_URL}/county`,
      },
    ],
  };
}

export function buildStlAiSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: `${SITE_URL}/stl-ai`,
    name: 'St. Louis AI Engineering & Production Data Systems — Mark Tornga',
    description:
      'Enterprise AI engineering, document processing, LLM evaluation loops, and production data systems in St. Louis, Missouri.',
    mainEntity: { '@id': `${SITE_URL}/#person` },
  };
}

export function buildNoteSchema(args: {
  slug: string;
  title: string;
  summary: string;
  date: string;
  tags?: string[];
  sameAs?: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${SITE_URL}/posts/${args.slug}#post`,
    headline: args.title,
    description: args.summary,
    datePublished: args.date,
    dateModified: args.date,
    url: `${SITE_URL}/posts/${args.slug}`,
    mainEntityOfPage: `${SITE_URL}/posts/${args.slug}`,
    author: { '@id': `${SITE_URL}/#person` },
    publisher: { '@id': `${SITE_URL}/#person` },
    keywords: args.tags,
    sameAs: args.sameAs && args.sameAs.length > 0 ? args.sameAs : undefined,
  };
}
