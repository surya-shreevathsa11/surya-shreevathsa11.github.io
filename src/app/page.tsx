import type { Metadata } from "next";
import Band from "@/components/Band";
import CustomCursor from "@/components/CustomCursor";
import Closing from "@/components/Closing";
import Faq from "@/components/Faq";
import Hero from "@/components/Hero";
import ImageTrail from "@/components/ImageTrail";
import InView from "@/components/InView";
import Kite from "@/components/Kite";
import Loader from "@/components/Loader";
import Process from "@/components/Process";
import SectionHead from "@/components/SectionHead";
import ServicesList from "@/components/ServicesList";
import SiteHeader from "@/components/SiteHeader";
import Works from "@/components/Works";
import StarPattern from "@/components/StarPattern";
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
  pillars,
  platforms,
  portrait,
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
                  className={`rv inline-flex h-[46px] items-center gap-2.5 rounded-full border pl-3.5 pr-[18px] text-[14.5px] font-[560] ${
                    p.embedded
                      ? "border-ink/30 bg-white"
                      : "border-line bg-transparent text-ink/70"
                  }`}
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

        <Works />

        <Band />

        {/* ---------- Services ---------- */}
        <section
          id="services"
          aria-labelledby="services-heading"
          className="wrap pb-28"
        >
          <SectionHead
            id="services-heading"
            title="What I do"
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

        <Process />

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
                    aboutStatement.lead,
                    ...aboutStatement.lines.map((l) => (
                      <span key={l} className="text-dim">
                        {l}
                      </span>
                    )),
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
                  Embedded systems engineer: boards, firmware and the vehicles
                  they run in.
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

        <Closing />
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
