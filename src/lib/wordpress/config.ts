/**
 * WordPress connection configuration. Reads from environment variables and
 * never throws at import time — pages must be able to render (with an empty
 * state) before the CMS has any published content. Code that queries
 * WordPress should check `isWordPressConfigured` first and degrade
 * gracefully when it is false, rather than throwing.
 *
 * WordPress is the source of truth for Insights/blog editorial content only
 * (see docs/URL-DECISION-REGISTER.md and docs/CONTENT-MODEL.md section 13).
 * It does not replace Sanity for any other content type, and does not
 * replace Supabase for operational data.
 */
export const wordpressConfig = {
  /** REST API base, e.g. https://blog.apexhrllc.co.uk/wp-json/wp/v2 */
  apiUrl: (process.env.WORDPRESS_API_URL ?? "").replace(/\/+$/, ""),
  /** WordPress origin (CMS/API host only — never used as a public canonical). */
  siteUrl: (process.env.WORDPRESS_SITE_URL ?? "").replace(/\/+$/, ""),
};

export const isWordPressConfigured = Boolean(wordpressConfig.apiUrl);

/**
 * Blog articles live on the UK site (www.apexhrllc.co.uk). This site lists
 * them on its Insights pages but does not host them, so it never publishes a
 * second copy: every article link points to the UK article URL and an
 * article slug requested here redirects there (user decision, 8 December
 * 2026). Vacancies keep using `apiUrl` above.
 */
export const ARTICLE_SITE_URL = "https://www.apexhrllc.co.uk";

/** WordPress REST API the UK site's articles come from (API host only, never a visitor-facing link). */
export const articlesApiUrl = (
  process.env.WORDPRESS_ARTICLES_API_URL ?? "https://blog.apexhrllc.co.uk/wp-json/wp/v2"
).replace(/\/+$/, "");

/** The public URL of an article on the UK site. */
export function articleUrl(slug: string): string {
  return `${ARTICLE_SITE_URL}/${slug}/`;
}

/**
 * Maps a root-level article path written in this site's content ("/{slug}/")
 * to the article on the UK site. Other paths and absolute URLs are returned
 * unchanged.
 */
export function articleHref(path: string): string {
  const match = /^\/([a-z0-9-]+)\/$/.exec(path);
  return match ? articleUrl(match[1]) : path;
}

