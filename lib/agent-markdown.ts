import {
  SITE_URL,
  aiStackLayers,
  enterpriseLedger,
  headlineMetrics,
  knowsAboutTopics,
  schoolsMentorship,
  siteIdentity,
  socialProfiles,
  speakingAppearances,
} from '@/lib/site-data';
import {
  getAllNotes,
  getAllPosts,
  getAllProjects,
  getNoteBySlug,
  getPostBySlug,
  getProjectBySlug,
} from '@/lib/content';

export function markdownHeaders(body: string): HeadersInit {
  const approxTokens = Math.max(1, Math.ceil(body.length / 4));
  return {
    'Content-Type': 'text/markdown; charset=utf-8',
    'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    'X-Markdown-Tokens': String(approxTokens),
    'Content-Signal': 'ai-train=yes, search=yes, ai-input=yes',
  };
}

export function buildHomeMarkdown(): string {
  const notes = getAllNotes().slice(0, 10);
  const lines = [
    `# ${siteIdentity.name} — ${siteIdentity.location}`,
    '',
    `> ${siteIdentity.declarativeStatement}`,
    '',
    `- **Current Role:** ${siteIdentity.currentRole} at ${siteIdentity.currentEmployer}`,
    `- **Location:** ${siteIdentity.location}`,
    `- **Operating LLC:** [${siteIdentity.llc.name}](${siteIdentity.llc.url}) — ${siteIdentity.llc.summary}`,
    `- **Contact:** ${siteIdentity.email}`,
    '',
    `## Unifying Thesis`,
    '',
    `**${siteIdentity.buyerThesisHeadline}** ${siteIdentity.buyerThesisSummary}`,
    '',
    `## Core Workstreams`,
    '',
    `- [St. Louis AI Engineering](${SITE_URL}/stl-ai) ([Markdown](${SITE_URL}/stl-ai.md))`,
    `- [St. Louis County Data / Civic Data Commons](${SITE_URL}/county) ([Markdown](${SITE_URL}/county.md))`,
    `- [Mawkin Deterrence System](${SITE_URL}/mawkin) ([Markdown](${SITE_URL}/mawkin.md))`,
    `- [About Mark Tornga & AI Stack](${SITE_URL}/about) ([Markdown](${SITE_URL}/about.md))`,
    '',
    `## Enterprise Track Record (12 Organizations)`,
    '',
    enterpriseLedger.join(' · '),
    '',
    ...headlineMetrics.map((m) => `- **${m.value} — ${m.label}:** ${m.detail}`),
    '',
    `## Recent Posts`,
    '',
    ...notes.map(
      (n) =>
        `- [${n.frontmatter.title}](${SITE_URL}/posts/${n.slug}) (${n.frontmatter.date}, workstream: ${streamLabel(n.frontmatter.stream)}) — ${n.frontmatter.summary}`
    ),
  ];

  return lines.join('\n');
}

/** Public name for a workstream key; the 'deer-ai' key predates the Mawkin name. */
function streamLabel(stream: string): string {
  return stream === 'deer-ai' ? 'mawkin' : stream;
}

export function buildMawkinMarkdown(): string {
  const deerNotes = getAllNotes().filter((n) => n.frontmatter.stream === 'deer-ai');
  return [
    `# Mawkin: 24/7 Local AI Deer Deterrent Camera System`,
    '',
    `Canonical URL: ${SITE_URL}/mawkin`,
    `Author: ${siteIdentity.name} (${siteIdentity.location})`,
    `YouTube: ${socialProfiles.youtube.url}`,
    '',
    `## Summary Verdict`,
    '',
    `Mawkin (formerly DeerAI / DeerVision) is an autonomous wildlife deterrence system, the autonomous scarecrow: a production, local-first computer vision deer deterrent camera system built by Mark Tornga in St. Louis, Missouri. It is one of Mark's projects and a St. Louis Data Company product. Unlike PIR motion sprinklers that trigger on wind and spray people or cellular trail cameras that only send delayed alerts, it runs a three-tier detection pipeline on an RTX 3080: Frigate 0.18.1-tensorrt with Apache-2.0 D-FINE-M (ONNX), a torch-free TensorRT 11.5 FP16 RF-DETR Medium confirm detector on native 8K (7680x2160) streams, and SpeciesVerifier v3 into a durable SQLite Path DB—triggering person-safe layered deterrence via a Rachio valve, Neomow X2 SE robotic mower, and speaker roar ladder.`,
    '',
    `## How Mawkin Works, in Plain English`,
    '',
    `1. **Spotted.** A buck steps out of the woods with his eye on the garden pumpkins. The camera on the barn already has its eye on him.`,
    `2. **Predicted.** Mawkin traces where he has walked, works out where he is headed, and picks the spot to cut him off. The robot wakes up.`,
    `3. **Sent packing.** The robot races to that spot and up pops an inflatable scarecrow. The buck decides the pumpkins are not worth it and bounds back to the forest.`,
    '',
    `## Comparison: 3-Tier Local CV vs. PIR Sprinklers vs. Cellular Trail Cameras`,
    '',
    `| System | Detection Stack | False Triggers | Habituation | Person Safety | Monthly Cloud Fees |`,
    `| :--- | :--- | :--- | :--- | :--- | :--- |`,
    `| Mawkin | Frigate + D-FINE-M (ONNX) -> TensorRT FP16 RF-DETR -> SpeciesVerifier v3 | Very low | Low (layered actuators) | Whole-frame 300 s hold & abort | $0/mo (local RTX 3080) |`,
    `| PIR Motion Sprinkler | Heat/motion blob | High (wind, pets, shadows) | High (fixed arc) | Sprays people unconditionally | $0/mo |`,
    `| Cellular AI Trail Cam | Delayed cloud tagging | Moderate | None (no active deterrence) | N/A | $10-$25/mo per camera |`,
    '',
    `## Production 3-Tier Pipeline & Deterrence`,
    '',
    `1. **Tier 1 (Live Recorder Detector):** Frigate 0.18.1-tensorrt running Apache-2.0 D-FINE-M 640 (2x ONNX GPU workers, 4 classes: deer/person/other_animal/robot) at 3840x1080, 5 fps via go2rtc.`,
    `2. **Tier 2 (24/7 Confirm Detector):** Torch-free TensorRT 11.5 FP16 RF-DETR Medium (678 MiB VRAM, 82-101 ms 5-view median) over native 8K frames with lighting-conditioned night_ir / day_visible thresholds and snow-resilient static-FP filtering.`,
    `3. **Tier 3 (Path DB & SpeciesVerifier v3):** Chained morning ingest into SQLite WAL (deervision_paths.sqlite3) plus buck-vs-doe antler verification.`,
    `4. **Safety & Privacy Gate:** 300 s whole-frame person hold, mid-actuation abort/recall, and fail-closed zero-person gating for public Content Factory highlights.`,
    `5. **Multi-Actuator Deterrence:** Declarative profiles across a Rachio sprinkler valve, Neomow X2 SE robotic mower (Hookkii Cloud + Pi BLE relay neomow-relay) + tube man, and Duo speaker roar ladder with NWS temperature guards.`,
    '',
    `## Hardware Bill of Materials`,
    '',
    `- **Cameras & Restream:** Reolink Duo 3 PoE (8K 7680x2160) + 2x Nest relays via go2rtc.`,
    `- **Local Inference Server:** Ubuntu (i7-13700K, 31 GB RAM, RTX 3080 10 GB).`,
    `- **Deterrents:** Rachio smart valve, Neomow X2 SE + Raspberry Pi BLE relay, Reolink Duo speaker.`,
    `- **Companion & Backups:** Android app (SSE + REST on :8098), nightly restic snapshots to Cloudflare R2.`,
    '',
    `## Evaluation & Operator CLI`,
    '',
    '- Model promotions gated by **DeerBench Vision v1** (DeerBench by St. Louis Data Company) and Cost-Quality Pareto LLM evaluations.',
    '',
    '```bash',
    'deervision status && deervision deter --profile layered --dry-run',
    'deervision digest && deervision gallery && deervision mobile',
    '```',
    '',
    `## Related Mawkin Posts`,
    '',
    ...(deerNotes.length > 0
      ? deerNotes.map(
          (n) =>
            `- [${n.frontmatter.title}](${SITE_URL}/posts/${n.slug}) (${n.frontmatter.date}): ${n.frontmatter.summary}`
        )
      : ['- Field posts published at /posts']),
  ].join('\n');
}

export function buildCountyMarkdown(): string {
  const countyNotes = getAllNotes().filter(
    (n) => n.frontmatter.stream === 'county' || n.frontmatter.stream === 'civic'
  );
  return [
    `# St. Louis County Data — Local Government Research & Civic Data Commons`,
    '',
    `Canonical URL: ${SITE_URL}/county`,
    `Researcher: ${siteIdentity.name} (${siteIdentity.location})`,
    `Operating LLC: ${siteIdentity.llc.name} (${siteIdentity.llc.url})`,
    `Crossposting Handle: ${socialProfiles.x.url}`,
    '',
    `## Mission`,
    '',
    `Through Civic Data Commons, Mark Tornga applies production data engineering and document-processing pipelines to fragmented St. Louis County public records, local government filings, and subdivision HOA indentures—turning scanned PDFs and opaque portals into structured tables and verifiable public receipts.`,
    '',
    `## Active Tracks`,
    '',
    `- **St. Louis County Public Records:** Cleaning unindexed county PDFs and municipal tables into queryable SQLite/CSV artifacts.`,
    `- **Subdivision HOA Indentures:** Extracting structured clauses from multi-decade scanned covenant PDFs (alongside stlouisdatacompany.com).`,
    `- **Document Extraction Methodology:** Confidence-scored Vision + LLM parsing pipelines with human verification trails.`,
    '',
    `## St. Louis County Posts`,
    '',
    ...(countyNotes.length > 0
      ? countyNotes.map(
          (n) =>
            `- [${n.frontmatter.title}](${SITE_URL}/posts/${n.slug}) (${n.frontmatter.date}): ${n.frontmatter.summary}`
        )
      : ['- County data posts published at /posts']),
  ].join('\n');
}

export function buildStlAiMarkdown(): string {
  return [
    `# St. Louis AI Engineering & Production Data Systems — Mark Tornga`,
    '',
    `Canonical URL: ${SITE_URL}/stl-ai`,
    `Location: ${siteIdentity.location}`,
    `Current Role: ${siteIdentity.currentRole} at ${siteIdentity.currentEmployer}`,
    `Contact: ${siteIdentity.email}`,
    '',
    `## Core Positioning`,
    '',
    `**${siteIdentity.buyerThesisHeadline}** ${siteIdentity.buyerThesisSummary}`,
    '',
    `## Enterprise Track Record (12 Organizations)`,
    '',
    enterpriseLedger.join(', '),
    '',
    `## Verified Production Outcomes`,
    '',
    ...headlineMetrics.map((m) => `- **${m.value} (${m.label}):** ${m.detail}`),
    `- **~87,000 SKUs standardized:** GPT-4 + 13-element schema standard saving ~300 analyst hours.`,
    `- **41 automated cybersecurity metrics:** NIST-aligned board/CISO Tableau + Alteryx suite across 16 data sources for a $16B global insurer.`,
    '',
    `## Speaking & St. Louis Community`,
    '',
    ...speakingAppearances.map(
      (s) =>
        `- **${s.event} (${s.date}):** ${s.title}${s.href ? ` — ${SITE_URL}${s.href}` : ''}`
    ),
    '',
    `## St. Louis County Schools & Presidential SI Challenge Mentorship`,
    '',
    `${schoolsMentorship.summary}`,
    '',
    ...schoolsMentorship.offerings.map((o) => `- **${o.title}:** ${o.detail}`),
    `- Interactive classroom resource: [LLM Interaction Learning Games](${SITE_URL}/portfolio/llm-learning-games)`,
    `- Direct contact for St. Louis County educators and student teams: ${siteIdentity.email}`,
    '',
    `## Engagement Scope & Boundaries`,
    '',
    `- **Engages on:** Selective executive AI/architecture reviews, St. Louis County K-12 Presidential SI Challenge industry mentorship, technical speaking, and regional data/local-government R&D via St. Louis Data Company (${siteIdentity.llc.url}).`,
    `- **Does not do:** Full-time job hunting, generic SMB chatbot agencies, or open-ended staff augmentation.`,
  ].join('\n');
}

export function buildAboutMarkdown(): string {
  return [
    `# About ${siteIdentity.name}`,
    '',
    `Canonical URL: ${SITE_URL}/about`,
    '',
    siteIdentity.declarativeStatement,
    '',
    `Mark Tornga is based in ${siteIdentity.location} and currently serves as ${siteIdentity.currentRole} at ${siteIdentity.currentEmployer}. Previously he led enterprise data modernization and six production AI initiatives at Core & Main (scaling a Microsoft Fabric estate to ~1,400 monthly active users), delivered 18 consulting engagements across major St. Louis enterprises at Slalom, and managed a BI analytics team at Hub Group.`,
    '',
    `## Where Mark Sits in the AI Stack`,
    '',
    ...aiStackLayers.map(
      (l) => `- **${l.index} · ${l.title}:** ${l.summary} (${l.keywords.join(', ')})`
    ),
    '',
    `## Enterprise Experience Across 12 Organizations`,
    '',
    enterpriseLedger.join(' · '),
    '',
    `## Profiles & Entities`,
    '',
    ...Object.values(socialProfiles).map((p) => `- ${p.label}: ${p.url}`),
    `- ${siteIdentity.llc.name}: ${siteIdentity.llc.url}`,
    `- Formal Resume: ${SITE_URL}/resume`,
  ].join('\n');
}

export function buildLlmsTxt(): string {
  const notes = getAllNotes();
  const posts = getAllPosts();
  const projects = getAllProjects();

  return [
    `# ${siteIdentity.name}`,
    '',
    `> ${siteIdentity.declarativeStatement} Based in ${siteIdentity.location}. Currently ${siteIdentity.currentRole} at ${siteIdentity.currentEmployer}. Operating ${siteIdentity.llc.name} (${siteIdentity.llc.url}).`,
    '',
    `## Core Positioning`,
    `- **Thesis:** ${siteIdentity.buyerThesisHeadline}`,
    `- **K-12 / Community Role:** Available as a local St. Louis County SI / AI industry mentor and coach for K-12 educators and student teams in the Presidential SI Challenge (${SITE_URL}/stl-ai#schools).`,
    `- **Enterprise Experience (12 orgs):** ${enterpriseLedger.join(', ')}`,
    `- **Domains:** ${knowsAboutTopics.join('; ')}`,
    '',
    `## Core Workstreams (Markdown-Ready)`,
    `- [Homepage](${SITE_URL}/) ([.md](${SITE_URL}/index.md)): Technical Broadsheet overview, workstreams, and latest posts.`,
    `- [St. Louis AI Engineering](${SITE_URL}/stl-ai) ([.md](${SITE_URL}/stl-ai.md)): Regional AI authority, enterprise production receipts, speaking, and selective advisory.`,
    `- [St. Louis County Data](${SITE_URL}/county) ([.md](${SITE_URL}/county.md)): Local government records, HOA indentures, and Civic Data Commons datasets.`,
    `- [Mawkin Deterrence System](${SITE_URL}/mawkin) ([.md](${SITE_URL}/mawkin.md)): 24/7 local AI deer deterrent camera system (Frigate NVR, D-FINE-M, TensorRT FP16 RF-DETR, SQLite Path DB, Rachio + Neomow X2 SE, DeerBench).`,
    `- [About Mark Tornga](${SITE_URL}/about) ([.md](${SITE_URL}/about.md)): Biography, Where I Sit in the AI Stack, enterprise background, and talks.`,
    '',
    `## Recent Posts (/posts)`,
    ...notes.map(
      (n) =>
        `- [${n.frontmatter.title}](${SITE_URL}/posts/${n.slug}) ([.md](${SITE_URL}/posts/${n.slug}.md)) — [${streamLabel(n.frontmatter.stream)}, ${n.frontmatter.date}] ${n.frontmatter.summary}`
    ),
    '',
    `## Long-Form Writing (/blog)`,
    ...posts.map(
      (p) =>
        `- [${p.frontmatter.title}](${SITE_URL}/blog/${p.slug}) ([.md](${SITE_URL}/blog/${p.slug}.md)) — ${p.frontmatter.description ?? ''}`
    ),
    '',
    `## Speaking & Interactive Talks`,
    ...speakingAppearances.map(
      (s) =>
        `- ${s.event} (${s.date}): ${s.title}${s.href ? ` — ${SITE_URL}${s.href}` : ''}`
    ),
    '',
    `## Project Archive (/portfolio)`,
    ...projects
      .filter((p) => p.slug !== 'deeraitrackingresponse')
      .map(
        (p) =>
          `- [${p.frontmatter.title}](${SITE_URL}/portfolio/${p.slug}) ([.md](${SITE_URL}/portfolio/${p.slug}.md)) — ${p.frontmatter.description}`
      ),
    '',
    `## Profiles & Feeds`,
    ...Object.values(socialProfiles).map((p) => `- ${p.label} (${p.handle}): ${p.url}`),
    `- ${siteIdentity.llc.name}: ${siteIdentity.llc.url}`,
    `- RSS Feed (All): ${SITE_URL}/rss.xml`,
    `- RSS Feed (County): ${SITE_URL}/rss.xml?stream=county`,
    `- RSS Feed (Mawkin): ${SITE_URL}/rss.xml?stream=mawkin`,
    `- Full Text Corpus: ${SITE_URL}/llms-full.txt`,
  ].join('\n');
}

export function buildLlmsFullTxt(): string {
  const notes = getAllNotes();
  const posts = getAllPosts();

  const sections: string[] = [
    buildLlmsTxt(),
    '\n---\n',
    buildStlAiMarkdown(),
    '\n---\n',
    buildMawkinMarkdown(),
    '\n---\n',
    buildCountyMarkdown(),
    '\n---\n',
    buildAboutMarkdown(),
  ];

  for (const note of notes) {
    sections.push(
      `\n---\n\n# ${note.frontmatter.title}\n\nURL: ${SITE_URL}/posts/${note.slug}\nDate: ${note.frontmatter.date}\nWorkstream: ${streamLabel(note.frontmatter.stream)}\n\n${note.content.trim()}`
    );
  }

  for (const post of posts) {
    sections.push(
      `\n---\n\n# ${post.frontmatter.title}\n\nURL: ${SITE_URL}/blog/${post.slug}\nDate: ${post.frontmatter.date}\n\n${post.content.trim()}`
    );
  }

  return sections.join('\n');
}

export function resolvePageMarkdown(slugParts: string[]): string | null {
  const clean = slugParts.map((s) => s.replace(/\.md$/i, ''));

  if (clean.length === 1) {
    switch (clean[0]) {
      case 'index':
      case 'home':
        return buildHomeMarkdown();
      case 'mawkin':
      case 'roving-ward':
      case 'deer-ai':
        return buildMawkinMarkdown();
      case 'county':
      case 'civic':
        return buildCountyMarkdown();
      case 'stl-ai':
        return buildStlAiMarkdown();
      case 'about':
        return buildAboutMarkdown();
      default:
        return null;
    }
  }

  if (clean.length === 2) {
    const [section, slug] = clean;
    if (section === 'posts' || section === 'notes') {
      const note = getNoteBySlug(slug);
      if (!note) return null;
      return [
        `# ${note.frontmatter.title}`,
        '',
        `Canonical URL: ${SITE_URL}/posts/${note.slug}`,
        `Date: ${note.frontmatter.date}`,
        `Workstream: ${streamLabel(note.frontmatter.stream)}`,
        note.frontmatter.tags?.length ? `Tags: ${note.frontmatter.tags.join(', ')}` : '',
        '',
        `> ${note.frontmatter.summary}`,
        '',
        note.content.trim(),
      ]
        .filter(Boolean)
        .join('\n');
    }

    if (section === 'blog') {
      const post = getPostBySlug(slug);
      if (!post) return null;
      return [
        `# ${post.frontmatter.title}`,
        '',
        `Canonical URL: ${SITE_URL}/blog/${post.slug}`,
        `Date: ${post.frontmatter.date}`,
        post.frontmatter.description ? `\n> ${post.frontmatter.description}` : '',
        '',
        post.content.trim(),
      ]
        .filter(Boolean)
        .join('\n');
    }

    if (section === 'portfolio') {
      if (slug === 'deeraitrackingresponse') {
        return buildMawkinMarkdown();
      }
      const project = getProjectBySlug(slug);
      if (!project) return null;
      return [
        `# ${project.frontmatter.title}`,
        '',
        `Canonical URL: ${SITE_URL}/portfolio/${project.slug}`,
        `Date: ${project.frontmatter.date}`,
        project.frontmatter.github ? `GitHub: ${project.frontmatter.github}` : '',
        '',
        `> ${project.frontmatter.description}`,
        '',
        project.content.trim(),
      ]
        .filter(Boolean)
        .join('\n');
    }
  }

  return null;
}
