import { ProjectFrontMatter } from '@/types/project';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { statusBadgeVariant } from '@/lib/statusBadge';

interface ProjectHeroProps {
  frontmatter: ProjectFrontMatter;
}

export default function ProjectHero({ frontmatter }: ProjectHeroProps) {
  const { title, description, heroImage, tags, github, demo, status } = frontmatter;

  return (
    <div className="mb-12 border-b-2 border-ink pb-8">
      {heroImage && (
        <div className="relative mb-6 h-72 w-full overflow-hidden border border-rule sm:h-96">
          <img
            src={heroImage}
            alt={title}
            className="h-full w-full object-cover"
          />
        </div>
      )}

      {status && (
        <div className="mb-3">
          <Badge variant={statusBadgeVariant(status)}>{status}</Badge>
        </div>
      )}

      <h1 className="font-heading text-3xl font-bold tracking-tight text-ink sm:text-5xl">
        {title}
      </h1>

      <p className="mt-3 max-w-3xl text-lg leading-relaxed text-ink-muted">
        {description}
      </p>

      {tags && tags.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="border border-rule bg-paper-subtle px-2 py-0.5 font-mono text-xs text-ink-muted"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {(github || demo) && (
        <div className="mt-6 flex flex-wrap gap-3">
          {github && (
            <Button href={github} variant="primary" size="md">
              View on GitHub ↗
            </Button>
          )}
          {demo && (
            <Button href={demo} variant="secondary" size="md">
              Live Demo ↗
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
