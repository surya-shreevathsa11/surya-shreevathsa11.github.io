import { skills } from "@/content/site";
import InView from "./InView";

/** The résumé's skills, grouped as the résumé groups them. */
export default function Skills() {
  return (
    <div id="skills" className="mt-24 md:mt-28">
      <InView className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 border-t border-ink/80 pt-6">
        <h3 className="rv text-[clamp(1.6rem,2.6vw,2.3rem)] font-[620] tracking-[-0.05em] text-ink-2">
          Skills
        </h3>
      </InView>
      <InView className="grid gap-x-10 gap-y-9 md:grid-cols-2 lg:grid-cols-3">
        {skills.map((g, i) => (
          <div
            key={g.group}
            className="rv"
            style={{ transitionDelay: `${i * 0.06}s` }}
          >
            <p className="font-martian text-[11px] uppercase tracking-[0.1em] text-dim">
              {g.group}
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {g.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-line bg-white px-3.5 py-1.5 text-[14px] font-medium"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </InView>
    </div>
  );
}
