import { describe, expect, it } from "vitest";
import { homeHreflang, pageHreflang, serviceHreflang, ukEquivalentPath } from "@/lib/seo/hreflang";
import { buildMetadata } from "@/lib/seo/metadata";
import { services, serviceCategories } from "@/config/services";
import { sectors } from "@/config/sectors";
import { serviceLocationCombos } from "@/config/service-locations";
import { locations, locationPath } from "@/config/locations";

const UK = "https://www.apexhrllc.co.uk";

function languagesFor(path: string, hreflang?: Record<string, string>) {
  return buildMetadata({ title: "T", path, index: true, hreflang }).alternates?.languages as Record<string, string> | undefined;
}

describe("global ↔ UK hreflang", () => {
  it("pairs every service, service family and sector with its UK page", () => {
    for (const entry of [...services, ...serviceCategories]) {
      expect(ukEquivalentPath(`/services/${entry.slug}/`), entry.slug).toBe(`/services/${entry.slug}-in-the-uk/`);
    }
    for (const sector of sectors) {
      expect(ukEquivalentPath(`/sector/${sector.slug}/`), sector.slug).toBe(`/sector/${sector.slug}-in-the-uk/`);
    }
  });

  it("does not pair country pages, jobs, insights or unknown slugs", () => {
    for (const path of ["/ng/", "/locations/", "/jobs/", "/insights/", "/privacy-policy/", "/ng/training/", "/services/not-real-firm/", "/services/executive-search-firm-in-kenya/"]) {
      expect(ukEquivalentPath(path), path).toBeNull();
      expect(pageHreflang(path), path).toBeUndefined();
    }
  });

  it("gives the global homepage an en-GB link, but not the country hubs (the UK homepage links back to the global one only)", () => {
    expect(languagesFor("/", homeHreflang())?.["en-GB"]).toBe(`${UK}/`);
    for (const location of locations) {
      const languages = languagesFor(locationPath(location.slug), homeHreflang());
      expect(languages?.["en-GB"], location.slug).toBeUndefined();
      expect(languages?.[location.hreflang]).toBeDefined();
    }
  });

  it("gives global service pages an en-GB link, but not their country versions", () => {
    const combo = serviceLocationCombos[0];
    const cluster = serviceHreflang(combo.serviceSlug);
    expect(languagesFor(`/services/${combo.serviceSlug}/`, cluster)?.["en-GB"]).toBe(`${UK}/services/${combo.serviceSlug}-in-the-uk/`);
    expect(languagesFor(`/services/${combo.slug}/`, cluster)?.["en-GB"]).toBeUndefined();

    const withoutCountries = services.find((s) => !serviceLocationCombos.some((c) => c.serviceSlug === s.slug))!;
    expect(languagesFor(`/services/${withoutCountries.slug}/`, serviceHreflang(withoutCountries.slug))).toEqual({
      "x-default": `https://www.apexhrllc.com/services/${withoutCountries.slug}/`,
      en: `https://www.apexhrllc.com/services/${withoutCountries.slug}/`,
      "en-GB": `${UK}/services/${withoutCountries.slug}-in-the-uk/`,
    });
  });

  it("keeps the canonical on this site and does not claim a British locale", () => {
    const metadata = buildMetadata({ title: "About", path: "/about/", index: true });
    expect(metadata.alternates?.canonical).toBe("https://www.apexhrllc.com/about/");
    expect(metadata.alternates?.languages).toMatchObject({ "en-GB": `${UK}/about/`, en: "https://www.apexhrllc.com/about/" });
    expect((metadata.openGraph as { locale?: string } | undefined)?.locale).toBeUndefined();
  });
});
