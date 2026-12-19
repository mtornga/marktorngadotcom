#!/usr/bin/env node
/**
 * POSSE Post Scaffolding Helper
 * Usage:
 *   npm run new-note -- --stream county --title "Your headline here"
 */
import fs from 'fs';
import path from 'path';

const args = process.argv.slice(2);
function getArg(flag, fallback = '') {
  const idx = args.indexOf(flag);
  if (idx !== -1 && args[idx + 1]) return args[idx + 1];
  return fallback;
}

const VALID_STREAMS = new Set(['ai', 'county', 'deer-ai', 'stl']);
const rawStream = getArg('--stream', 'ai');
const stream = rawStream === 'civic' ? 'county' : rawStream;
const title = getArg('--title', 'Untitled Post');
const summary = getArg(
  '--summary',
  'One-sentence direct finding for the feed, OG card, and llms.txt.'
);

if (!VALID_STREAMS.has(stream)) {
  console.error(
    `Invalid --stream "${stream}". Use one of: ${Array.from(VALID_STREAMS).join(', ')}`
  );
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
const slugBody = title
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '')
  .slice(0, 60);
const slug = `${today}-${slugBody || 'post'}`;
const notesDir = path.join(process.cwd(), 'content', 'notes');
const filePath = path.join(notesDir, `${slug}.mdx`);

fs.mkdirSync(notesDir, { recursive: true });

if (fs.existsSync(filePath)) {
  console.error(`Post already exists: ${filePath}`);
  process.exit(1);
}

const template = `---
title: "${title.replace(/"/g, '\\"')}"
date: "${today}"
stream: "${stream}"
summary: "${summary.replace(/"/g, '\\"')}"
tags: ["${stream}"]
thumbnail: ""
thumbnailAlt: ""
thumbnailMetric: ""
syndication:
  x: ""
  threads: ""
  youtube: ""
---

Lead with the concrete finding, metric, or observation in the first 100 words.

- **Source / Receipt:** Link or describe the primary dataset, repo, or clip.
- **Key Takeaway:** Keep it crisp and verifiable.
`;

fs.writeFileSync(filePath, template, 'utf8');

const canonicalUrl = `https://marktornga.com/posts/${slug}`;

console.log(`Created: ${filePath}`);
console.log('');
console.log('--- Ready-to-crosspost X / Threads draft ---');
console.log(`${title}\n\n${summary}\n\nFull post + receipts: ${canonicalUrl}`);
