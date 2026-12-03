import type { Project } from "@/content/site";

export default function ProjectCard({ project }: { project: Project }) {
  const meta = [project.org, project.year].filter(Boolean).join(" | ");
  return (
    <article className="flex h-full flex-col rounded-md border border-line bg-white p-5 transition-colors hover:border-blueprint sm:p-6">
      <div className="mb-3 flex items-start justify-between gap-3">
        <h3 className="font-display text-lg font-semibold leading-snug">
          {project.title}
        </h3>
        <span className="shrink-0 rounded-sm border border-copper/50 px-2 py-0.5 font-mono text-[11px] uppercase tracking-[0.14em] text-copper">
          {project.status}
        </span>
      </div>
      {meta && (
        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
          {meta}
        </p>
      )}
      <dl className="space-y-3 text-[15px] leading-relaxed text-ink">
        <div>
          <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-blueprint">
            Why
          </dt>
          <dd>{project.why}</dd>
        </div>
        <div>
          <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-blueprint">
            What
          </dt>
          <dd>{project.what}</dd>
        </div>
        {project.solves && (
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-blueprint">
              Solves
            </dt>
            <dd>{project.solves}</dd>
          </div>
        )}
      </dl>
      {project.stack && (
        <p className="mt-4 font-mono text-xs text-muted">{project.stack}</p>
      )}
      {project.note && (
        <p className="mt-3 border-l-2 border-copper/60 pl-3 text-sm text-muted">
          {project.note}
        </p>
      )}
      {project.link && (
        <a
          href={project.link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-auto inline-block pt-4 font-mono text-xs uppercase tracking-[0.12em] text-blueprint underline-offset-4 hover:underline"
        >
          {project.link.label}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      )}
    </article>
  );
}
