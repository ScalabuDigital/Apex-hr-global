import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getLocationByCountryCode, locationPath } from "@/config/locations";
import {
  TRAINING_COUNTRY_CODE,
  TRAINING_READY_TO_INDEX,
  getTrainingProgramme,
  programmeSection,
  programmesInSection,
  trainingHubs,
  trainingProgrammePath,
  trainingProgrammeRoute,
  type TrainingSection,
} from "@/config/training";
import { getTrainingHubContent, getTrainingProgrammeContent } from "@/content/training-data";
import { TrainingHubTemplate, TrainingProgrammeTemplate } from "@/components/templates/training-templates";
import { buildMetadata, titleWithShortForm } from "@/lib/seo/metadata";
import { getBreadcrumbJsonLd, getFaqPageJsonLd, getServiceJsonLd, toJsonLdScript } from "@/lib/seo/structured-data";
import { routes } from "@/config/routes";
import type { RouteRecord } from "@/types/route";

/**
 * Shared implementation of the Nigeria training routes (see
 * src/config/training.ts). Pages stay `noindex` and out of the sitemap
 * while `TRAINING_READY_TO_INDEX` is false; FAQPage schema is only emitted
 * once they are indexable, per getFaqPageJsonLd's own rule.
 */
type HubId = "all" | TrainingSection;

function countryRoute(): RouteRecord {
  const country = getLocationByCountryCode(TRAINING_COUNTRY_CODE);
  if (!country) throw new Error("Training country is missing from src/config/locations.ts");
  return { id: country.slug, label: country.title, path: locationPath(country.slug), status: "confirmed", readyToIndex: true };
}

function hubTrail(id: HubId): RouteRecord[] {
  const trail = [routes.locations, countryRoute(), trainingHubs.all];
  return id === "all" ? trail : [...trail, trainingHubs[id]];
}

export function trainingHubMetadata(id: HubId): Metadata {
  const hub = getTrainingHubContent(id);
  return buildMetadata({
    title: titleWithShortForm(hub.metaTitle),
    description: hub.metaDescription,
    path: trainingHubs[id].path,
    index: TRAINING_READY_TO_INDEX,
  });
}

export function TrainingHubPage({ id }: { id: HubId }) {
  const hub = getTrainingHubContent(id);
  const trail = hubTrail(id);
  const jsonLd = [
    getServiceJsonLd({ name: hub.h1, description: hub.metaDescription, path: trainingHubs[id].path, areaServed: "NG" }),
    getBreadcrumbJsonLd(routes.home.label, trail),
    ...(TRAINING_READY_TO_INDEX ? [getFaqPageJsonLd({ faqs: hub.faqs })] : []),
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLdScript(jsonLd) }} />
      <TrainingHubTemplate hub={hub} trail={trail} />
    </>
  );
}

export function trainingProgrammeStaticParams(section: TrainingSection) {
  return programmesInSection(section).map((programme) => ({ programme: programme.slug }));
}

function resolveProgramme(section: TrainingSection, slug: string) {
  const programme = getTrainingProgramme(section, slug);
  const content = programme ? getTrainingProgrammeContent(slug) : undefined;
  return programme && content?.audience === programme.audience ? { programme, content } : undefined;
}

export function trainingProgrammeMetadata(section: TrainingSection, slug: string): Metadata {
  const resolved = resolveProgramme(section, slug);
  if (!resolved) return buildMetadata({ title: "Not found", path: `${trainingHubs[section].path}${slug}/`, index: false });
  return buildMetadata({
    title: titleWithShortForm(resolved.content.metaTitle),
    description: resolved.content.metaDescription,
    path: trainingProgrammePath(resolved.programme),
    index: TRAINING_READY_TO_INDEX,
  });
}

export function TrainingProgrammePage({ section, slug }: { section: TrainingSection; slug: string }) {
  const resolved = resolveProgramme(section, slug);
  if (!resolved) notFound();
  const { programme, content } = resolved;
  const trail = [...hubTrail(programmeSection(programme)), trainingProgrammeRoute(programme)];
  const jsonLd = [
    getServiceJsonLd({
      name: content.h1,
      description: content.metaDescription,
      path: trainingProgrammePath(programme),
      areaServed: "NG",
    }),
    getBreadcrumbJsonLd(routes.home.label, trail),
    ...(TRAINING_READY_TO_INDEX ? [getFaqPageJsonLd({ faqs: content.faqs })] : []),
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLdScript(jsonLd) }} />
      <TrainingProgrammeTemplate programme={programme} content={content} trail={trail} />
    </>
  );
}
