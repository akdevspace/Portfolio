/**
 * SITE & PRODUCTION DOMAIN CONFIGURATION
 *
 * Reads NEXT_PUBLIC_SITE_URL safely and normalizes it for metadataBase,
 * canonical links, Open Graph tags, sitemap.xml, and robots.txt.
 *
 * IMPORTANT: Configure NEXT_PUBLIC_SITE_URL in your deployment environment
 * (e.g., https://yourdomain.com) before launching to production.
 */

const DEFAULT_DEV_URL = "http://localhost:3000";

function normalizeSiteUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") {
    return DEFAULT_DEV_URL;
  }

  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return DEFAULT_DEV_URL;
  }

  const withProtocol = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const parsed = new URL(withProtocol);
    return parsed.origin;
  } catch {
    return DEFAULT_DEV_URL;
  }
}

export const SITE_URL = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
export const SITE_URL_OBJECT = new URL(SITE_URL);

export const IS_PRODUCTION_DOMAIN_CONFIGURED = Boolean(
  process.env.NEXT_PUBLIC_SITE_URL &&
    normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL) !== DEFAULT_DEV_URL
);

export const SITE_IDENTITY = {
  name: "Evolution Archive",
  monogram: "EA.",
  positioning: "A Living Record of Becoming.",
  defaultTitle: "Evolution Archive — A Living Record of Becoming",
  titleTemplate: "%s — Evolution Archive",
  defaultDescription:
    "An archive of experiments, projects, perspectives and creative evolution.",
};
