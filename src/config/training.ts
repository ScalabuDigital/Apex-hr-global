import type { RouteRecord } from "@/types/route";

/**
 * Training pages for Nigeria (Wave 1), approved as a page list on
 * 30 November 2026 — see docs/TRAINING-NIGERIA.md. Two audiences share one
 * hub at `/ng/training/`:
 *
 * - corporate programmes for organisations: `/ng/training/corporate/{slug}/`
 * - exam preparation for individuals: `/ng/training/professional/{slug}/`
 *
 * Apex HR offers exam *preparation* only. It is not an approved centre,
 * learning partner or awarding body for any qualification named here, so
 * copy must never claim accreditation, approval or official status.
 *
 * Published on 30 November 2026 on the instruction of Scalabu Digital for
 * Apex HR. Set `TRAINING_READY_TO_INDEX` to false to take every page back
 * out of the sitemap, add `noindex` and hide the links from /ng/.
 */
export const TRAINING_READY_TO_INDEX = true;

export const TRAINING_COUNTRY_CODE = "ng";

export type TrainingAudience = "corporate" | "professional";

export interface TrainingProgramme {
  slug: string;
  audience: TrainingAudience;
  /** Short name used in links, cards and breadcrumbs. */
  title: string;
}

export const trainingHubs: Record<"all" | TrainingAudience, RouteRecord> = {
  all: {
    id: "ng-training",
    label: "Training",
    path: "/ng/training/",
    status: "confirmed",
    readyToIndex: TRAINING_READY_TO_INDEX,
  },
  corporate: {
    id: "ng-training-corporate",
    label: "Corporate Training",
    path: "/ng/training/corporate/",
    status: "confirmed",
    readyToIndex: TRAINING_READY_TO_INDEX,
  },
  professional: {
    id: "ng-training-professional",
    label: "Exam Preparation",
    path: "/ng/training/professional/",
    status: "confirmed",
    readyToIndex: TRAINING_READY_TO_INDEX,
  },
};

export const trainingProgrammes: TrainingProgramme[] = [
  { slug: "leadership-and-management", audience: "corporate", title: "Leadership & Management Training" },
  { slug: "hr-management", audience: "corporate", title: "HR Management Training for Managers" },
  { slug: "project-management", audience: "corporate", title: "Project Management Training for Teams" },
  { slug: "excel-and-power-bi", audience: "corporate", title: "Excel & Power BI Training for Teams" },
  { slug: "shrm-exam-preparation", audience: "professional", title: "SHRM Certification Exam Preparation" },
  { slug: "acca-exam-preparation", audience: "professional", title: "ACCA Exam Preparation" },
  { slug: "cima-exam-preparation", audience: "professional", title: "CIMA Exam Preparation" },
  { slug: "pmp-exam-preparation", audience: "professional", title: "PMP Exam Preparation" },
  { slug: "prince2-exam-preparation", audience: "professional", title: "PRINCE2 Exam Preparation" },
];

export function trainingProgrammePath(programme: Pick<TrainingProgramme, "audience" | "slug">): string {
  return `${trainingHubs[programme.audience].path}${programme.slug}/`;
}

export function trainingProgrammeRoute(programme: TrainingProgramme): RouteRecord {
  return {
    id: `ng-training-${programme.slug}`,
    label: programme.title,
    path: trainingProgrammePath(programme),
    status: "confirmed",
    readyToIndex: TRAINING_READY_TO_INDEX,
  };
}

export function programmesFor(audience: TrainingAudience): TrainingProgramme[] {
  return trainingProgrammes.filter((programme) => programme.audience === audience);
}

export function getTrainingProgramme(audience: TrainingAudience, slug: string): TrainingProgramme | undefined {
  return trainingProgrammes.find((programme) => programme.audience === audience && programme.slug === slug);
}
