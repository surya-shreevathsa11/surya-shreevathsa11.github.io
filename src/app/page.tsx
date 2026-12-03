import type { Metadata } from "next";
import Image from "next/image";
import Nav from "@/components/Nav";
import ProjectCard from "@/components/ProjectCard";
import Section from "@/components/Section";
import { GitHubLink, LinkedInLink } from "@/components/SocialLinks";
import {
  about,
  availability,
  certificateFolder,
  certifications,
  education,
  experience,
  faq,
  hero,
  identity,
  moreWork,
  projects,
  services,
  servicesIntro,
  skills,
  volunteering,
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

const buttonBase =
  "inline-flex items-center justify-center rounded-sm px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] transition-colors";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredDataScript() }}
      />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main">
        {/* Hero */}
        <section
          id="top"
          aria-labelledby="hero-heading"
          className="mx-auto grid max-w-[1100px] items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 md:grid-cols-[minmax(0,320px)_1fr] md:gap-14"
        >
          <div className="relative mx-auto w-full max-w-[320px] md:mx-0">
            <div className="relative aspect-[3/4] overflow-hidden border border-line bg-white p-2">
              <Image
                src={identity.photo}
                alt={identity.photoAlt}
                width={750}
                height={1000}
                priority
                sizes="(min-width: 768px) 320px, 80vw"
                className="h-full w-full object-cover"
              />
            </div>
            {/* fiducial corner marks */}
            {[
              "-left-2 -top-2 border-l-2 border-t-2",
              "-right-2 -top-2 border-r-2 border-t-2",
              "-bottom-2 -left-2 border-b-2 border-l-2",
              "-bottom-2 -right-2 border-b-2 border-r-2",
            ].map((c) => (
              <span
                key={c}
                aria-hidden="true"
                className={`absolute size-5 border-copper ${c}`}
              />
            ))}
          </div>
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-sm border border-copper/50 bg-white px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-copper">
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-copper"
              />
              {availability}
            </p>
            <h1
              id="hero-heading"
              className="font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl"
            >
              {identity.name}
              <span className="mt-2 block font-mono text-xs font-normal uppercase tracking-[0.18em] text-muted">
                <span aria-hidden="true" className="text-copper">
                  U1 /{" "}
                </span>
                {identity.role}
              </span>
            </h1>
            <p className="mt-5 font-display text-2xl leading-snug text-blueprint sm:text-[1.7rem]">
              {hero.headline}
            </p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">
              {hero.sub}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${identity.email}`}
                className={`${buttonBase} bg-blueprint text-white hover:bg-blueprint-dark`}
              >
                Email me
              </a>
              <a
                href={identity.resumeHref}
                download
                className={`${buttonBase} border border-ink text-ink hover:border-blueprint hover:text-blueprint`}
              >
                Download resume
              </a>
            </div>
            <div className="mt-3 flex flex-wrap gap-3">
              <LinkedInLink />
              <GitHubLink />
            </div>
          </div>
        </section>

        <Section id="about" designator="J1" title="About">
          <p className="max-w-3xl text-lg leading-relaxed">{about}</p>
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.12em] text-muted">
            Languages: {identity.languages}
          </p>
        </Section>

        <Section id="services" designator="J2" title="What I can do">
          <p className="mb-8 max-w-3xl text-lg leading-relaxed">
            {servicesIntro}
          </p>
          <ul className="grid gap-4 md:grid-cols-2">
            {services.map((s) => (
              <li
                key={s.id}
                className="flex flex-col rounded-md border border-line bg-white p-5 transition-colors hover:border-blueprint sm:p-6"
              >
                <h3 className="font-display text-lg font-semibold leading-snug">
                  {s.title}
                </h3>
                <p className="mt-2 leading-relaxed">{s.description}</p>
                <p className="mt-auto pt-4 font-mono text-xs text-muted">
                  {s.tags}
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${identity.email}?subject=${encodeURIComponent("Project enquiry")}`}
              className={`${buttonBase} bg-blueprint text-white hover:bg-blueprint-dark`}
            >
              Start a conversation
            </a>
            <LinkedInLink showHandle={false} />
            <GitHubLink showHandle={false} />
          </div>
        </Section>

        <Section id="skills" designator="J3" title="Skills">
          <dl className="grid gap-4 sm:grid-cols-2">
            {skills.map((s) => (
              <div
                key={s.group}
                className="rounded-md border border-line bg-white p-5"
              >
                <dt className="font-mono text-xs uppercase tracking-[0.14em] text-blueprint">
                  {s.group}
                </dt>
                <dd className="mt-2 leading-relaxed">{s.items}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="experience" designator="J4" title="Experience">
          <ol className="space-y-8">
            {experience.map((e) => (
              <li
                key={`${e.org}-${e.dates}`}
                className="relative border-l border-copper/60 pl-6"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[5px] top-2 size-2.5 rounded-full bg-copper"
                />
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-display text-xl font-semibold">
                    {e.title}, <span className="text-blueprint">{e.org}</span>
                  </h3>
                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
                    {e.dates}
                  </p>
                </div>
                {e.sub && (
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-muted">
                    {e.sub}
                  </p>
                )}
                <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed marker:text-copper">
                  {e.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="projects" designator="U2" title="Projects">
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((p) => (
              <ProjectCard key={p.title} project={p} />
            ))}
          </div>
          <p className="mt-8 font-mono text-xs uppercase tracking-[0.12em]">
            <a
              href={moreWork.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blueprint underline-offset-4 hover:underline"
            >
              {moreWork.text}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        </Section>

        <Section
          id="education"
          designator="J5"
          title="Education and certifications"
        >
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-blueprint">
                Education
              </h3>
              <ul className="space-y-5">
                {education.map((e) => (
                  <li key={e.title}>
                    <p className="font-display text-lg font-semibold">
                      {e.title}
                    </p>
                    <p>{e.org}</p>
                    <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
                      {e.dates}
                    </p>
                    {e.note && (
                      <p className="mt-1 text-sm text-muted">{e.note}</p>
                    )}
                  </li>
                ))}
              </ul>
              <h3 className="mb-4 mt-10 font-mono text-xs uppercase tracking-[0.14em] text-blueprint">
                Volunteering
              </h3>
              <p className="font-display text-lg font-semibold">
                {volunteering.title}
              </p>
              <p>{volunteering.org}</p>
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
                {volunteering.dates}
              </p>
              <p className="mt-1 text-sm text-muted">{volunteering.note}</p>
            </div>
            <div>
              <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-blueprint">
                Certifications
              </h3>
              <ul className="space-y-4">
                {certifications.map((c) => (
                  <li key={c.name}>
                    <p className="font-medium">{c.name}</p>
                    <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
                      {c.by} | {c.year}
                    </p>
                  </li>
                ))}
              </ul>
              <a
                href={certificateFolder}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-block font-mono text-xs uppercase tracking-[0.12em] text-blueprint underline-offset-4 hover:underline"
              >
                Certificate folder
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </Section>

        <Section id="faq" designator="J6" title="Hiring and freelance FAQ">
          <div className="max-w-3xl space-y-6">
            {faq.map((f) => (
              <div key={f.q}>
                <h3 className="font-display text-lg font-semibold">{f.q}</h3>
                <p className="mt-1 leading-relaxed text-muted">{f.a}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="contact" designator="J7" title="Contact">
          <div>
            <p className="max-w-xl text-lg leading-relaxed">
              Hiring, or have a freelance project in mind? Email is the best way
              to reach me. You can also find me on LinkedIn and GitHub.
            </p>
            <ul className="mt-6 grid gap-4 md:grid-cols-3">
              <li className="rounded-md border border-line bg-white p-5">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-blueprint">
                  Email
                </p>
                <a
                  href={`mailto:${identity.email}`}
                  className="mt-2 block break-all underline-offset-4 hover:text-blueprint hover:underline"
                >
                  {identity.email}
                </a>
              </li>
              <li className="rounded-md border border-line bg-white p-5">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-blueprint">
                  LinkedIn
                </p>
                <a
                  href={identity.linkedin}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="mt-2 block break-all underline-offset-4 hover:text-blueprint hover:underline"
                >
                  {identity.linkedin.replace("https://www.", "")}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li className="rounded-md border border-line bg-white p-5">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-blueprint">
                  GitHub
                </p>
                <a
                  href={identity.github}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="mt-2 block break-all underline-offset-4 hover:text-blueprint hover:underline"
                >
                  {identity.github.replace("https://", "")}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${identity.email}`}
                className={`${buttonBase} bg-blueprint text-white hover:bg-blueprint-dark`}
              >
                Email me
              </a>
              <a
                href={identity.resumeHref}
                download
                className={`${buttonBase} border border-ink text-ink hover:border-blueprint hover:text-blueprint`}
              >
                Download resume
              </a>
            </div>
          </div>
        </Section>
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[1100px] flex-wrap items-center justify-between gap-4 px-5 py-6 sm:px-8">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
            {identity.name} | {availability}
          </p>
          <div className="flex flex-wrap gap-3">
            <LinkedInLink showHandle={false} />
            <GitHubLink showHandle={false} />
          </div>
        </div>
      </footer>
    </>
  );
}
