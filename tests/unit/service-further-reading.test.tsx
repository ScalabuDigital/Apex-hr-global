import { describe, expect, it } from "vitest";
import { render } from "@testing-library/react";
import { serviceContent } from "@/content/services-data";
import { extractInlineLinks } from "@/components/content/inline-link-text";
import { ServicePageTemplate } from "@/components/templates/service-page-template";
import { getService } from "@/config/services";
import { routes } from "@/config/routes";

const UK_ARTICLE = /^https:\/\/www\.apexhrllc\.co\.uk\/[a-z0-9-]+\/$/;

describe("service pages — further reading on the UK blog", () => {
  const withReading = serviceContent.filter((c) => c.furtherReading);

  it("links service pages to their closest UK blog article", () => {
    expect(withReading.length).toBeGreaterThanOrEqual(20);
  });

  it("uses exactly one UK article link per sentence, never the blog CMS host", () => {
    for (const content of withReading) {
      const links = extractInlineLinks(content.furtherReading!);
      expect(links, content.slug).toHaveLength(1);
      expect(links[0].href, content.slug).toMatch(UK_ARTICLE);
      expect(content.furtherReading, content.slug).not.toContain("blog.apexhrllc.co.uk");
    }
  });

  it("does not point two services at the same article", () => {
    const hrefs = withReading.map((c) => extractInlineLinks(c.furtherReading!)[0].href);
    expect(new Set(hrefs).size).toBe(hrefs.length);
  });

  it("renders the link inside the page copy, opening in a new tab", () => {
    const content = serviceContent.find((c) => c.slug === "hr-compliance-audit-firm")!;
    const service = getService(content.slug)!;
    const { container } = render(
      <ServicePageTemplate title={service.title} breadcrumbTrail={[routes.services]} service={content} />,
    );
    const anchor = container.querySelector('a[href="https://www.apexhrllc.co.uk/what-is-an-hr-compliance-audit-uk/"]');
    expect(anchor).not.toBeNull();
    expect(anchor!.getAttribute("target")).toBe("_blank");
    expect(anchor!.getAttribute("rel")).toBe("noopener noreferrer");
    expect(container.textContent).not.toMatch(/\]\(/);
  });
});
