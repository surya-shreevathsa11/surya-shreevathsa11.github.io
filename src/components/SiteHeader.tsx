"use client";

import { useEffect, useRef, useState } from "react";
import { identity, serviceShort, services } from "@/content/site";
import { ArrowIcon } from "./ui";

const links = [
  { href: "#works", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

/**
 * Fixed header that slides in once the hero has scrolled away: logo on the
 * left, a frosted pill nav with a Services dropdown, and an accent CTA.
 * On small screens the pill collapses into a full-screen menu.
 */
export default function SiteHeader() {
  const [show, setShow] = useState(false);
  const [dd, setDd] = useState(false);
  const [menu, setMenu] = useState(false);
  const ddRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.82);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!ddRef.current?.contains(e.target as Node)) setDd(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDd(false);
        setMenu(false);
      }
    };
    document.addEventListener("click", onDoc);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onDoc);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
  }, [menu]);

  return (
    <>
      <header
        className={`site-hd fixed inset-x-0 top-0 z-50 ${show || menu ? "show" : ""}`}
      >
        <div className="wrap flex h-[77px] items-center justify-between gap-4">
          <a
            href="#top"
            className="text-[19px] font-bold tracking-[-0.02em]"
            onClick={() => setMenu(false)}
          >
            {identity.alternateName}
          </a>

          <div className="hidden items-center gap-3 md:flex">
            <nav
              aria-label="Main"
              className="flex items-center rounded-full border border-transparent bg-white/60 p-1 text-[14px] font-medium backdrop-blur-xl"
            >
              <a
                href="#works"
                className="rounded-full px-3.5 py-2 transition-colors hover:bg-white"
              >
                Work
              </a>
              <div ref={ddRef} className="relative">
                <button
                  type="button"
                  aria-expanded={dd}
                  aria-controls="dd-services"
                  onClick={() => setDd((v) => !v)}
                  onMouseEnter={() => setDd(true)}
                  className="flex items-center gap-1 rounded-full px-3.5 py-2 transition-colors hover:bg-white"
                >
                  Services
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 10 10"
                    aria-hidden="true"
                    className={`transition-transform ${dd ? "rotate-180" : ""}`}
                  >
                    <path
                      d="M2 3.5 5 6.5 8 3.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>
                </button>
                <div
                  id="dd-services"
                  hidden={!dd}
                  onMouseLeave={() => setDd(false)}
                  className="absolute left-1/2 top-[calc(100%+10px)] w-[420px] -translate-x-1/2 rounded-[18px] bg-white p-2 shadow-[0_24px_60px_rgba(14,14,14,0.14)]"
                >
                  {services.map((s, i) => (
                    <a
                      key={s.id}
                      href="#services"
                      onClick={() => setDd(false)}
                      className="group flex gap-4 rounded-xl p-3 transition-colors hover:bg-paper"
                    >
                      <span className="pt-0.5 font-mono text-[11px] text-dim">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1">
                        <b className="block text-[14px] font-semibold">
                          {serviceShort[s.id]}
                        </b>
                        <span className="line-clamp-2 text-[12.5px] leading-snug text-muted">
                          {s.description}
                        </span>
                      </span>
                      <span className="self-center text-accent opacity-0 transition-opacity group-hover:opacity-100">
                        <ArrowIcon />
                      </span>
                    </a>
                  ))}
                </div>
              </div>
              {links.slice(1).map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="rounded-full px-3.5 py-2 transition-colors hover:bg-white"
                >
                  {l.label}
                </a>
              ))}
            </nav>
            <a
              href={`mailto:${identity.email}?subject=${encodeURIComponent("Project enquiry")}`}
              className="inline-flex h-[46px] items-center gap-3 rounded-full bg-accent pl-5 pr-[5px] text-[14px] font-semibold text-white transition-[filter] hover:brightness-110"
            >
              Start a project
              <span className="arrow size-9 bg-white text-accent">
                <ArrowIcon />
              </span>
            </a>
          </div>

          <button
            type="button"
            aria-expanded={menu}
            aria-controls="m-menu"
            onClick={() => setMenu((v) => !v)}
            className="flex h-11 items-center gap-2 rounded-full bg-white/70 px-4 text-sm font-semibold backdrop-blur-xl md:hidden"
          >
            {menu ? "Close" : "Menu"}
            <span aria-hidden="true" className="relative block h-2.5 w-4">
              <span
                className={`absolute left-0 h-[1.5px] w-4 bg-current transition-transform ${menu ? "top-1 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 h-[1.5px] w-4 bg-current transition-transform ${menu ? "top-1 -rotate-45" : "top-2"}`}
              />
            </span>
          </button>
        </div>
      </header>

      <div
        id="m-menu"
        hidden={!menu}
        className="fixed inset-0 z-40 flex flex-col justify-between bg-paper px-5 pb-8 pt-28 md:hidden"
      >
        <ul>
          {[
            ...links.slice(0, 1),
            { href: "#services", label: "Services" },
            ...links.slice(1),
          ].map((l, i) => (
            <li key={l.href} className="border-b border-line">
              <a
                href={l.href}
                onClick={() => setMenu(false)}
                className="flex items-baseline gap-4 py-4 text-5xl font-semibold tracking-[-0.05em]"
              >
                <span className="font-mono text-xs tracking-normal text-dim">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="space-y-3 font-mono text-sm">
          <a href={`mailto:${identity.email}`} className="block break-all">
            {identity.email}
          </a>
          <div className="flex gap-5 uppercase">
            <a
              href={identity.linkedin}
              target="_blank"
              rel="me noopener noreferrer"
            >
              LinkedIn<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href={identity.github}
              target="_blank"
              rel="me noopener noreferrer"
            >
              GitHub<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
