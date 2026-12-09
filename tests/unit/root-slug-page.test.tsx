import { beforeEach, describe, expect, it, vi } from "vitest";
import type { Article } from "@/lib/wordpress";

// vi.mock's factory is hoisted above regular `const` declarations, so the
// mock function itself must come from vi.hoisted() to exist in time.
const { getPostBySlug } = vi.hoisted(() => ({ getPostBySlug: vi.fn() }));

vi.mock("@/lib/wordpress", () => ({
  getPostBySlug,
  articleUrl: (slug: string) => `https://www.apexhrllc.co.uk/${slug}/`,
}));

const { default: ArticleRedirectPage, generateMetadata } = await import("@/app/[slug]/page");

function buildArticle(overrides: Partial<Article> = {}): Article {
  return {
    id: 1,
    slug: "how-to-build-a-great-hr-team",
    status: "publish",
    publishedAt: "2026-09-10T09:00:00.000Z",
    modifiedAt: "2026-09-11T10:00:00.000Z",
    title: "How to Build a Great HR Team",
    excerpt: "A short summary.",
    contentHtml: "<p>Body copy.</p>",
    featuredImage: null,
    categories: [],
    tags: [],
    author: null,
    seo: {},
    ...overrides,
  } as Article;
}

/** Next.js redirect()/notFound() throw an error whose `digest` describes the outcome. */
async function outcome(slug: string): Promise<string> {
  try {
    await ArticleRedirectPage({ params: Promise.resolve({ slug }) });
    return "rendered";
  } catch (error) {
    return String((error as { digest?: string }).digest ?? error);
  }
}

beforeEach(() => {
  getPostBySlug.mockReset();
});

describe("app/[slug]/page — articles are hosted on the UK site", () => {
  it("redirects a published article slug permanently to the UK article", async () => {
    getPostBySlug.mockResolvedValueOnce(buildArticle());
    const digest = await outcome("how-to-build-a-great-hr-team");
    expect(digest).toContain("NEXT_REDIRECT");
    expect(digest).toContain("https://www.apexhrllc.co.uk/how-to-build-a-great-hr-team/");
    expect(digest).toContain("308");
    expect(getPostBySlug).toHaveBeenCalledWith("how-to-build-a-great-hr-team");
  });

  it("returns a 404 for an unknown slug", async () => {
    getPostBySlug.mockResolvedValueOnce(null);
    expect(await outcome("no-such-article")).toContain("404");
  });

  it("returns a 404 for reserved slugs without calling WordPress", async () => {
    for (const slug of ["about", "services", "contact", "api"]) {
      expect(await outcome(slug), slug).toContain("404");
    }
    expect(getPostBySlug).not.toHaveBeenCalled();
  });

  it("never claims an indexable page for an article slug", async () => {
    const metadata = await generateMetadata({ params: Promise.resolve({ slug: "how-to-build-a-great-hr-team" }) });
    expect(metadata.robots).toMatchObject({ index: false });
    expect(getPostBySlug).not.toHaveBeenCalled();
  });
});
