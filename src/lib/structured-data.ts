import {
  contentUpdated,
  education,
  faq,
  identity,
  seo,
  services,
  siteCreated,
  skills,
} from "@/content/site";
import { siteUrl } from "@/lib/site-url";

// One JSON-LD @graph for the page. Deliberately conservative: no address,
// telephone, areaServed, LocalBusiness or ratings, and only facts that
// appear in the visible page.
// Note: the FAQ and the services come from the same arrays that render the page.

type Json = Record<string, unknown>;

function clean<T>(value: T): T {
  if (Array.isArray(value)) {
    return value
      .map(clean)
      .filter((v) => v !== undefined && v !== null && v !== "") as T;
  }
  if (value && typeof value === "object") {
    const out: Json = {};
    for (const [k, v] of Object.entries(value as Json)) {
      const c = clean(v);
      const empty =
        c === undefined ||
        c === null ||
        c === "" ||
        (Array.isArray(c) && c.length === 0);
      if (!empty) out[k] = c;
    }
    return out as T;
  }
  return value;
}

export function buildStructuredData(): Json {
  const personId = `${siteUrl}/#person`;
  const websiteId = `${siteUrl}/#website`;
  const university = education[0]?.org;
  const portraitId = `${siteUrl}/#portrait`;
  const ogImageId = `${siteUrl}/#og-image`;

  const portrait: Json = {
    "@type": "ImageObject",
    "@id": portraitId,
    url: `${siteUrl}${identity.photo}`,
    contentUrl: `${siteUrl}${identity.photo}`,
    width: 750,
    height: 1000,
    caption: identity.photoAlt,
  };

  const shareImage: Json = {
    "@type": "ImageObject",
    "@id": ogImageId,
    url: `${siteUrl}/og.png`,
    contentUrl: `${siteUrl}/og.png`,
    width: 1200,
    height: 630,
    caption: `${identity.name}, ${identity.role}`,
  };

  const person: Json = {
    "@type": "Person",
    "@id": personId,
    name: identity.name,
    alternateName: identity.alternateName,
    jobTitle: identity.role,
    description: seo.summary,
    url: `${siteUrl}/`,
    image: { "@id": portraitId },
    knowsLanguage: ["en", "kn", "hi"],
    email: identity.email,
    sameAs: [identity.linkedin, identity.github],
    knowsAbout: [
      ...new Set([...seo.knowsAbout, ...skills.flatMap((g) => g.items)]),
    ],
    worksFor: { "@type": "Organization", name: "Meen Motors" },
    makesOffer: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@id": `${siteUrl}/#service-${s.id}` },
    })),
    alumniOf: university
      ? { "@type": "CollegeOrUniversity", name: university }
      : undefined,
  };

  const website: Json = {
    "@type": "WebSite",
    "@id": websiteId,
    url: `${siteUrl}/`,
    name: identity.name,
    alternateName: identity.alternateName,
    description: seo.description,
    inLanguage: "en",
    publisher: { "@id": personId },
  };

  const profilePage: Json = {
    "@type": "ProfilePage",
    "@id": `${siteUrl}/#profilepage`,
    url: `${siteUrl}/`,
    name: `${identity.name} | ${identity.role}`,
    description: seo.description,
    isPartOf: { "@id": websiteId },
    mainEntity: { "@id": personId },
    dateCreated: siteCreated,
    dateModified: contentUpdated,
    inLanguage: "en",
    primaryImageOfPage: { "@id": ogImageId },
    thumbnailUrl: `${siteUrl}/og.png`,
  };

  const serviceNodes: Json[] = services.map((s) => ({
    "@type": "Service",
    "@id": `${siteUrl}/#service-${s.id}`,
    name: s.title,
    description: s.description,
    url: `${siteUrl}/#services`,
    provider: { "@id": personId },
  }));

  const faqPage: Json = {
    "@type": "FAQPage",
    "@id": `${siteUrl}/#faq`,
    url: `${siteUrl}/#faq`,
    isPartOf: { "@id": websiteId },
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return clean({
    "@context": "https://schema.org",
    "@graph": [
      website,
      profilePage,
      person,
      portrait,
      shareImage,
      ...serviceNodes,
      faqPage,
    ],
  });
}

// "<" is escaped so data can never close the script tag.
export function structuredDataScript(): string {
  return JSON.stringify(buildStructuredData()).replace(/</g, "\\u003c");
}
