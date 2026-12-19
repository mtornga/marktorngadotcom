import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { Project, ProjectFrontMatter } from '@/types/project';
import { Post, PostFrontMatter } from '@/types/post';
import { FeedItem, Note, NoteFrontMatter } from '@/types/note';
import { ContentStream } from '@/lib/site-data';

const projectsDirectory = path.join(process.cwd(), 'content/projects');
const postsDirectory = path.join(process.cwd(), 'content/posts');
const notesDirectory = path.join(process.cwd(), 'content/notes');

// ============================================
// Projects / Builds
// ============================================

export function getProjectSlugs(): string[] {
  try {
    const files = fs.readdirSync(projectsDirectory);
    return files
      .filter((file) => file.endsWith('.mdx') || file.endsWith('.md'))
      .map((file) => file.replace(/\.mdx?$/, ''));
  } catch {
    return [];
  }
}

export function getProjectBySlug(slug: string): Project | null {
  try {
    const realSlug = slug.replace(/\.mdx?$/, '');
    const fullPath = path.join(projectsDirectory, `${realSlug}.mdx`);

    if (!fs.existsSync(fullPath)) {
      return null;
    }

    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    return {
      slug: realSlug,
      frontmatter: data as ProjectFrontMatter,
      content,
    };
  } catch (error) {
    console.error(`Error reading project ${slug}:`, error);
    return null;
  }
}

export function getAllProjects(): Project[] {
  const slugs = getProjectSlugs();
  return slugs
    .map((slug) => getProjectBySlug(slug))
    .filter((project): project is Project => project !== null)
    .sort((a, b) => {
      const dateA = new Date(a.frontmatter.date || 0);
      const dateB = new Date(b.frontmatter.date || 0);
      return dateB.getTime() - dateA.getTime();
    });
}

export function getFeaturedProjects(): Project[] {
  return getAllProjects().filter((project) => project.frontmatter.featured === true);
}

// ============================================
// Long-Form Essays (/blog)
// ============================================

export function getPostSlugs(): string[] {
  try {
    const files = fs.readdirSync(postsDirectory);
    return files
      .filter((file) => file.endsWith('.mdx') || file.endsWith('.md'))
      .map((file) => file.replace(/\.mdx?$/, ''));
  } catch {
    return [];
  }
}

export function getPostBySlug(slug: string): Post | null {
  try {
    const realSlug = slug.replace(/\.mdx?$/, '');

    let fullPath = path.join(postsDirectory, `${realSlug}.mdx`);
    if (!fs.existsSync(fullPath)) {
      fullPath = path.join(postsDirectory, `${realSlug}.md`);
    }

    if (!fs.existsSync(fullPath)) {
      return null;
    }

    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    return {
      slug: realSlug,
      frontmatter: data as PostFrontMatter,
      content,
    };
  } catch (error) {
    console.error(`Error reading post ${slug}:`, error);
    return null;
  }
}

export function getAllPosts(): Post[] {
  const slugs = getPostSlugs();
  return slugs
    .map((slug) => getPostBySlug(slug))
    .filter((post): post is Post => post !== null)
    .sort((a, b) => {
      const dateA = new Date(a.frontmatter.date || 0);
      const dateB = new Date(b.frontmatter.date || 0);
      return dateB.getTime() - dateA.getTime();
    });
}

// ============================================
// Workstream Posts (/posts, stored in content/notes/)
// ============================================

export function getNoteSlugs(): string[] {
  try {
    if (!fs.existsSync(notesDirectory)) {
      return [];
    }
    const files = fs.readdirSync(notesDirectory);
    return files
      .filter((file) => file.endsWith('.mdx') || file.endsWith('.md'))
      .map((file) => file.replace(/\.mdx?$/, ''));
  } catch {
    return [];
  }
}

export function getNoteBySlug(slug: string): Note | null {
  try {
    const realSlug = slug.replace(/\.mdx?$/, '');
    let fullPath = path.join(notesDirectory, `${realSlug}.mdx`);
    if (!fs.existsSync(fullPath)) {
      fullPath = path.join(notesDirectory, `${realSlug}.md`);
    }
    if (!fs.existsSync(fullPath)) {
      return null;
    }

    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    return {
      slug: realSlug,
      frontmatter: data as NoteFrontMatter,
      content,
    };
  } catch (error) {
    console.error(`Error reading note ${slug}:`, error);
    return null;
  }
}

export function getAllNotes(): Note[] {
  const slugs = getNoteSlugs();
  return slugs
    .map((slug) => getNoteBySlug(slug))
    .filter((note): note is Note => note !== null)
    .sort((a, b) => {
      const dateA = new Date(a.frontmatter.date || 0);
      const dateB = new Date(b.frontmatter.date || 0);
      return dateB.getTime() - dateA.getTime();
    });
}

export function getNotesByStream(stream: ContentStream): Note[] {
  return getAllNotes().filter((note) => {
    if (stream === 'county' || stream === 'civic') {
      return note.frontmatter.stream === 'county' || note.frontmatter.stream === 'civic';
    }
    if (stream === 'ai' || stream === 'stl') {
      return note.frontmatter.stream === 'ai' || note.frontmatter.stream === 'stl';
    }
    return note.frontmatter.stream === stream;
  });
}

/**
 * Unified chronological feed combining workstream posts and long-form essays.
 */
export function getUnifiedFeed(): FeedItem[] {
  const noteItems: FeedItem[] = getAllNotes().map((note) => ({
    id: `post-${note.slug}`,
    kind: 'note',
    stream: note.frontmatter.stream === 'civic' ? 'county' : note.frontmatter.stream,
    slug: note.slug,
    href: `/posts/${note.slug}`,
    title: note.frontmatter.title,
    date: note.frontmatter.date,
    summary: note.frontmatter.summary,
    tags: note.frontmatter.tags ?? [],
    thumbnail: note.frontmatter.thumbnail,
    thumbnailAlt: note.frontmatter.thumbnailAlt,
    thumbnailMetric: note.frontmatter.thumbnailMetric,
    syndication: note.frontmatter.syndication,
  }));

  const essayItems: FeedItem[] = getAllPosts().map((post) => ({
    id: `essay-${post.slug}`,
    kind: 'essay',
    stream: 'writing',
    slug: post.slug,
    href: `/blog/${post.slug}`,
    title: post.frontmatter.title,
    date: post.frontmatter.date,
    summary: post.frontmatter.description ?? '',
    tags: post.frontmatter.tags ?? [],
    thumbnail: post.frontmatter.heroImage,
    thumbnailAlt: post.frontmatter.title,
    thumbnailMetric: 'ESSAY',
  }));

  return [...noteItems, ...essayItems].sort(
    (a, b) => new Date(b.date || 0).getTime() - new Date(a.date || 0).getTime()
  );
}
