import Link from 'next/link';
import { Project } from '@/types/project';
import Badge from '@/components/ui/Badge';
import { statusBadgeVariant } from '@/lib/statusBadge';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const { slug, frontmatter } = project;
  const { title, description, href, heroImage, tags, status } = frontmatter;
  const cardHref =
    slug === 'deeraitrackingresponse' ? '/roving-ward' : href || `/portfolio/${slug}`;

  return (
    <Link
      href={cardHref}
      className="group flex h-full flex-col border border-rule bg-surface transition-colors hover:border-ink"
    >
      {heroImage && (
        <div className="relative h-44 w-full overflow-hidden border-b border-rule">
          <img
            src={heroImage}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-5">
        {status && (
          <div className="mb-2.5">
            <Badge variant={statusBadgeVariant(status)}>{status}</Badge>
          </div>
        )}

        <h3 className="font-heading text-xl font-bold tracking-tight text-ink group-hover:text-ai-700">
          {title}
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted line-clamp-3">
          {description}
        </p>

        {tags && tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5 border-t border-rule pt-3">
            {tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                className="border border-rule bg-paper px-1.5 py-0.5 font-mono text-[10px] text-ink-muted"
              >
                {tag}
              </span>
            ))}
            {tags.length > 4 && (
              <span className="border border-rule bg-paper px-1.5 py-0.5 font-mono text-[10px] text-ink-faint">
                +{tags.length - 4}
              </span>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}
