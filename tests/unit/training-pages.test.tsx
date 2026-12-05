import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import {
  TRAINING_READY_TO_INDEX,
  programmeSection,
  programmesForSubject,
  programmesInSection,
  trainingHubs,
  trainingProgrammePath,
  trainingProgrammes,
} from "@/config/training";
import { getService } from "@/config/services";
import { citiesForCountry } from "@/content/cities";
import {
  examIndependenceNotice,
  getTrainingProgrammeContent,
  trainingHubContent,
  trainingProgrammeContent,
} from "@/content/training-data";
import { contentManifest } from "@/content/manifest";
import { getLocalSitemapGroups } from "@/lib/seo/sitemap-data";
import { TrainingHubTemplate, TrainingProgrammeTemplate } from "@/components/templates/training-templates";
import { TrainingBand } from "@/components/sections/training-band";
import { trainingHubMetadata, trainingProgrammeMetadata } from "@/lib/training-route";
import { primaryNavigation } from "@/config/navigation";

const CLAIM = /accredit|approved (centre|center|provider|learning partner|training partner)|authori[sz]ed training|official|certified provider|guarantee|pass rate/i;
const NEGATION = /\bnot\b|\bno\b|n't/i;

function sentences(text: string): string[] {
  return text.split(/(?<=[.!?])\s+/).filter(Boolean);
}

describe("Nigeria training pages", () => {
  it("has copy for every approved page and nothing else", () => {
    expect(programmesInSection("corporate").map((p) => p.slug)).toEqual([
      "leadership-and-management",
      "hr-management",
      "project-management",
      "excel-and-power-bi",
      "compliance-training",
      "digital-transformation-training",
      "soft-skills-training",
      "custom-training-programmes",
    ]);
    expect(programmesInSection("professional").map((p) => p.slug)).toEqual([
      "shrm-exam-preparation",
      "acca-exam-preparation",
      "cima-exam-preparation",
      "pmp-exam-preparation",
      "prince2-exam-preparation",
      "capm-exam-preparation",
      "ecba-exam-preparation",
      "ccba-exam-preparation",
      "cbap-exam-preparation",
    ]);
    expect(programmesInSection("project-management").map((p) => p.slug)).toEqual([
      "practical-project-management-bootcamp",
      "agile-project-management",
      "project-management-for-oil-and-gas",
      "project-management-for-finance-and-insurance",
      "project-management-for-tech-and-start-ups",
    ]);
    expect(programmesInSection("business-analysis").map((p) => p.slug)).toEqual(["practical-business-analysis"]);
    expect(trainingProgrammeContent.map((c) => c.slug).sort()).toEqual(trainingProgrammes.map((p) => p.slug).sort());
    for (const programme of trainingProgrammes) {
      expect(getTrainingProgrammeContent(programme.slug)?.audience).toBe(programme.audience);
    }
    expect(trainingHubContent.map((hub) => hub.id)).toEqual(["all", "corporate", "professional", "project-management", "business-analysis"]);
  });

  it("gives exam pages, and only exam pages, an awarding body", () => {
    for (const programme of trainingProgrammes) {
      const content = getTrainingProgrammeContent(programme.slug)!;
      expect(Boolean(content.exam), programme.slug).toBe(programmeSection(programme) === "professional");
    }
  });

  it("lists each subject's exam preparation and courses on its subject hub", () => {
    expect(programmesForSubject("project-management").map((p) => p.slug)).toEqual(
      expect.arrayContaining(["pmp-exam-preparation", "prince2-exam-preparation", "capm-exam-preparation", "agile-project-management"]),
    );
    expect(programmesForSubject("business-analysis").map((p) => p.slug)).toEqual(
      expect.arrayContaining(["ecba-exam-preparation", "ccba-exam-preparation", "cbap-exam-preparation", "practical-business-analysis"]),
    );
  });

  it("never claims accreditation, approval, official status, guarantees or pass rates", () => {
    const offending: string[] = [];
    const all = [...trainingProgrammeContent, ...trainingHubContent];
    for (const page of all) {
      const { faqs, ...rest } = page;
      for (const faq of faqs) {
        if (CLAIM.test(faq.question) && !/^No\b/.test(faq.answer)) offending.push(faq.question);
        for (const sentence of sentences(faq.answer)) {
          if (CLAIM.test(sentence) && !NEGATION.test(sentence)) offending.push(sentence);
        }
      }
      const text = JSON.stringify(rest).replace(/\\"/g, '"');
      for (const value of text.match(/"([^"]{20,})"/g) ?? []) {
        for (const sentence of sentences(value)) {
          if (CLAIM.test(sentence) && !NEGATION.test(sentence)) offending.push(sentence);
        }
      }
    }
    expect(offending).toEqual([]);
  });

  it("shows no fees, prices or currency amounts until Apex HR confirms them", () => {
    const text = JSON.stringify([trainingProgrammeContent, trainingHubContent]);
    expect(text).not.toMatch(/₦|NGN|£|€|\$\s?\d|\bnaira\b|\d+\s?(k|m)\b/i);
  });

  it("only links to services that exist", () => {
    for (const content of trainingProgrammeContent) {
      for (const slug of content.relatedServiceSlugs) {
        expect(getService(slug), slug).toBeDefined();
      }
    }
  });

  it("does not collide with Nigerian city pages", () => {
    const citySlugs = citiesForCountry("nigeria").map((city) => city.slug);
    expect(citySlugs).not.toContain("training");
  });

  it("renders each programme page with its H1, an enquiry form and, for exams, the independence notice", () => {
    for (const programme of trainingProgrammes) {
      const content = getTrainingProgrammeContent(programme.slug)!;
      const html = renderToString(<TrainingProgrammeTemplate programme={programme} content={content} trail={[]} />);
      expect(html.match(/<h1/g)).toHaveLength(1);
      expect(html).toContain(content.h1.replace(/&/g, "&amp;"));
      expect(html).toContain('id="enquire"');
      expect(html).toContain("<form");
      if (content.exam) {
        expect(html).toContain(examIndependenceNotice(content.exam.awardingBody).replace(/'/g, "&#x27;").slice(0, 60));
      }
    }
  });

  it("renders each hub with links to its programmes", () => {
    for (const hub of trainingHubContent) {
      const html = renderToString(<TrainingHubTemplate hub={hub} trail={[]} />);
      expect(html.match(/<h1/g)).toHaveLength(1);
      const programmes =
        hub.id === "all"
          ? trainingProgrammes
          : hub.id === "project-management" || hub.id === "business-analysis"
            ? programmesForSubject(hub.id)
            : programmesInSection(hub.id);
      for (const programme of programmes) {
        expect(html).toContain(`href="${trainingProgrammePath(programme).slice(0, -1)}"`);
      }
    }
  });

  describe("while the pages are drafts", () => {
    it.runIf(!TRAINING_READY_TO_INDEX)("keeps every training page noindex and out of the sitemap", () => {
      const entries = contentManifest.filter((entry) => entry.pageType === "training");
      expect(entries).toHaveLength(28);
      expect(entries.every((entry) => !entry.indexable)).toBe(true);
      expect(entries.every((entry) => entry.contentStatus === "ai-draft")).toBe(true);

      const sitemapUrls = Object.values(getLocalSitemapGroups()).flat().map((entry) => entry.loc);
      expect(sitemapUrls.some((url) => url.includes("/ng/training/"))).toBe(false);

      expect(trainingHubMetadata("all").robots).toMatchObject({ index: false });
      expect(trainingProgrammeMetadata("professional", "pmp-exam-preparation").robots).toMatchObject({ index: false });
      expect(Object.values(trainingHubs).every((route) => route.status === "provisional")).toBe(true);
    });

    it.runIf(!TRAINING_READY_TO_INDEX)("does not link to them from the Nigeria pages", () => {
      expect(renderToString(<TrainingBand countryCode="ng" />)).toBe("");
    });
  });

  describe("once published", () => {
    it.runIf(TRAINING_READY_TO_INDEX)("lists Training in the main menu, straight after Services", () => {
      const ids = primaryNavigation.map((item) => item.route.id);
      expect(ids[ids.indexOf("services") + 1]).toBe(trainingHubs.all.id);
      expect(primaryNavigation.find((item) => item.route.id === trainingHubs.all.id)?.route.path).toBe(trainingHubs.all.path);
    });

    it.runIf(TRAINING_READY_TO_INDEX)("lists every training page in the sitemap and indexes it", () => {
      const entries = contentManifest.filter((entry) => entry.pageType === "training");
      expect(entries).toHaveLength(28);
      expect(entries.every((entry) => entry.indexable && entry.routeStatus === "confirmed")).toBe(true);

      const sitemapUrls = Object.values(getLocalSitemapGroups()).flat().map((entry) => entry.loc);
      for (const entry of entries) {
        expect(sitemapUrls.some((url) => url.endsWith(entry.canonicalPath))).toBe(true);
      }
      expect(trainingHubMetadata("all").robots).toMatchObject({ index: true });
    });

    it.runIf(TRAINING_READY_TO_INDEX)("links to the training section from the Nigeria pages", () => {
      const html = renderToString(<TrainingBand countryCode="ng" />);
      expect(html).toContain('href="/ng/training/corporate"');
      expect(html).toContain('href="/ng/training/professional"');
    });
  });

  it("never shows the training band outside Nigeria", () => {
    expect(renderToString(<TrainingBand countryCode="ke" />)).toBe("");
  });

  it("returns a noindex not-found result for unknown programme slugs", () => {
    expect(trainingProgrammeMetadata("corporate", "pmp-exam-preparation").title).toBe("Not found");
  });
});
