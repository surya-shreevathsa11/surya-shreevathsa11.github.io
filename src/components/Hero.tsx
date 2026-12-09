import { availability, heroPanel, identity, portrait } from "@/content/site";
import { ArrowIcon, Pill } from "./ui";

const NAME = "SURYA";

export default function Hero() {
  return (
    <div id="top" className="p-3 font-mona">
      <section
        aria-labelledby="hero-heading"
        className="hero relative isolate overflow-hidden rounded-[22px] text-[#fffaf5] lg:h-[calc(100svh-24px)] lg:min-h-[720px] lg:max-h-[1000px]"
      >
        <div className="hero-glow" aria-hidden="true" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(28%_34%_at_22%_28%,rgba(255,170,90,0.35),transparent_70%),radial-gradient(30%_40%_at_30%_82%,rgba(255,150,70,0.3),transparent_70%)]"
        />

        <div className="relative flex min-h-[680px] flex-col sm:min-h-[820px] lg:h-full lg:min-h-0">
          {/* logo */}
          <a
            href="#top"
            className="h-logo absolute left-5 top-5 z-10 flex items-center gap-2.5 text-[19px] font-bold tracking-[-0.02em] sm:left-[35px] sm:top-[37px]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/surya-avatar.jpg"
              alt=""
              width={34}
              height={34}
              className="size-[34px] rounded-full"
            />
            {identity.alternateName}
          </a>

          {/* giant name */}
          <div className="pointer-events-none relative z-0 mt-[92px] px-5 sm:mt-[110px] sm:px-[35px]">
            <span className="h-tag block font-martian text-[10px] tracking-[0.04em] text-[#fffaf5]/80">
              &lt;h1&gt;
            </span>
            <h1 id="hero-heading" className="hero-name -ml-[0.02em] mt-1">
              {NAME.split("").map((c, i) => (
                <span
                  key={i}
                  aria-hidden="true"
                  style={{ transitionDelay: `${i * 0.05}s` }}
                >
                  {c}
                </span>
              ))}
              <span className="sr-only">
                {identity.name}, {identity.role}
              </span>
            </h1>
            <span className="h-tag mt-2 block pl-[min(60vw,880px)] font-martian text-[10px] tracking-[0.04em] text-[#fffaf5]/80 lg:pl-[min(50vw,720px)]">
              &lt;/h1&gt;
            </span>
          </div>

          {/* portrait */}
          <div className="hero-portrait pointer-events-none absolute inset-0 z-[1]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={portrait.src}
              alt={portrait.alt}
              width={portrait.width}
              height={portrait.height}
              fetchPriority="high"
              className="hero-figure"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(to_top,rgba(13,8,5,0.62)_0%,rgba(13,8,5,0.25)_26%,transparent_48%),radial-gradient(60%_45%_at_0%_100%,rgba(13,8,5,0.45),transparent_70%)]"
          />

          {/* lede */}
          <div className="fade-up relative z-[2] mt-auto flex max-w-[420px] flex-col gap-5 p-5 sm:p-[35px]">
            <p className="flex items-center gap-3 font-martian text-[11px] font-medium uppercase leading-none tracking-[0.08em]">
              <i aria-hidden="true" className="h-px w-[18px] bg-current" />
              Embedded systems engineer
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <Pill href="#works" tone="cream">
                View my work
              </Pill>
              <a href="#contact" className="u-link text-[14.5px] font-[550]">
                Get in touch
              </a>
            </div>
            <p className="max-w-[300px] text-[12.5px] leading-snug text-[#fffaf5]/85">
              {heroPanel.proof}
            </p>
          </div>
        </div>

        {/* right panel (desktop: inside the hero; mobile: card below) */}
        <aside
          aria-label="Introduction"
          className="hero-panel relative z-[3] m-3 mt-0 rounded-[16px] bg-panel text-brown lg:absolute lg:bottom-3 lg:right-3 lg:top-3 lg:m-0 lg:w-[370px]"
        >
          <nav
            aria-label="Hero"
            className="h-nav absolute right-4 top-4 hidden items-center gap-0.5 text-[14px] font-[550] lg:flex"
          >
            {[
              ["#works", "Work"],
              ["#about", "About"],
              ["#services", "Services"],
              ["#contact", "Contact"],
            ].map(([h, l]) => (
              <a
                key={h}
                href={h}
                className="rounded-full px-2.5 py-2 transition-colors hover:bg-cvcard"
              >
                {l}
              </a>
            ))}
          </nav>
          <div className="flex h-full flex-col px-[22px] pb-4 pt-7 lg:px-[28.8px] lg:pt-[117px]">
            <p className="p-intro text-[clamp(1.6rem,2.05vw,1.85rem)] font-[560] leading-[1.08] tracking-[-0.032em]">
              Hi, I&apos;m <em className="not-italic text-amber">Surya</em>. I
              build <em className="not-italic text-amber">embedded systems</em>,
              from the board to the firmware.
            </p>
            <ul className="p-traits mt-6 space-y-1.5">
              {heroPanel.traits.map((t) => (
                <li
                  key={t}
                  className="flex items-center gap-2.5 font-martian text-[11px] uppercase leading-[1.3] tracking-[0.04em] text-brown-2"
                >
                  <span aria-hidden="true" className="h-px w-3 bg-current" />
                  {t.includes(": ") ? (
                    <span>
                      <b className="font-bold text-amber">{t.split(": ")[0]}</b>
                      {": "}
                      {t.split(": ")[1]}
                    </span>
                  ) : (
                    t
                  )}
                </li>
              ))}
            </ul>

            <div className="p-cv mt-8 lg:mt-auto">
              <p className="mb-2 font-martian text-[10.5px] uppercase tracking-[0.06em] text-brown-2">
                Résumé
              </p>
              <a
                href={identity.resumeHref}
                download
                className="group block rounded-[14px] bg-cvcard px-4 pb-3.5 pt-4 transition-colors duration-300 hover:bg-[#f2e3d6]"
              >
                <b className="block text-[17px] font-semibold tracking-[-0.02em]">
                  {identity.name}
                </b>
                <span className="block text-[13px] text-brown-2">
                  {identity.role}
                </span>
                <span className="mt-4 flex h-[46px] items-center justify-between rounded-full bg-brown pl-5 pr-1.5 text-[14px] font-semibold text-panel">
                  Download CV
                  <span className="arrow size-[34px] bg-accent text-white">
                    <ArrowIcon />
                  </span>
                </span>
              </a>
              <a
                href={identity.resumeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block font-martian text-[10.5px] uppercase tracking-[0.06em] text-brown-2 hover:text-brown"
              >
                View PDF<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>

            <div className="p-foot mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-brown/10 px-1 pt-3.5">
              <p className="flex items-center gap-2 font-martian text-[10.5px] uppercase tracking-[0.05em] text-amber">
                <span className="live" aria-hidden="true" />
                {availability}
              </p>
              <p className="text-[12.5px] text-brown-2">
                {heroPanel.availabilityNote}
              </p>
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}
