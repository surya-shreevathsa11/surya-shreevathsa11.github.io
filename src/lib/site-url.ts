// Resolve the public site URL once for metadata, robots, sitemap and JSON-LD.
// Priority: NEXT_PUBLIC_SITE_URL, then localhost (local builds only).

function normalise(raw: string, source: string): string {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    throw new Error(
      `${source} must be a full URL such as https://yourname.qd.je (got "${raw}").`,
    );
  }
  const local = url.hostname === "localhost" || url.hostname === "127.0.0.1";
  if (url.protocol !== "https:" && !local) {
    throw new Error(`${source} must start with https:// (got "${raw}").`);
  }
  // Origin only: drop any path, query or hash.
  return url.origin;
}

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return normalise(explicit.trim(), "NEXT_PUBLIC_SITE_URL");

  if (process.env.GITHUB_ACTIONS) {
    throw new Error(
      "Set NEXT_PUBLIC_SITE_URL so canonical, Open Graph and sitemap URLs are correct.",
    );
  }
  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl();
