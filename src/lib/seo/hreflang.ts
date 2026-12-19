import { absoluteUrl } from "@/config/site";
import { locations, locationPath } from "@/config/locations";
import { serviceLocationCombos } from "@/config/service-locations";
import { getService, getServiceCategory } from "@/config/services";
import { getSector } from "@/config/sectors";

/**
 * hreflang clusters for the global site (www.apexhrllc.com).
 *
 * - `x-default` and `en` → the global (international) version of the page
 * - `en-NG`, `en-US`, … → the country version of the same page
 * - `en-GB` → the equivalent page on the UK site (www.apexhrllc.co.uk). Added
 *   by `buildMetadata` only on the global page itself (never on country
 *   pages), because the UK site links back to the global page alone; a
 *   country page listing the UK would be a one-way link. Canonicals stay on
 *   this domain. See docs/GLOBAL-SITE.md.
 *
 * Only pages that genuinely have country versions get a cluster: the
 * homepage (with the 12 country hubs) and services that have curated
 * service-in-country pages. A cluster with no regional alternates is not
 * emitted.
 *
 * The output is passed straight into Next.js metadata
 * `alternates.languages`, which renders `<link rel="alternate" hreflang>`.
 */
export type HreflangMap = Record<string, string>;

/** The UK site's production origin. Never a canonical for this site. */
export const UK_SITE_URL = "https://www.apexhrllc.co.uk";

/** Hub pages that exist with the same intent and path on both sites. */
const SHARED_PATHS = new Set(["/", "/services/", "/sector/", "/about/", "/contact/", "/for-employers/", "/for-candidates/", "/find-talent/"]);

/**
 * The UK site's equivalent of a global path, or null when there is none.
 * Only the same service, service family or sector, and the shared hubs, are
 * equivalents; country pages, jobs, insights and the privacy policy are not.
 */
export function ukEquivalentPath(path: string): string | null {
  if (SHARED_PATHS.has(path)) return path;

  const service = /^\/services\/([a-z0-9-]+)-firm\/$/.exec(path);
  if (service) {
    const slug = `${service[1]}-firm`;
    return getService(slug) || getServiceCategory(slug) ? `/services/${service[1]}-firm-in-the-uk/` : null;
  }

  const sector = /^\/sector\/hr-company-for-([a-z0-9-]+)\/$/.exec(path);
  if (sector) {
    return getSector(`hr-company-for-${sector[1]}`) ? `/sector/hr-company-for-${sector[1]}-in-the-uk/` : null;
  }

  return null;
}

/** `{ "en-GB": UK URL }` for a global path with a UK equivalent, else `{}`. */
export function ukEntry(path: string): HreflangMap {
  const ukPath = ukEquivalentPath(path);
  return ukPath ? { "en-GB": new URL(ukPath, UK_SITE_URL).toString() } : {};
}

/**
 * hreflang for a page with no country versions: the page itself plus its UK
 * equivalent. Undefined when there is no UK equivalent (no cluster needed).
 */
export function pageHreflang(path: string): HreflangMap | undefined {
  const uk = ukEntry(path);
  return Object.keys(uk).length > 0 ? { ...globalEntries(path), ...uk } : undefined;
}

function globalEntries(path: string): HreflangMap {
  const url = absoluteUrl(path);
  return { "x-default": url, en: url };
}

/**
 * Homepage cluster: the global homepage and every country hub (`/ng/`,
 * `/us/`, …). Used by the homepage and by every country hub.
 */
export function homeHreflang(): HreflangMap {
  return {
    ...globalEntries("/"),
    ...Object.fromEntries(locations.map((location) => [location.hreflang, absoluteUrl(locationPath(location.slug))])),
  };
}

/**
 * Service cluster: the global service page plus each curated country
 * version (`/services/{slug}-in-{country}/`). Returns undefined when the
 * service has no country versions.
 */
export function serviceHreflang(serviceSlug: string): HreflangMap | undefined {
  const countryVersions = serviceLocationCombos
    .filter((combo) => combo.serviceSlug === serviceSlug)
    .map((combo) => {
      const location = locations.find((entry) => entry.slug === combo.locationSlug);
      return location ? ([location.hreflang, absoluteUrl(`/services/${combo.slug}/`)] as const) : null;
    })
    .filter((entry): entry is readonly [string, string] => entry !== null);

  if (countryVersions.length === 0) return undefined;
  return { ...globalEntries(`/services/${serviceSlug}/`), ...Object.fromEntries(countryVersions) };
}
