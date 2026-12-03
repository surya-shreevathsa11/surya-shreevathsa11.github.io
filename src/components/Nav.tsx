import { identity, nav } from "@/content/site";

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-[1100px] items-center justify-between gap-4 px-5 py-3 sm:px-8"
      >
        <a
          href="#top"
          className="font-display text-sm font-semibold tracking-tight"
        >
          {identity.name}
        </a>
        <ul className="flex flex-wrap items-center justify-end gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-[0.12em] text-muted sm:gap-x-6 sm:text-xs">
          {nav.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="py-1 transition-colors hover:text-blueprint"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
