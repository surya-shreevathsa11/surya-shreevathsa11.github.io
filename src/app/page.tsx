import type { Metadata } from "next";
import Band from "@/components/Band";
import CustomCursor from "@/components/CustomCursor";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import ImageTrail from "@/components/ImageTrail";
import InView from "@/components/InView";
import Kite from "@/components/Kite";
import Loader from "@/components/Loader";
import PortraitTurn from "@/components/PortraitTurn";
import ProjectVisual from "@/components/ProjectVisual";
import ServicesList from "@/components/ServicesList";
import SiteHeader from "@/components/SiteHeader";
import StarPattern from "@/components/StarPattern";
import WorkStack from "@/components/WorkStack";
import { ArrowIcon, Lines, Pill } from "@/components/ui";
import {
  about,
  aboutStatement,
  availability,
  certificateFolder,
  certifications,
  education,
  experience,
  identity,
  moreWork,
  pillars,
  platforms,
  portrait,
  processSteps,
  projectExtras,
  projects,
  serviceShort,
  services,
  servicesIntro,
  statement,
  tools,
} from "@/content/site";
import { structuredDataScript } from "@/lib/structured-data";

// Page-level SEO (kept out of the root layout so the 404 page gets no canonical
// and no structured data).
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const pad = (n: number) => String(n).padStart(2, "0");

const TERMINALS: Record<string, string[]> = {
  CloGem: [
    "$ clogem fix 'failing test in parser'",
    "draft    → patch proposed",
    "review   → 2 issues found",
    "improve  → patch revised",
    "✓ tests and lint pass in Docker",
  ],
  "PlanOS-Z": [
    "$ planos check job.pack",
    "timing      within budget",
    "resources   within limits",
    "permissions granted",
    "✓ accepted; trace recorded for replay",
  ],
  "Meen Vel in-car telemetry link": [
    "$ telemetry --link controller",
    "vehicle state  → in-car computer",
    "logging        → enabled",
    "display        → enabled",
  ],
};

function SectionHead({
  id,
  title,
  sup,
  right,
}: {
  id: string;
  title: string;
  sup?: string;
  right?: React.ReactNode;
}) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-14">
      <InView as="h2" id={id} className="t-h2">
        <Lines
          lines={[
            <>
              {title}
              {sup && (
                <sup className="ml-1 align-super font-mono text-[0.26em] font-normal tracking-normal text-dim">
                  ({sup})
                </sup>
              )}
            </>,
          ]}
        />
      </InView>
      {right && (
        <InView className="max-w-[380px] text-left md:text-right">
          <div className="rv">{right}</div>
        </InView>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredDataScript() }}
      />
      <Loader />
      <CustomCursor />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-white focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <SiteHeader />

      <main id="main">
        <Hero />

        {/* ---------- Statement ---------- */}
        <section
          aria-labelledby="stmt-heading"
          className="relative overflow-hidden pb-24 pt-24 md:pt-32"
        >
          <StarPattern
            id="intro"
            className="pointer-events-none absolute -right-24 top-[52px] w-[min(813px,80vw)]"
          />
          <ImageTrail />
          <div className="wrap relative">
            <InView as="h2" id="stmt-heading" className="t-stmt">
              <Lines
                lines={[
                  ...statement.lines,
                  <span key="d" className="text-dim">
                    {statement.dim}
                  </span>,
                ]}
              />
            </InView>

            <InView className="mt-12 flex flex-wrap gap-2.5">
              {platforms.map((p, i) => (
                <span
                  key={p.name}
                  className="rv inline-flex h-[46px] items-center gap-2.5 rounded-full border border-line bg-white pl-3.5 pr-[18px] text-[14.5px] font-[560]"
                  style={{ transitionDelay: `${i * 0.04}s` }}
                >
                  <span
                    aria-hidden="true"
                    className="grid size-[18px] place-items-center rounded-full bg-ink text-[8px] font-bold text-white"
                  >
                    {p.name[0]}
                  </span>
                  {p.name}
                  <span className="font-mono text-[12px] font-normal italic text-dim">
                    {p.kind}
                  </span>
                </span>
              ))}
            </InView>

            <InView className="mt-16 grid border-t border-ink/80 md:grid-cols-3">
              {pillars.map((p, i) => (
                <div
                  key={p.title}
                  className={`rv py-6 md:pr-8 ${i > 0 ? "md:border-l md:border-line md:pl-8" : ""}`}
                  style={{ transitionDelay: `${i * 0.08}s` }}
                >
                  <h3 className="text-[17px] font-semibold tracking-[-0.02em]">
                    {p.title}
                  </h3>
                  <p className="mt-3 max-w-[360px] text-[15px] leading-relaxed text-ink-2">
                    {p.text}{" "}
                    {i === 2 && (
                      <a href="#about" className="u-link font-medium text-ink">
                        About me
                      </a>
                    )}
                  </p>
                </div>
              ))}
            </InView>
          </div>
        </section>

        {/* ---------- Works ---------- */}
        <section
          id="works"
          aria-labelledby="works-heading"
          className="wrap pb-24"
        >
          <span id="projects" className="block" aria-hidden="true" />
          <SectionHead
            id="works-heading"
            title="Selected work"
            sup={String(projects.length)}
            right={
              <>
                <p className="text-[15px] leading-snug text-ink-2">
                  Software first, then the vehicle work at Meen Motors,
                  described by what it does and why.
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
          <WorkStack>
            {projects.map((p, i) => {
              const x = projectExtras[p.title] ?? {
                visual: "terminal" as const,
                theme: "light" as const,
              };
              const dark = x.theme === "dark";
              const bg = dark
                ? "#0e0e0e"
                : x.theme === "sand"
                  ? "#ece9e3"
                  : "#ffffff";
              const meta = [p.org, p.year, p.status]
                .filter(Boolean)
                .join(" · ");
              return (
                <article key={p.title} className="wkc group">
                  <div
                    className={`wkc-in relative grid overflow-hidden rounded-[20px] p-[11px] md:min-h-[620px] md:grid-cols-[minmax(0,40%)_1fr] lg:min-h-[min(702px,calc(100svh-150px))] ${dark ? "text-white" : "text-ink"}`}
                    style={{ background: bg }}
                  >
                    <div className="flex flex-col p-4 md:p-[26px]">
                      <div className="flex items-center justify-between font-mono text-[11.5px] opacity-70">
                        <span>
                          {pad(i + 1)} / {pad(projects.length)}
                        </span>
                        <span>{p.status}</span>
                      </div>
                      <h3 className="mt-10 text-[clamp(2.4rem,4.4vw,4.4rem)] font-[620] leading-[0.88] tracking-[-0.07em] md:mt-16">
                        {p.title}
                      </h3>
                      {meta && (
                        <p className="mt-3 font-mono text-[12.5px] opacity-60">
                          {meta}
                        </p>
                      )}
                      <p
                        className={`mt-5 max-w-[440px] text-[15.5px] leading-[1.45] ${dark ? "text-white/85" : "text-ink-2"}`}
                      >
                        {p.what}
                      </p>
                      <p
                        className={`mt-3 max-w-[440px] text-[13.5px] leading-snug ${dark ? "text-white/55" : "text-muted"}`}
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
                            <span className="block text-[clamp(2.4rem,3.6vw,3.5rem)] font-semibold leading-none tracking-[-0.05em] text-accent">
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
                      <ProjectVisual
                        variant={x.visual}
                        title={p.title}
                        lines={TERMINALS[p.title]}
                      />
                    </div>
                    <span
                      aria-hidden="true"
                      className="wkc-dim pointer-events-none absolute inset-0 bg-paper"
                    />
                  </div>
                </article>
              );
            })}
          </WorkStack>
        </section>

        <Band />

        {/* ---------- Services ---------- */}
        <section
          id="services"
          aria-labelledby="services-heading"
          className="wrap pb-28"
        >
          <SectionHead
            id="services-heading"
            title="Six things I do well"
            right={
              <>
                <p className="text-[15px] leading-snug text-ink-2">
                  {servicesIntro}
                </p>
                <a
                  href={`mailto:${identity.email}?subject=${encodeURIComponent("Project enquiry")}`}
                  className="u-link mt-2 inline-block text-[14.5px] font-medium"
                >
                  Start a conversation
                </a>
              </>
            }
          />
          <ServicesList />
        </section>

        {/* ---------- Process ---------- */}
        <section aria-labelledby="proc-heading" className="wrap pb-28">
          <SectionHead
            id="proc-heading"
            title="First call to working build"
            right={
              <p className="text-[15px] leading-snug text-ink-2">
                The same four steps for a website, a firmware module or a board.
                Bigger builds are scoped in the first step.
              </p>
            }
          />
          <InView className="grid gap-3 md:grid-cols-12">
            {processSteps.map((s, i) => {
              const styles = [
                "bg-[linear-gradient(160deg,#e98a33,#bd5105)] text-white",
                "bg-ink text-white",
                "bg-white text-ink",
                "bg-[linear-gradient(160deg,#2a2927,#0e0e0e)] text-white",
              ];
              const wide = i === 0 || i === 3;
              return (
                <div
                  key={s.title}
                  className={`rv relative flex min-h-[380px] flex-col overflow-hidden rounded-[20px] p-[clamp(22px,2.4vw,34.56px)] md:min-h-[461px] ${styles[i]} ${wide ? "md:col-span-7" : "md:col-span-5"}`}
                  style={{ transitionDelay: `${i * 0.08}s` }}
                >
                  <div className="relative z-[1] flex justify-between font-mono text-[11.5px] opacity-70">
                    <span>{pad(i + 1)}</span>
                    <span>{s.step}</span>
                  </div>
                  {i === 0 && (
                    <StarPattern
                      id="proc1"
                      color="#fffaf5"
                      className="absolute -right-10 -top-10 w-[420px] opacity-60"
                    />
                  )}
                  {i === 1 && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(60%_80%_at_70%_100%,rgba(255,77,31,0.45),transparent)]"
                    />
                  )}
                  {i === 2 && (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 200 140"
                      className="dots-run absolute right-8 top-14 w-[45%]"
                    >
                      {Array.from({ length: 7 }).map((_, r) =>
                        Array.from({ length: 9 }).map((_, c) => (
                          <circle
                            key={`${r}-${c}`}
                            cx={10 + c * 22}
                            cy={10 + r * 20}
                            r="3"
                            fill="#0e0e0e"
                            style={{ animationDelay: `${(r + c) * 0.08}s` }}
                          />
                        )),
                      )}
                      <path
                        d="M32 10 76 50 98 50 142 110 186 130"
                        fill="none"
                        stroke="#ff4d1f"
                        strokeWidth="2.5"
                      />
                    </svg>
                  )}
                  {i === 3 && (
                    <div
                      aria-hidden="true"
                      className="grid-floor absolute inset-x-0 bottom-0 h-[70%] opacity-60"
                    />
                  )}
                  <div className="relative z-[1] mt-auto">
                    <h3 className="text-[clamp(2.4rem,4vw,3.6rem)] font-[620] leading-[0.9] tracking-[-0.065em]">
                      {s.title}
                    </h3>
                    <p className="mt-3 max-w-[380px] text-[15px] leading-snug opacity-80">
                      {s.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </InView>
        </section>

        {/* ---------- About ---------- */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="relative overflow-hidden pb-28 pt-24"
        >
          <Kite className="right-[6%] top-0" />
          <div className="wrap grid items-center gap-10 md:grid-cols-[minmax(0,540px)_1fr] md:gap-[clamp(32px,5vw,80px)]">
            <InView className="rv overflow-hidden rounded-[20px] bg-[linear-gradient(160deg,#f6ece3,#e9d3bf)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={portrait.src}
                alt=""
                width={portrait.width}
                height={portrait.height}
                loading="lazy"
                className="mx-auto block w-[92%] pt-8"
              />
            </InView>
            <div>
              <InView as="h2" id="about-heading" className="t-h2">
                <Lines
                  lines={[
                    <>
                      {aboutStatement.lead}{" "}
                      <span className="text-dim">I like work</span>
                    </>,
                    <span key="2" className="text-dim">
                      that sits between
                    </span>,
                    <span key="3" className="text-dim">
                      hardware and software.
                    </span>,
                  ]}
                />
              </InView>
              <InView className="mt-8 max-w-[520px]">
                <p className="rv text-[15.5px] leading-relaxed text-ink-2">
                  {about}
                </p>
                <p className="rv mt-4 font-mono text-[12px] text-dim">
                  Languages: {identity.languages}
                </p>
              </InView>
            </div>
          </div>
        </section>

        {/* ---------- Résumé ---------- */}
        <section
          id="resume"
          aria-labelledby="resume-heading"
          className="wrap pb-28"
        >
          <span id="experience" className="block" aria-hidden="true" />
          <span id="skills" className="block" aria-hidden="true" />
          <span id="education" className="block" aria-hidden="true" />
          <SectionHead
            id="resume-heading"
            title="My résumé"
            right={
              <p className="text-[15px] leading-snug text-ink-2">
                The short version: experience, education and tools.
              </p>
            }
          />
          <div className="grid gap-10 lg:grid-cols-[minmax(0,543px)_1fr] lg:gap-[clamp(24px,3vw,48px)]">
            <div>
              <InView className="rv sticky top-[110px] flex min-h-[420px] flex-col rounded-[20px] bg-ink p-[clamp(26px,3vw,43.2px)] text-white">
                <p className="font-mono text-[12px] text-white/60">
                  {identity.name}
                </p>
                <p className="mt-6 text-[clamp(1.7rem,2.4vw,2.2rem)] font-semibold leading-[1.05] tracking-[-0.045em]">
                  Embedded systems engineer and software developer, from
                  firmware and boards to web apps that ship.
                </p>
                <div className="mt-auto flex flex-wrap items-center gap-5 pt-10">
                  <Pill
                    href={identity.resumeHref}
                    tone="accent"
                    download
                    size="sm"
                  >
                    Download CV
                  </Pill>
                  <a
                    href={identity.resumeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="u-link text-[14px] font-medium"
                  >
                    View in browser
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
                <p className="mt-6 font-mono text-[11.5px] text-white/50">
                  PDF
                </p>
              </InView>
            </div>

            <InView className="border-t border-ink/80">
              {experience.map((e, i) => (
                <div
                  key={`${e.org}-${e.dates}`}
                  className="rv grid gap-2 border-b border-line py-6 sm:grid-cols-[120px_1fr] sm:gap-6"
                >
                  <p className="font-mono text-[12px] text-dim">
                    {i === 0 ? "Now" : i === 1 ? "Also now" : "Before"}
                  </p>
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                      <h3 className="text-[19px] font-semibold tracking-[-0.03em]">
                        {e.title}, {e.org}
                      </h3>
                      <p className="font-mono text-[12px] text-dim">
                        {e.dates}
                      </p>
                    </div>
                    {e.sub && (
                      <p className="mt-0.5 text-[13px] text-muted">{e.sub}</p>
                    )}
                    <ul className="mt-2 space-y-1 text-[14px] leading-snug text-ink-2">
                      {e.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
              {education.map((e) => (
                <div
                  key={e.title}
                  className="rv grid gap-2 border-b border-line py-6 sm:grid-cols-[120px_1fr] sm:gap-6"
                >
                  <p className="font-mono text-[12px] text-dim">Education</p>
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                      <h3 className="text-[19px] font-semibold tracking-[-0.03em]">
                        {e.title}
                      </h3>
                      <p className="font-mono text-[12px] text-dim">
                        {e.dates}
                      </p>
                    </div>
                    <p className="mt-1 text-[14px] text-ink-2">{e.org}</p>
                    {e.note && (
                      <p className="mt-1 text-[13px] text-muted">{e.note}</p>
                    )}
                  </div>
                </div>
              ))}
              <div className="rv grid gap-2 border-b border-line py-6 sm:grid-cols-[120px_1fr] sm:gap-6">
                <p className="font-mono text-[12px] text-dim">Certificates</p>
                <div>
                  <ul className="space-y-2">
                    {certifications.map((c) => (
                      <li
                        key={c.name}
                        className="flex flex-wrap justify-between gap-x-6 text-[14px]"
                      >
                        <span className="font-medium">{c.name}</span>
                        <span className="font-mono text-[12px] text-dim">
                          {c.by} · {c.year}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={certificateFolder}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="u-link mt-3 inline-block text-[13.5px] font-medium"
                  >
                    Certificate folder
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </div>
              </div>
              <div className="rv grid gap-2 py-6 sm:grid-cols-[120px_1fr] sm:gap-6">
                <p className="font-mono text-[12px] text-dim">Tools</p>
                <ul className="flex flex-wrap gap-1.5">
                  {tools.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border border-line bg-white px-3 py-1.5 text-[12.5px] font-medium"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </InView>
          </div>
        </section>

        <Band />

        {/* ---------- FAQ ---------- */}
        <section
          id="faq"
          aria-labelledby="faq-heading"
          className="wrap grid gap-10 pb-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,721px)]"
        >
          <div>
            <div className="lg:sticky lg:top-[110px]">
              <InView as="h2" id="faq-heading" className="t-h2">
                <Lines lines={["Questions,", "answered"]} />
              </InView>
              <InView className="mt-8">
                <div className="rv flex max-w-[400px] gap-4 rounded-[16px] bg-white p-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/surya-avatar.jpg"
                    alt=""
                    width={64}
                    height={72}
                    loading="lazy"
                    className="h-[72px] w-16 shrink-0 rounded-lg object-cover"
                  />
                  <div className="text-[13.5px] leading-snug">
                    <p>
                      Not sure yet? Send a few lines about the project and I
                      will reply with an honest take on how I can help.
                    </p>
                    <a
                      href={`mailto:${identity.email}`}
                      className="u-link mt-2 inline-block font-semibold"
                    >
                      Write to me
                    </a>
                  </div>
                </div>
              </InView>
            </div>
          </div>
          <Faq />
        </section>

        {/* ---------- Closing ---------- */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="wrap grid gap-3 pb-6 lg:grid-cols-[1.2fr_1fr]"
        >
          <InView className="rv relative flex min-h-[560px] flex-col overflow-hidden rounded-[20px] bg-ink p-[clamp(24px,3vw,44px)] text-white lg:min-h-[640px]">
            <div
              aria-hidden="true"
              className="grid-floor pointer-events-none absolute inset-x-[-20%] bottom-[-10%] h-[70%]"
            />
            <h2
              id="contact-heading"
              className="relative text-[clamp(3rem,6.1vw,5.5rem)] font-[580] leading-[0.92] tracking-[-0.058em]"
            >
              Your next build starts with{" "}
              <em className="not-italic text-accent">one short email.</em>
            </h2>
            <div className="relative mt-auto flex flex-wrap items-end justify-between gap-6 pt-16">
              <Pill href={`mailto:${identity.email}`} tone="accent">
                Write to me
              </Pill>
              <div className="font-mono text-[12px] leading-relaxed">
                <p className="flex items-center gap-2">
                  <span className="live" aria-hidden="true" />
                  {availability}
                </p>
                <a
                  href={`mailto:${identity.email}`}
                  className="text-white/60 hover:text-white"
                >
                  {identity.email}
                </a>
                <p className="mt-2 flex gap-4 text-white/60">
                  <a
                    href={identity.linkedin}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="hover:text-white"
                  >
                    LinkedIn
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                  <a
                    href={identity.github}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="hover:text-white"
                  >
                    GitHub<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </p>
              </div>
            </div>
          </InView>
          <InView className="rv hero relative flex min-h-[520px] items-end justify-center overflow-hidden rounded-[20px] lg:min-h-[640px]">
            <div className="hero-glow" aria-hidden="true" />
            <PortraitTurn
              src={portrait.src}
              depth={portrait.depth}
              width={portrait.width}
              height={portrait.height}
              alt=""
              face={{ x: 0.51, y: 0.31 }}
              className="relative h-[92%] max-h-[600px]"
            />
          </InView>
        </section>
      </main>

      {/* ---------- Footer ---------- */}
      <footer className="mt-20 rounded-t-[20px] bg-ink pb-[18px] pt-[72px] text-white">
        <div className="wrap">
          <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr]">
            <div>
              <p className="font-mono text-[12px] text-white/50">Say hello</p>
              <a
                href={`mailto:${identity.email}`}
                className="group mt-3 inline-flex max-w-full items-center gap-4 text-[clamp(1.15rem,3vw,2.9rem)] font-[560] leading-none tracking-[-0.05em]"
              >
                <span className="min-w-0 break-words">{identity.email}</span>
                <span className="arrow size-12 bg-accent text-white">
                  <ArrowIcon size={18} />
                </span>
              </a>
              <p className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-2 text-[13px] text-white/70">
                <span className="flex items-center gap-2">
                  <span className="live" aria-hidden="true" />
                  {availability}
                </span>
                <span>Working remotely with clients</span>
              </p>
            </div>
            <div className="grid grid-cols-3 gap-6 text-[14px]">
              <div>
                <p className="font-mono text-[11.5px] text-white/45">Site</p>
                <ul className="mt-3 space-y-1.5">
                  {[
                    ["#works", "Work"],
                    ["#about", "About"],
                    ["#resume", "Résumé"],
                    ["#contact", "Contact"],
                  ].map(([h, l]) => (
                    <li key={h}>
                      <a href={h} className="hover:text-accent">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-mono text-[11.5px] text-white/45">
                  Services
                </p>
                <ul className="mt-3 space-y-1.5">
                  {services.map((s) => (
                    <li key={s.id}>
                      <a href="#services" className="hover:text-accent">
                        {serviceShort[s.id]}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-mono text-[11.5px] text-white/45">Follow</p>
                <ul className="mt-3 space-y-1.5">
                  <li>
                    <a
                      href={identity.linkedin}
                      target="_blank"
                      rel="me noopener noreferrer"
                      className="hover:text-accent"
                    >
                      LinkedIn
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={identity.github}
                      target="_blank"
                      rel="me noopener noreferrer"
                      className="hover:text-accent"
                    >
                      GitHub
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="mt-14 border-t border-white/10" />
          <p
            aria-hidden="true"
            className="select-none overflow-hidden whitespace-nowrap pb-[0.06em] text-center text-[27.5vw] font-semibold leading-[0.95] tracking-[-0.075em] xl:text-[25rem]"
          >
            Surya
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-[12.5px] text-white/60">
            <p>
              © {new Date().getFullYear()} {identity.name}. {identity.role}.
            </p>
            <a href="#top" className="hover:text-white">
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
