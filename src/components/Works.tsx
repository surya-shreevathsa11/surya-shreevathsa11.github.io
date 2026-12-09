import {
  moreWork,
  projectExtras,
  projectGroups,
  projects,
  type Project,
} from "@/content/site";
import ImageVisual from "./ImageVisual";
import InView from "./InView";
import SectionHead from "./SectionHead";
import WorkStack from "./WorkStack";
import { Pill } from "./ui";

const pad = (n: number) => String(n).padStart(2, "0");

function GroupHead({ group }: { group: "primary" | "secondary" }) {
  const g = projectGroups[group];
  const primary = group === "primary";
  return (
    <InView className="mb-8 mt-4 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 border-t border-ink/80 pt-6">
      <div className="rv">
        <h3
          className={`font-[620] tracking-[-0.05em] ${
            primary
              ? "text-[clamp(2rem,3.4vw,3rem)]"
              : "text-[clamp(1.6rem,2.6vw,2.3rem)] text-ink-2"
          }`}
        >
          {g.title}
        </h3>
      </div>
      <p className="rv max-w-[360px] text-[14.5px] leading-snug text-muted">
        {g.intro}
      </p>
    </InView>
  );
}

/** Large sticky card: the main work. */
function PrimaryCard({
  project: p,
  index,
  total,
}: {
  project: Project;
  index: number;
  total: number;
}) {
  const x = projectExtras[p.title] ?? { theme: "light" as const };
  const dark = x.theme === "dark";
  const bg = dark ? "#0e0e0e" : x.theme === "sand" ? "#ece9e3" : "#ffffff";
  const meta = [p.org, p.year].filter(Boolean).join(" · ");
  return (
    <article className="wkc group">
      <div
        className={`wkc-in relative grid overflow-hidden rounded-[20px] p-[11px] md:min-h-[620px] md:grid-cols-[minmax(0,42%)_1fr] lg:min-h-[min(702px,calc(100svh-150px))] ${dark ? "text-white" : "text-ink"}`}
        style={{ background: bg }}
      >
        <div className="flex flex-col p-4 md:p-[26px]">
          <div className="flex items-center justify-between font-mono text-[11.5px] opacity-70">
            <span>
              {pad(index)} / {pad(total)}
            </span>
            <span>{p.status}</span>
          </div>
          <h3 className="mt-8 text-[clamp(2rem,3.6vw,3.5rem)] font-[620] leading-[0.92] tracking-[-0.065em] md:mt-12">
            {p.title}
          </h3>
          {meta && (
            <p className="mt-3 font-mono text-[12.5px] opacity-60">{meta}</p>
          )}
          <p
            className={`mt-5 max-w-[470px] text-[14.5px] leading-[1.5] ${dark ? "text-white/85" : "text-ink-2"}`}
          >
            {p.what}
          </p>
          <p
            className={`mt-3 max-w-[470px] text-[13px] leading-snug ${dark ? "text-white/55" : "text-muted"}`}
          >
            Why: {p.why}
            {p.solves && <> Solves: {p.solves}</>}
            {p.note && <> {p.note}</>}
          </p>
          {p.stack && (
            <ul className="mt-5 flex flex-wrap gap-1.5">
              {p.stack.split(", ").map((t) => (
                <li
                  key={t}
                  className={`rounded-full border px-3 py-1 text-[12px] ${dark ? "border-white/20" : "border-line"}`}
                >
                  {t}
                </li>
              ))}
            </ul>
          )}
          <div
            className={`mt-8 flex flex-wrap items-end justify-between gap-4 border-t pt-5 md:mt-auto ${dark ? "border-white/15" : "border-line"}`}
          >
            {x.stat ? (
              <p>
                <span className="block text-[clamp(2.2rem,3.4vw,3.2rem)] font-semibold leading-none tracking-[-0.05em] text-accent">
                  {x.stat.value}
                </span>
                <span className="mt-1 block font-mono text-[11.5px] opacity-60">
                  {x.stat.label}
                </span>
              </p>
            ) : (
              <span />
            )}
            {p.link && (
              <Pill
                href={p.link.href}
                external
                size="sm"
                tone={dark ? "light" : "dark"}
              >
                {p.link.label}
              </Pill>
            )}
          </div>
        </div>
        <div className="relative min-h-[300px] overflow-hidden rounded-[14px] bg-sand">
          {x.image && <ImageVisual image={x.image} />}
        </div>
        <span
          aria-hidden="true"
          className="wkc-dim pointer-events-none absolute inset-0 bg-paper"
        />
      </div>
    </article>
  );
}

/** Smaller horizontal row for web and app work. */
function SecondaryRow({
  project: p,
  index,
  total,
}: {
  project: Project;
  index: number;
  total: number;
}) {
  const x = projectExtras[p.title];
  const meta = [p.year, p.status].filter(Boolean).join(" · ");
  return (
    <InView>
      <article className="rv group grid overflow-hidden rounded-[20px] border border-line bg-white md:grid-cols-[minmax(0,40%)_1fr]">
        <div className="relative aspect-[16/10] md:aspect-auto md:min-h-[300px]">
          {x?.image && <ImageVisual image={x.image} />}
        </div>
        <div className="flex flex-col p-6 md:p-8">
          <div className="flex items-center justify-between font-mono text-[11.5px] text-dim">
            <span>
              {pad(index)} / {pad(total)}
            </span>
            <span>{meta}</span>
          </div>
          <h3 className="mt-4 text-[clamp(1.7rem,2.6vw,2.4rem)] font-[620] leading-[0.95] tracking-[-0.055em]">
            {p.title}
          </h3>
          <p className="mt-3 max-w-[560px] text-[14.5px] leading-[1.5] text-ink-2">
            {p.what}
          </p>
          <p className="mt-2 max-w-[560px] text-[13px] leading-snug text-muted">
            Why: {p.why}
          </p>
          <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-5">
            {p.stack ? (
              <ul className="flex flex-wrap gap-1.5">
                {p.stack.split(", ").map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-line px-3 py-1 text-[12px] text-muted"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            ) : (
              <span />
            )}
            {p.link && (
              <Pill href={p.link.href} external size="sm" tone="dark">
                {p.link.label}
              </Pill>
            )}
          </div>
        </div>
      </article>
    </InView>
  );
}

export default function Works() {
  const primary = projects.filter((p) => p.group === "primary");
  const secondary = projects.filter((p) => p.group === "secondary");
  return (
    <section id="works" aria-labelledby="works-heading" className="wrap pb-24">
      <span id="projects" className="block" aria-hidden="true" />
      <SectionHead
        id="works-heading"
        title="Selected work"
        sup={String(projects.length)}
        right={
          <>
            <p className="text-[15px] leading-snug text-ink-2">
              Vehicle electronics, firmware and boards, plus web and app work.
            </p>
            <a
              href={moreWork.href}
              target="_blank"
              rel="noopener noreferrer"
              className="u-link mt-2 inline-block text-[14.5px] font-medium"
            >
              {moreWork.text}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </>
        }
      />

      <GroupHead group="primary" />
      <WorkStack>
        {primary.map((p, i) => (
          <PrimaryCard
            key={p.title}
            project={p}
            index={i + 1}
            total={primary.length}
          />
        ))}
      </WorkStack>

      <div className="mt-24 md:mt-32">
        <GroupHead group="secondary" />
        <div className="grid gap-4">
          {secondary.map((p, i) => (
            <SecondaryRow
              key={p.title}
              project={p}
              index={i + 1}
              total={secondary.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
