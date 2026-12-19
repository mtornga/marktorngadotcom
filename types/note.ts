import { ContentStream } from '@/lib/site-data';

export interface NoteSyndication {
  x?: string;
  threads?: string;
  youtube?: string;
}

export interface NoteFrontMatter {
  title: string;
  date: string;
  stream: ContentStream;
  summary: string;
  tags?: string[];
  thumbnail?: string;
  thumbnailAlt?: string;
  thumbnailMetric?: string;
  syndication?: NoteSyndication;
  metrics?: string[];
  featured?: boolean;
}

export interface Note {
  slug: string;
  frontmatter: NoteFrontMatter;
  content: string;
}

export interface FeedItem {
  id: string;
  kind: 'note' | 'essay';
  stream: ContentStream | 'writing';
  slug: string;
  href: string;
  title: string;
  date: string;
  summary: string;
  tags: string[];
  thumbnail?: string;
  thumbnailAlt?: string;
  thumbnailMetric?: string;
  syndication?: NoteSyndication;
}
