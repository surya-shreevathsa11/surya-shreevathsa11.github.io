import {
  availability,
  education,
  experience,
  faq,
  identity,
  projects,
  seo,
  services,
  skills,
} from "@/content/site";
import { siteUrl } from "@/lib/site-url";

export const dynamic = "force-static";

// llms.txt (llmstxt.org shape): a short, quotable summary for AI assistants.
// Built from the same content file as the page, so the two cannot drift.
// Note: no major AI search engine has confirmed it reads this file; it is a
// low-cost extra, not a ranking lever.
export function GET() {
  const publicProjects = projects.filter((p) => p.org !== "Meen Motors");
  const lines = [
    `# ${identity.name}`,
    "",
    `> ${seo.summary}`,
    "",
    `${identity.name} (also known as ${identity.alternateName}) is an ${identity.role.toLowerCase()}. ${availability}. Work covers firmware, circuit boards, full-stack web apps and developer tools.`,
    "",
    "## Background",
    ...experience.map((e) => `- ${e.title}, ${e.org} (${e.dates})`),
    ...education.map((e) => `- ${e.title}, ${e.org} (${e.dates})`),
    "",
    "## Skills",
    ...skills.map((g) => `- ${g.group}: ${g.items.join(", ")}`),
    "",
    "## What I can do",
    ...services.map((s) => `- ${s.title}: ${s.description}`),
    "",
    "## Selected projects",
    ...publicProjects.map((p) => {
      const status = p.status === "Prototype" ? " [prototype]" : "";
      const link = p.link ? ` (${p.link.href})` : "";
      const note = p.note ? ` ${p.note}` : "";
      return `- ${p.title}${status}${link}: ${p.what}${note}`;
    }),
    "",
    "## Boundaries",
    "- Work at Meen Motors is described by purpose only (why it exists and what it solves). How it was built is confidential.",
    "",
    "## FAQ",
    ...faq.map((f) => `- ${f.q} ${f.a}`),
    "",
    "## Links",
    `- [Portfolio](${siteUrl}/): the whole site on one page`,
    `- [Resume (PDF)](${siteUrl}${identity.resumeHref})`,
    `- [LinkedIn](${identity.linkedin})`,
    `- [GitHub](${identity.github})`,
    "",
    "## Contact",
    `- Website: ${siteUrl}/`,
    `- Email: ${identity.email}`,
    `- LinkedIn: ${identity.linkedin}`,
    `- GitHub: ${identity.github}`,
    `- Resume (PDF): ${siteUrl}${identity.resumeHref}`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
