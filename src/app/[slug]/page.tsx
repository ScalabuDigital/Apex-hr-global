import { notFound, permanentRedirect } from "next/navigation";
import type { Metadata } from "next";
import { isReservedSlug } from "@/config/reserved-slugs";
import { articleUrl, getPostBySlug } from "@/lib/wordpress";
import { buildMetadata } from "@/lib/seo/metadata";

interface PageProps {
  params: Promise<{ slug: string }>;
}

/**
 * Root-level article slugs. Blog articles are hosted on the UK site
 * (www.apexhrllc.co.uk), so this site never renders a copy: a published
 * article slug redirects permanently to the UK article, and anything else
 * is a 404. See ARTICLE_SITE_URL in src/lib/wordpress/config.ts.
 */
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  return buildMetadata({ title: "Not found", path: `/${slug}/`, index: false });
}

export default async function ArticleRedirectPage({ params }: PageProps) {
  const { slug } = await params;
  if (isReservedSlug(slug)) notFound();

  const article = await getPostBySlug(slug);
  if (!article) notFound();

  permanentRedirect(articleUrl(article.slug));
}
