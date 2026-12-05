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

/** Where a programme's page sits: one of the training hubs below `/ng/training/`. */
export type TrainingSection = "corporate" | "professional" | "project-management" | "business-analysis";

/** Subject hubs that list every programme on their subject, whatever its section. */
export type TrainingSubject = "project-management" | "business-analysis";

export interface TrainingProgramme {
  slug: string;
  /** Who enquires: organisations (proposal form) or individuals (enquiry form). */
  audience: TrainingAudience;
  /** The hub the page sits under; defaults to the audience's hub. */
  section?: TrainingSection;
  /** Subject hub that also lists this programme. */
  subject?: TrainingSubject;
  /** Short name used in links, cards and breadcrumbs. */
  title: string;
}

function hubRoute(id: string, label: string, path: string): RouteRecord {
  return { id, label, path, status: "confirmed", readyToIndex: TRAINING_READY_TO_INDEX };
}

export const trainingHubs: Record<"all" | TrainingSection, RouteRecord> = {
  all: hubRoute("ng-training", "Training", "/ng/training/"),
  corporate: hubRoute("ng-training-corporate", "Corporate Training", "/ng/training/corporate/"),
  professional: hubRoute("ng-training-professional", "Exam Preparation", "/ng/training/professional/"),
  "project-management": hubRoute(
    "ng-training-project-management",
    "Project Management Training",
    "/ng/training/project-management/",
  ),
  "business-analysis": hubRoute(
    "ng-training-business-analysis",
    "Business Analysis Training",
    "/ng/training/business-analysis/",
  ),
};

export const TRAINING_SECTIONS: TrainingSection[] = ["corporate", "professional", "project-management", "business-analysis"];

export const trainingProgrammes: TrainingProgramme[] = [
  // Wave 1 (30 November 2026).
  { slug: "leadership-and-management", audience: "corporate", title: "Leadership & Management Training" },
  { slug: "hr-management", audience: "corporate", title: "HR Management Training for Managers" },
  { slug: "project-management", audience: "corporate", title: "Project Management Training for Teams" },
  { slug: "excel-and-power-bi", audience: "corporate", title: "Excel & Power BI Training for Teams" },
  { slug: "shrm-exam-preparation", audience: "professional", title: "SHRM Certification Exam Preparation" },
  { slug: "acca-exam-preparation", audience: "professional", title: "ACCA Exam Preparation" },
  { slug: "cima-exam-preparation", audience: "professional", title: "CIMA Exam Preparation" },
  { slug: "pmp-exam-preparation", audience: "professional", subject: "project-management", title: "PMP Exam Preparation" },
  { slug: "prince2-exam-preparation", audience: "professional", subject: "project-management", title: "PRINCE2 Exam Preparation" },
  // Wave 2: the wider programme range (docs/TRAINING-NIGERIA.md).
  { slug: "capm-exam-preparation", audience: "professional", subject: "project-management", title: "CAPM Exam Preparation" },
  { slug: "ecba-exam-preparation", audience: "professional", subject: "business-analysis", title: "ECBA Exam Preparation" },
  { slug: "ccba-exam-preparation", audience: "professional", subject: "business-analysis", title: "CCBA Exam Preparation" },
  { slug: "cbap-exam-preparation", audience: "professional", subject: "business-analysis", title: "CBAP Exam Preparation" },
  { slug: "practical-project-management-bootcamp", audience: "professional", section: "project-management", subject: "project-management", title: "Practical Project Management Bootcamp" },
  { slug: "agile-project-management", audience: "professional", section: "project-management", subject: "project-management", title: "Agile Project Management" },
  { slug: "project-management-for-oil-and-gas", audience: "professional", section: "project-management", subject: "project-management", title: "Project Management for Oil & Gas" },
  { slug: "project-management-for-finance-and-insurance", audience: "professional", section: "project-management", subject: "project-management", title: "Project Management for Finance & Insurance" },
  { slug: "project-management-for-tech-and-start-ups", audience: "professional", section: "project-management", subject: "project-management", title: "Project Management for Tech & Start-ups" },
  { slug: "practical-business-analysis", audience: "professional", section: "business-analysis", subject: "business-analysis", title: "Practical Business Analysis & Process Modelling" },
  { slug: "compliance-training", audience: "corporate", title: "Compliance Training" },
  { slug: "digital-transformation-training", audience: "corporate", title: "Digital Transformation Training" },
  { slug: "soft-skills-training", audience: "corporate", title: "Soft Skills Training" },
  { slug: "custom-training-programmes", audience: "corporate", title: "Custom Training Programmes" },
];

export function programmeSection(programme: Pick<TrainingProgramme, "audience" | "section">): TrainingSection {
  return programme.section ?? programme.audience;
}

export function trainingProgrammePath(programme: Pick<TrainingProgramme, "audience" | "section" | "slug">): string {
  return `${trainingHubs[programmeSection(programme)].path}${programme.slug}/`;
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

/** Programmes whose enquiries come from this audience (form options). */
export function programmesFor(audience: TrainingAudience): TrainingProgramme[] {
  return trainingProgrammes.filter((programme) => programme.audience === audience);
}

/** Programmes whose pages sit under this section's hub. */
export function programmesInSection(section: TrainingSection): TrainingProgramme[] {
  return trainingProgrammes.filter((programme) => programmeSection(programme) === section);
}

/** Programmes listed on a subject hub (its own pages plus related exam preparation). */
export function programmesForSubject(subject: TrainingSubject): TrainingProgramme[] {
  return trainingProgrammes.filter((programme) => programme.subject === subject);
}

export function getTrainingProgramme(section: TrainingSection, slug: string): TrainingProgramme | undefined {
  return trainingProgrammes.find((programme) => programmeSection(programme) === section && programme.slug === slug);
}
