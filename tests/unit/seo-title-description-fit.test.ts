import { describe, expect, it } from "vitest";
import { buildMetadata, fitDescription, fitTitle } from "@/lib/seo/metadata";
import { buildComboMetaDescription } from "@/config/service-locations";

describe("fitTitle", () => {
  it("keeps the site name when the title still fits", () => {
    expect(fitTitle("Global Executive Search Firm").value).toBe("Global Executive Search Firm");
  });

  it("drops the site name rather than letting the title be cut off", () => {
    const title = "Global HR Support for Small Businesses & Startups Firm";
    expect(fitTitle(title).value).toEqual({ absolute: title });
  });

  it("falls back to the next wording only when the preferred one cannot fit", () => {
    expect(fitTitle(["A".repeat(70), "Short wording"]).text).toBe("Short wording");
  });
});

describe("fitDescription", () => {
  it("leaves descriptions that fit unchanged and shortens the rest to 160 characters", () => {
    expect(fitDescription("A short description.")).toBe("A short description.");
    expect(fitDescription("word ".repeat(60)).length).toBeLessThanOrEqual(160);
  });

  it("is applied to page, Open Graph and Twitter descriptions", () => {
    const metadata = buildMetadata({ title: "T", path: "/t/", description: "x ".repeat(120) });
    expect(String(metadata.description).length).toBeLessThanOrEqual(160);
    expect(metadata.openGraph?.description).toBe(metadata.description);
    expect(metadata.twitter?.description).toBe(metadata.description);
  });
});

describe("service-location descriptions", () => {
  it("lead with the location so it survives shortening", () => {
    const description = buildComboMetaDescription("Apex HR is an executive search firm for senior leadership hiring.", "Nigeria", "West Africa");
    expect(description.startsWith("Nigeria: ")).toBe(true);
    expect(description.length).toBeLessThanOrEqual(160);
  });
});
