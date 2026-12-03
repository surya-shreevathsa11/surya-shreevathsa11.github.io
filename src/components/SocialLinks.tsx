import { identity } from "@/content/site";

const base =
  "inline-flex items-center gap-2 rounded-sm border px-4 py-3 font-mono text-xs uppercase tracking-[0.12em] transition-colors";

export function LinkedInLink({
  className = "",
  showHandle = true,
}: {
  className?: string;
  showHandle?: boolean;
}) {
  return (
    <a
      href={identity.linkedin}
      target="_blank"
      rel="me noopener noreferrer"
      className={`${base} border-ink text-ink hover:border-blueprint hover:text-blueprint ${className}`}
    >
      <span>LinkedIn</span>
      {showHandle && (
        <span className="normal-case tracking-normal text-muted">
          {identity.linkedinHandle}
        </span>
      )}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function GitHubLink({
  className = "",
  showHandle = true,
}: {
  className?: string;
  showHandle?: boolean;
}) {
  return (
    <a
      href={identity.github}
      target="_blank"
      rel="me noopener noreferrer"
      className={`${base} border-ink text-ink hover:border-blueprint hover:text-blueprint ${className}`}
    >
      <span>GitHub</span>
      {showHandle && (
        <span className="normal-case tracking-normal text-muted">
          {identity.githubHandle}
        </span>
      )}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
