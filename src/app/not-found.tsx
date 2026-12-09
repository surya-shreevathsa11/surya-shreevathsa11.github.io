import type { Metadata } from "next";
import Link from "next/link";
import { identity } from "@/content/site";

// No canonical and no structured data here (check-seo enforces both). Next
// adds the noindex robots tag to not-found pages itself.
export const metadata: Metadata = {
  title: `Page not found | ${identity.name}`,
};

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-paper px-6 text-center">
      <div>
        <p className="font-martian text-[12px] uppercase tracking-[0.12em] text-dim">
          404
        </p>
        <h1 className="mt-4 text-[clamp(2.4rem,6vw,4.5rem)] font-[650] leading-[0.98] tracking-[-0.055em]">
          That page isn&apos;t here.
        </h1>
        <p className="mx-auto mt-5 max-w-[34ch] text-[16px] text-muted">
          The link may be old or mistyped. The portfolio is one page.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex h-[48px] items-center rounded-full bg-ink px-7 text-[15px] font-semibold text-white transition-opacity hover:opacity-85"
        >
          Back to {identity.alternateName}
        </Link>
      </div>
    </main>
  );
}
