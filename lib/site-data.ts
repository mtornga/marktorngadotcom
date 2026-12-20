export type ContentStream = 'ai' | 'county' | 'civic' | 'deer-ai' | 'stl';

export interface StackLayer {
  index: string;
  title: string;
  stream: 'ai' | 'county' | 'deer';
  summary: string;
  keywords: string[];
  proofHref: string;
  proofLabel: string;
}

export interface SpeakingItem {
  event: string;
  title: string;
  date: string;
  location: string;
  href?: string;
}

export interface HeadlineMetric {
  value: string;
  label: string;
  detail: string;
}

export interface HumanArtifact {
  title: string;
  caption: string;
  imageSrc: string;
  imageAlt: string;
}

export interface EnterpriseOrg {
  name: string;
  slug: string;
  /** Optional drop-in monochrome SVG under /public/images/logos/<slug>.svg */
  logoSrc?: string;
  /** Optional height class to balance square/tall marks beside wide wordmarks */
  logoClassName?: string;
}

export const SITE_URL = 'https://marktornga.com';

export const siteIdentity = {
  name: 'Mark Tornga',
  shortName: 'MT',
  location: 'St. Louis, Missouri',
  city: 'St. Louis',
  region: 'MO',
  country: 'US',
  email: 'mtornga@gmail.com',
  currentRole: 'Lead Analytics Engineer',
  currentEmployer: 'Mercy',
  tagline: 'Highly extensible human',
  declarativeStatement:
    'Mark Tornga builds production AI systems, investigates St. Louis County data, and engineers autonomous wildlife-deterrence hardware.',
  buyerThesisHeadline: 'Turning messy real-world data into production systems.',
  buyerThesisSummary:
    'Most AI demos work on clean samples and fail on messy reality. My lane is the hard input layer—unstructured enterprise invoices and multi-ERP estates, fragmented St. Louis County public records, and low-light backyard wildlife video—engineered all the way into reliable production software.',
  llc: {
    name: 'St. Louis Data Company',
    url: 'https://stlouisdatacompany.com',
    summary:
      'Independent St. Louis data and local-government software LLC used for regional public-data tooling, HOA indenture extraction, and applied research.',
  },
  // Populate later when you pick a personal/field photo or artifact for /about.
  humanArtifact: null as HumanArtifact | null,
};

export const socialProfiles = {
  github: {
    label: 'GitHub',
    handle: '@mtornga',
    url: 'https://github.com/mtornga',
  },
  linkedin: {
    label: 'LinkedIn',
    handle: 'in/marktornga',
    url: 'https://linkedin.com/in/marktornga',
  },
  x: {
    label: 'X',
    handle: '@marktornga',
    url: 'https://x.com/marktornga',
  },
  threads: {
    label: 'Threads',
    handle: '@marktornga',
    url: 'https://www.threads.com/@marktornga',
  },
  youtube: {
    label: 'YouTube',
    handle: '@marktornga',
    url: 'https://www.youtube.com/@marktornga',
  },
};

export const sameAsUrls: string[] = [
  socialProfiles.github.url,
  socialProfiles.linkedin.url,
  socialProfiles.x.url,
  socialProfiles.threads.url,
  socialProfiles.youtube.url,
  siteIdentity.llc.url,
];

/**
 * Exactly 12 verifiable enterprise organizations from direct employment
 * (Mercy, Core & Main, Slalom) and consulting engagements delivered via Slalom.
 * Drop monochrome SVGs in /public/images/logos/<slug>.svg and set logoSrc to swap
 * any wordmark to its official logo mark cleanly.
 */
export const enterpriseOrgs: EnterpriseOrg[] = [
  { name: 'Mercy', slug: 'mercy', logoSrc: '/images/logos/mercy.svg', logoClassName: 'h-9 max-w-[118px]' },
  { name: 'Core & Main', slug: 'core-and-main', logoSrc: '/images/logos/core-and-main.svg', logoClassName: 'h-8 max-w-[126px]' },
  { name: 'Mastercard', slug: 'mastercard', logoSrc: '/images/logos/mastercard.svg', logoClassName: 'h-10 max-w-[100px]' },
  { name: 'Bayer', slug: 'bayer', logoSrc: '/images/logos/bayer.svg', logoClassName: 'h-10 w-10 brightness-75' },
  { name: 'Centene', slug: 'centene', logoSrc: '/images/logos/centene.svg', logoClassName: 'h-7 max-w-[132px]' },
  { name: 'RGA', slug: 'rga', logoSrc: '/images/logos/rga.svg', logoClassName: 'h-7 max-w-[112px]' },
  { name: 'Charter', slug: 'charter', logoSrc: '/images/logos/charter.svg', logoClassName: 'h-7 max-w-[118px]' },
  { name: 'Equifax', slug: 'equifax', logoSrc: '/images/logos/equifax.svg', logoClassName: 'h-5 max-w-[122px]' },
  { name: 'Cigna', slug: 'cigna', logoSrc: '/images/logos/cigna.svg', logoClassName: 'h-8 max-w-[120px]' },
  { name: 'Spire', slug: 'spire', logoSrc: '/images/logos/spire.svg', logoClassName: 'h-8 max-w-[112px] brightness-75' },
  { name: 'Ascension', slug: 'ascension', logoSrc: '/images/logos/ascension.svg', logoClassName: 'h-7 max-w-[132px]' },
  { name: 'Slalom', slug: 'slalom', logoSrc: '/images/logos/slalom.svg', logoClassName: 'h-6 max-w-[116px]' },
];

export const enterpriseLedger: string[] = enterpriseOrgs.map((o) => o.name);

export const headlineMetrics: HeadlineMetric[] = [
  {
    value: '1M+ / yr',
    label: 'Bids triaged via two-pass LLM',
    detail: '85% inference cost cut; ~$1.5M won deals on <$5 model spend.',
  },
  {
    value: '40 → 4 hrs',
    label: 'Weekly invoice OCR + GPT workflow',
    detail: '100-invoice eval benchmark + bounding-box human-in-the-loop UI.',
  },
  {
    value: '~1,400',
    label: 'Monthly active Fabric / BI users',
    detail: '200+ D365 F&O tables unified into governed bronze/silver/gold models.',
  },
  {
    value: '23k → 8k',
    label: 'Unpaid claims backlog cut in 90 days',
    detail: 'SQL workflow automation across a Fortune 50 healthcare insurer.',
  },
];

/**
 * Adapted "Where I Sit in the AI Stack" ledger (now hosted on /about for iteration).
 * Expand layer 01 with additional Mercy Lead Analytics Engineer bullets anytime.
 */
export const aiStackLayers: StackLayer[] = [
  {
    index: '01',
    title: 'Enterprise Data & Analytics Engineering',
    stream: 'ai',
    summary:
      'Production data platforms, governed semantic models, novel internal tool development, and deployment infrastructure at healthcare and industrial scale (Mercy, Core & Main, Slalom).',
    keywords: ['Microsoft Fabric', 'PySpark', 'SQL', 'D365 F&O', 'Power BI', 'BigQuery'],
    proofHref: '/stl-ai',
    proofLabel: 'Regional AI & Receipts',
  },
  {
    index: '02',
    title: 'Messy Document Processing & Production LLMs',
    stream: 'ai',
    summary:
      'Two-pass cheap/strong routing, OCR + LLM semantic extraction with confidence-scored review UIs, SKU normalization (~87k products), and repeatable eval datasets.',
    keywords: ['Azure AI Foundry', 'OCR + Vision', 'LLM Evals', 'Cost Controls', 'Python'],
    proofHref: '/portfolio/fire-protection-lead-intelligence',
    proofLabel: 'Lead Intelligence Build',
  },
  {
    index: '03',
    title: 'Agentic Engineering & Local Workflows',
    stream: 'ai',
    summary:
      'Multi-agent coding coordination (MCP Agent Mail), multimodal document/voice tooling, and practical agent workflows shared live at AI Tinkerers St. Louis.',
    keywords: ['MCP', 'Multi-Agent Systems', 'TypeScript', 'Next.js', 'SQLite'],
    proofHref: '/aitinkerersagentmail',
    proofLabel: 'AI Tinkerers Talk',
  },
  {
    index: '04',
    title: 'Edge Computer Vision & St. Louis County Data',
    stream: 'deer',
    summary:
      'Running a 24/7 three-tier local wildlife deterrence pipeline (Frigate + D-FINE-M, TensorRT RF-DETR Medium, SpeciesVerifier v3, Rachio + Neomow deterrence) alongside turning opaque St. Louis County records and HOA indentures into queryable public data.',
    keywords: ['Frigate NVR', 'TensorRT FP16', 'RF-DETR', 'D-FINE', 'SQLite', 'County Data'],
    proofHref: '/roving-ward',
    proofLabel: 'Roving Ward & County Hubs',
  },
];

export const pillarHubs = [
  {
    code: '01',
    stream: 'ai' as const,
    title: 'St. Louis AI Engineering',
    href: '/stl-ai',
    kicker: 'Enterprise Systems & Regional Authority',
    description:
      'Production AI architecture, document processing, evaluation loops, and enterprise data estates built for St. Louis organizations—not wrapper chatbots.',
    highlights: ['12-enterprise track record', 'OCR + two-pass LLM evals', 'Selective advisory'],
    thumbnail: '/images/aitinkerers/MarkPresentsAgentMail1Cropped.jpeg',
    thumbnailAlt: 'Mark Tornga presenting Roving Ward (then DeerAI) and MCP Agent Mail live at AI Tinkerers St. Louis',
    thumbnailMetric: '12 ENTERPRISES · STL',
  },
  {
    code: '02',
    stream: 'county' as const,
    title: 'St. Louis County Data',
    href: '/county',
    kicker: 'Local Government Data & Civic Data Commons',
    description:
      'Pulling messy St. Louis County datasets, local government filings, and HOA indentures out of scanned PDFs and opaque portals into structured tables and public receipts.',
    highlights: ['St. Louis County records', 'HOA indenture extraction', 'Reproducible SQLite/CSV'],
    // No photo yet — demonstrates the procedural #11 Low tide specimen thumbnail fallback automatically.
    thumbnail: undefined as string | undefined,
    thumbnailAlt: 'St. Louis County Data — Civic Data Commons specimen preview',
    thumbnailMetric: 'STL COUNTY · SQLITE',
  },
  {
    code: '03',
    stream: 'deer' as const,
    title: 'Roving Ward Deterrence System',
    href: '/roving-ward',
    kicker: '24/7 Edge Computer Vision & Autonomous Deterrence',
    description:
      'Three-tier local wildlife pipeline running Frigate + D-FINE-M (ONNX), torch-free TensorRT FP16 RF-DETR Medium, SQLite Path DB, SpeciesVerifier v3, and automated Rachio + Neomow deterrence on an RTX 3080.',
    highlights: ['Frigate + TensorRT FP16 on RTX 3080', 'RF-DETR & D-FINE 4-class stack', 'Rachio + Neomow X2 SE + speaker'],
    thumbnail: '/images/projects/deer-ai-tracking-hero.png',
    thumbnailAlt: 'White-tailed deer with multi-point computer vision spatial tracking dots',
    thumbnailMetric: 'FRIGATE · TENSORRT',
  },
];

export const speakingAppearances: SpeakingItem[] = [
  {
    event: 'AI Tinkerers St. Louis',
    title: 'MCP Agent Mail: Multi-Agent Coordination on DeerAI',
    date: '2026',
    location: 'St. Louis, MO',
    href: '/aitinkerersagentmail',
  },
  {
    event: 'AI Tinkerers St. Louis',
    title: 'Read This For Me: Multimodal Document & Audio Pipelines',
    date: '2025',
    location: 'St. Louis, MO',
    href: '/aitinkerersreadthisforme',
  },
  {
    event: 'St. Louis Tableau User Group',
    title: 'Administrating Through a Multi-Node Enterprise Tableau Server Migration',
    date: 'Dec 2019',
    location: 'St. Louis, MO',
  },
  {
    event: 'Washington University in St. Louis',
    title: 'Modern Data Architecture: Batch vs. Streaming',
    date: 'Apr 2019',
    location: 'St. Louis, MO',
  },
];

export const schoolsMentorship = {
  kicker: 'K–12 Education · St. Louis County, Missouri',
  headline: 'Local SI / AI Industry Expert for St. Louis County Schools',
  summary:
    'Supporting St. Louis County K–12 educators, student teams, and districts participating in the Presidential SI (Super Intelligence) Challenge and local STEM initiatives with practical industry mentorship, coaching, and hands-on demos.',
  programUrl: 'https://orise.orau.gov/si-challenge/',
  programName: 'Presidential SI Challenge',
  offerings: [
    {
      title: 'Student Team Coaching & Project Reviews',
      detail:
        'Helping K–12 teams scope real community problems (local civic data, computer vision, practical automation) and turn ideas into working prototypes.',
    },
    {
      title: 'Educator Guidance & Classroom Demos',
      detail:
        'Bringing real production builds into the room—from Roving Ward wildlife computer vision to zero-install interactive LLM learning games that teach how models actually work beyond chat.',
    },
    {
      title: 'Industry Perspective on Messy Real-World Data',
      detail:
        'Showing students and teachers what real engineering looks like across healthcare, finance, logistics, and St. Louis County public data.',
    },
  ],
};

export const knowsAboutTopics: string[] = [
  'Applied Artificial Intelligence',
  'Super Intelligence (SI) and Applied AI Systems',
  'Enterprise AI Engineering',
  'LLM Evaluation and Cost Optimization',
  'OCR and Document Processing Pipelines',
  'Microsoft Fabric and Data Architecture',
  'Analytics Engineering',
  'Multi-Agent Systems and Model Context Protocol (MCP)',
  'Computer Vision and Spatial Intelligence',
  'AI Deer Deterrent Camera Systems',
  'Frigate NVR, TensorRT, RF-DETR, and D-FINE Detection',
  'Autonomous Wildlife Deterrence (Rachio & Robotic Mower)',
  'St. Louis County Local Government Data',
  'Civic Data Commons and Public Records Engineering',
  'Presidential SI Challenge Industry Mentorship',
  'K-12 AI and SI Education in St. Louis County Schools',
];
