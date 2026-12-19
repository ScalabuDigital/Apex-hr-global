import { FindTalentTemplate } from "@/components/templates/find-talent-template";
import { findTalentPageContent } from "@/content/find-talent";
import { buildMetadata } from "@/lib/seo/metadata";
import { getBreadcrumbJsonLd, getFaqPageJsonLd, toJsonLdScript } from "@/lib/seo/structured-data";
import { routes } from "@/config/routes";

export const metadata = buildMetadata({
  title: "Find Talent: International Recruitment Help",
  description: "Hiring in Africa, North America, Europe or the Middle East? Share the role in four short steps and an Apex HR adviser will reply to plan the search.",
  path: routes.findTalent.path,
  index: routes.findTalent.readyToIndex,
});

/** Find Talent page: the four-step hiring form plus supporting content (CLAUDE.md section 13). */
export default function FindTalentPage() {
  const jsonLd = [
    getBreadcrumbJsonLd(routes.home.label, [routes.findTalent]),
    getFaqPageJsonLd({ faqs: findTalentPageContent.faqs }),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLdScript(jsonLd) }} />
      <FindTalentTemplate content={findTalentPageContent} />
    </>
  );
}
