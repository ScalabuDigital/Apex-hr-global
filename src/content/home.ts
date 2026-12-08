import { serviceCategories } from "@/config/services";
import { sectors } from "@/config/sectors";
import { routes } from "@/config/routes";
import { sectorImages } from "@/lib/sector-images";

/**
 * Typed homepage content layer — a temporary local fallback pending live
 * Sanity integration. Field names intentionally mirror the `homePage`
 * schema in docs/CONTENT-MODEL.md section 8.4 (hero, trustAndCredibility,
 * employerNeedSelector, ...) so a future Sanity query result can be mapped
 * into these same shapes with minimal rework.
 *
 * Do not add unverified statistics, client names, testimonials, case
 * studies, awards, accreditations, addresses or biographies here — see
 * CLAUDE.md section 2 and DESIGN.md section 30. Anything below marked
 * "TODO: Replace with stakeholder-approved CMS content" is draft/temporary
 * and must not be treated as verified fact.
 */

export interface CtaLink {
  label: string;
  href: string;
  analyticsId?: string;
}

// --- Hero ---------------------------------------------------------------

export interface HeroContent {
  kicker: string;
  heading: string;
  description: string;
  primaryCta: CtaLink;
  secondaryCta: CtaLink;
  candidateLink: CtaLink;
}

// TODO: Replace with stakeholder-approved CMS content once copy is signed off.
export const hero: HeroContent = {
  kicker: "Global HR & Recruitment Company",
  heading: "A people partner built for growing employers",
  description:
    "Apex HR helps employers across Africa, North America, Europe and the Middle East hire, manage and develop people with confidence, from outsourced HR support to executive search and strategic workforce advisory.",
  primaryCta: { label: "Find Talent", href: routes.findTalent.path, analyticsId: "hero-find-talent" },
  secondaryCta: { label: "Meet Apex HR", href: routes.about.path, analyticsId: "hero-meet-apex" },
  candidateLink: { label: "Job Board", href: routes.jobs.path, analyticsId: "hero-job-board" },
};

// Short, generic, non-quantified capability labels for the hero's lower-left
// trust-indicator row — not claims of scale, awards or specific results, so
// no verification gate applies (contrast `trust.stats` below, which are
// explicit placeholder statistics).
export const heroTrustIndicators: string[] = ["International support", "Practical HR expertise", "Built around your business"];

// --- Hero media: workplace facts -------------------------------------------

// General workplace/HR insights, not claims about Apex HR itself — supplied
// verbatim for the auto-rotating fact card overlaid on the hero media panel.
export const workplaceFacts: string[] = [
  "Positive workplace culture is created through everyday actions, not office decorations or slogans alone.",
  "A well-written job description can attract more suitable applicants.",
  "Short breaks can help employees return to tasks with better focus.",
  "Workplace friendships can improve collaboration and employee engagement.",
  "Employees often value sincere recognition as much as financial rewards.",
  "A structured interview process can make recruitment decisions fairer.",
  "Diverse teams can bring different perspectives to workplace challenges.",
];

// --- Trust and credibility ------------------------------------------------

export type TrustPillarIcon = "connected" | "practical" | "partnership";

export interface TrustCapabilityStatement {
  id: string;
  icon: TrustPillarIcon;
  /** Short pillar heading (e.g. "One connected partner"). */
  title: string;
  detail: string;
}

export interface TrustStat {
  id: string;
  value: string;
  suffix?: string;
  /** Short uppercase tag shown above the value (e.g. "HR excellence"). */
  category?: string;
  label: string;
  /** Longer supporting sentence shown only for a featured/highlighted stat. */
  note?: string;
}

export interface TrustApproachHighlight {
  category: string;
  note: string;
}

export interface TrustContent {
  kicker: string;
  heading: string;
  description: string;
  /**
   * Safe, non-quantified capability statements — not statistics, logos or
   * accreditations, none of which are verified yet. Replace with real
   * verified proof (per DESIGN.md 17.2) as soon as it is approved; do not
   * add a number, client name or accreditation here until then.
   */
  capabilityStatements: TrustCapabilityStatement[];
  /**
   * PLACEHOLDER — NOT VERIFIED. CLAUDE.md section 11 and DESIGN.md 17.2
   * require every trust-section statistic to be real and evidenced before
   * publication; these values are illustrative layout content only,
   * requested for a stat-card visual reference (contentStatus: "ai-draft",
   * reviewStatus: "stakeholder-review-required" — see docs/CONTENT-MODEL.md
   * and section 31). Do not let these numbers reach production without a
   * stakeholder supplying and approving real figures.
   */
  stats: TrustStat[];
  /** Fifth, non-quantified proof-panel tile — no number, so no verification gate. */
  approachHighlight: TrustApproachHighlight;
}

// TODO: Replace with verified statistics, accreditations or client logos once approved.
export const trust: TrustContent = {
  kicker: "Why international employers choose us",
  heading: "One people partner for every market you work in",
  description:
    "Hiring, HR advice and people strategy from one team, adapted to the rules and talent market in each country.",
  capabilityStatements: [
    {
      id: "single-partner",
      icon: "connected",
      title: "One partner, many countries",
      detail: "No need for a separate recruiter and HR adviser in every market.",
    },
    {
      id: "practical-guidance",
      icon: "practical",
      title: "Local practice built in",
      detail: "Each country's rules checked, with in-country counsel where formal advice is needed.",
    },
    {
      id: "embedded-support",
      icon: "partnership",
      title: "Across your time zones",
      detail: "Advisers who work with head office and local managers, from West Africa to the Gulf and North America.",
    },
  ],
  // PLACEHOLDER figures — see TrustContent.stats doc comment above. Not verified.
  stats: [
    { id: "years", value: "8", suffix: "+", category: "HR excellence", label: "Years of experience" },
    { id: "organisations", value: "100", suffix: "+", category: "Partnerships", label: "Organisations supported" },
    {
      id: "retention",
      value: "98",
      suffix: "%",
      category: "Client retention rate",
      label: "Client retention rate",
      note: "Long-term partnerships built on responsive, dependable support.",
    },
    { id: "markets", value: "20", suffix: "+", category: "Global reach", label: "Markets served" },
  ],
  approachHighlight: {
    category: "Our approach",
    note: "Flexible expertise that feels like part of your team.",
  },
};

// --- Partner brands ---------------------------------------------------------

export interface PartnerBrand {
  name: string;
  imageSrc: string;
}

// Logo files supplied directly in public/images/partner-brands — per
// CLAUDE.md section 3, explicit stakeholder-supplied assets take priority
// over the general "do not fabricate client claims" default, so these are
// treated as approved evidence of real client relationships rather than
// placeholder content. Order matches the supplied files. These are the
// background-removed replacement set supplied 9 September 2026 — the
// earlier file set included five brands (Flutterwave, Paystack,
// Interswitch, Carbon, Prune) that are not present in this replacement
// set, so they are omitted here rather than left pointing at deleted files.
export const partnerBrands: PartnerBrand[] = [
  { name: "Kuda", imageSrc: "/images/partner-brands/Kuda.png" },
  { name: "Opay", imageSrc: "/images/partner-brands/Opay.png" },
  { name: "PalmPay", imageSrc: "/images/partner-brands/Palmpay.png" },
  { name: "Moniepoint", imageSrc: "/images/partner-brands/moniepoint2.png" },
  { name: "Wise", imageSrc: "/images/partner-brands/wise2.png" },
  { name: "dLocal", imageSrc: "/images/partner-brands/dlocal.png" },
  { name: "AZA Finance", imageSrc: "/images/partner-brands/aza_finance.png" },
  { name: "PiggyVest", imageSrc: "/images/partner-brands/piggyvest.png" },
  { name: "LemFi", imageSrc: "/images/partner-brands/lemfi2.png" },
  { name: "Cellulant", imageSrc: "/images/partner-brands/Cellulant.png" },
  { name: "Patricia", imageSrc: "/images/partner-brands/patricia.png" },
  { name: "Paxful", imageSrc: "/images/partner-brands/paxful.png" },
  { name: "Raenest", imageSrc: "/images/partner-brands/raenest2.png" },
  { name: "Propellerplate", imageSrc: "/images/partner-brands/propellerplate.png" },
  { name: "Jeriod", imageSrc: "/images/partner-brands/jeriod.png" },
];

// --- Employer need selector -----------------------------------------------

export interface EmployerNeed {
  id: string;
  label: string;
  description: string;
  serviceLabel: string;
  href: string;
}

// Per CLAUDE.md section 11: hire / HR support / strategic people advice.
export const employerNeeds: EmployerNeed[] = [
  {
    id: "hire",
    label: "I need to hire",
    description: "Find candidates through Apex HR recruitment and search.",
    serviceLabel: "Recruitment & Talent Acquisition",
    href: routes.findTalent.path,
  },
  {
    id: "hr-support",
    label: "I need HR support",
    description: "Outsourced HR, compliance and day-to-day people support.",
    serviceLabel: "Outsourced HR Services",
    href: routes.services.path,
  },
  {
    id: "strategic-advice",
    label: "I need strategic people advice",
    description: "Workforce planning, organisation design and change.",
    serviceLabel: "Strategic HR & Workforce Advisory",
    href: routes.contact.path,
  },
];

// Supporting copy and CTA for the need-selector intro column.
export const needSelectorIntro: { description: string; adviserCta: CtaLink; exploreCta: CtaLink } = {
  description:
    "Choose the option that best describes what you need from Apex HR, and we'll point you to the right service.",
  adviserCta: {
    label: "Not sure? Speak to an adviser",
    href: routes.contact.path,
    analyticsId: "need-selector-speak-to-adviser",
  },
  // SEO audit Phase 3 Batch 4: a prominent, descriptively-anchored body
  // link to /for-employers/ — previously only reachable from the homepage
  // via the global header nav, not from any homepage body content.
  exploreCta: {
    label: "See the full picture of employer support",
    href: routes.forEmployers.path,
    analyticsId: "need-selector-for-employers",
  },
};

// --- Employer problems ------------------------------------------------------

export type EmployerProblemIcon = "compliance" | "hiring" | "reward" | "leadership";

export interface EmployerProblem {
  id: string;
  icon: EmployerProblemIcon;
  /** Short problem statement shown in the selectable list. */
  problem: string;
  /** Positive, solution-framed heading shown once this problem is selected. */
  solutionTitle: string;
  detail: string;
  serviceLabel: string;
  href: string;
}

// contentStatus: ai-draft / reviewStatus: stakeholder-review-required
// (CLAUDE.md section 31) — original problem/solution copy, no claims or figures.
export const employerProblems: EmployerProblem[] = [
  {
    id: "compliance-risk",
    icon: "compliance",
    problem: "Compliance and employment law risk",
    solutionTitle: "Keep up with employment rules in every country.",
    detail:
      "Review contracts, policies and processes market by market, so gaps in one country are found before they become costly.",
    serviceLabel: "HR Compliance Audit",
    href: "/services/hr-compliance-audit-firm/",
  },
  {
    id: "slow-hiring",
    icon: "hiring",
    problem: "Slow, costly hiring",
    solutionTitle: "Hire the right people, without costly delays.",
    detail:
      "Fill roles in unfamiliar markets with a process built around local talent, pay and notice-period norms, and your organisation.",
    serviceLabel: "Permanent Recruitment",
    href: "/services/permanent-recruitment-firm/",
  },
  {
    id: "unclear-reward",
    icon: "reward",
    problem: "Unclear reward and pay structures",
    solutionTitle: "Set pay with confidence in each market.",
    detail:
      "Use local market data and one grading framework, so pay is consistent across countries and easier to explain.",
    serviceLabel: "Salary Benchmarking",
    href: "/services/salary-benchmarking-firm/",
  },
  {
    id: "leadership-gaps",
    icon: "leadership",
    problem: "Leadership capability gaps",
    solutionTitle: "Prepare managers to run international teams.",
    detail:
      "Develop managers who can communicate, give feedback and manage performance across cultures and time zones.",
    serviceLabel: "Leadership & Management Training",
    href: "/services/leadership-and-management-training-firm/",
  },
];

// --- HR services overview ---------------------------------------------------

export interface FeaturedServiceGroup {
  slug: string;
  title: string;
  href: string;
  description: string;
  imageSrc: string;
}

// Featured subset per DESIGN.md 17.5 — avoid listing all 10 families here.
// Sourced from the canonical taxonomy in src/config/services.ts, not duplicated.
// contentStatus: ai-draft / reviewStatus: stakeholder-review-required
// (CLAUDE.md section 31) — original, non-quantified capability summaries for
// each Confirmed service category; no claims, figures or outcomes asserted.
const featuredServiceCategories: Record<string, { description: string; imageSrc: string }> = {
  "outsourced-hr-services-firm": {
    description:
      "Ongoing HR advice for head office and local managers, with contracts and policies that fit each country you employ in.",
    imageSrc: "/images/outsourced-hr-services.png",
  },
  "recruitment-and-talent-acquisition-firm": {
    description:
      "Permanent, executive, contract and volume hiring in the markets where you need people, from a first overseas hire to a new country team.",
    imageSrc: "/images/recruitment-talent-acquisition.png",
  },
  "employment-law-and-employee-relations-firm": {
    description:
      "HR support through restructuring, transfers, investigations and disputes in each country, working alongside local employment lawyers.",
    imageSrc: "/images/employment-law-and-employee-relations.png",
  },
  "compensation-reward-and-benefits-firm": {
    description:
      "Country-by-country pay data, global grading and reward strategy, plus preparation for pay transparency rules in your markets.",
    imageSrc: "/images/compensation-reward-and-benefits.png",
  },
  "learning-and-leadership-development-firm": {
    description:
      "Training and coaching for managers and leaders who run teams across countries, cultures and time zones.",
    imageSrc: "/images/learning-and-leadership-development.png",
  },
  "strategic-hr-and-workforce-advisory-firm": {
    description:
      "People strategy, workforce planning and global mobility for businesses deciding where to hire and how to move people between countries.",
    imageSrc: "/images/strategic-hr-and-workforce-advisory.png",
  },
};

export const featuredServiceGroups: FeaturedServiceGroup[] = serviceCategories
  .filter((category) => category.slug in featuredServiceCategories)
  .map((category) => ({
    slug: category.slug,
    title: category.title,
    href: `/services/${category.slug}/`,
    ...featuredServiceCategories[category.slug],
  }));

// --- Recruitment spotlight ---------------------------------------------------

export interface RecruitmentFeature {
  title: string;
  href: string;
}

export interface RecruitmentSpotlightContent {
  kicker: string;
  heading: string;
  description: string;
  cta: CtaLink;
  features: RecruitmentFeature[];
}

// TODO: Replace with stakeholder-approved recruitment copy.
export const recruitmentSpotlight: RecruitmentSpotlightContent = {
  kicker: "Recruitment",
  heading: "Hire across borders with a partner who knows HR too",
  description:
    "From a first hire in a new country to a regional leadership search or a multi-country RPO, Apex HR recruits with HR expertise behind every hire.",
  cta: { label: "Find Talent", href: routes.findTalent.path, analyticsId: "recruitment-spotlight-find-talent" },
  features: [
    { title: "Permanent Recruitment", href: "/services/permanent-recruitment-firm/" },
    { title: "Executive Search", href: "/services/executive-search-firm/" },
    { title: "Contract Staffing", href: "/services/contract-staffing-firm/" },
    { title: "Recruitment Process Outsourcing (RPO)", href: "/services/recruitment-process-outsourcing-rpo-firm/" },
  ],
};

// --- Why Apex HR ---------------------------------------------------------

export interface ValueProposition {
  id: string;
  title: string;
  detail: string;
}

// TODO: Replace with stakeholder-approved, evidence-led differentiators.
// These are operating-approach statements, not quantified claims — avoid
// "industry-leading", "number one" or similar unverified superlatives.
export const valuePropositions: ValueProposition[] = [
  {
    id: "one-partner",
    title: "One partner across HR and recruitment",
    detail: "Avoid managing a different HR and recruitment supplier in every country.",
  },
  {
    id: "practical",
    title: "Practical in every market",
    detail: "Guidance written for the local managers who have to use it.",
  },
  {
    id: "embedded",
    title: "Advisers who work alongside your team",
    detail: "Support for head office and country teams, not a one-off report and handover.",
  },
  {
    id: "compliance-first",
    title: "Compliance built in, not bolted on",
    detail: "Policies and processes built to keep pace with local employment rules in each country you operate in, working alongside in-country legal counsel where needed.",
  },
  {
    id: "sector-aware",
    title: "Sector-aware delivery",
    detail: "Support shaped around how your sector hires and works in each region, not a generic playbook.",
  },
  {
    id: "global-reach",
    title: "Built for international employers",
    detail: "One partner for teams across Africa, North America, Europe and the Middle East, with consistent standards in every market.",
  },
];

// --- Sectors -----------------------------------------------------------

export interface FeaturedSector {
  slug: string;
  title: string;
  href: string;
  /** Omitted for a sector with no approved photo yet — SectorCard falls
   * back to a plain text tile rather than a placeholder stock image. */
  imageSrc?: string;
}

// Featured subset — Professional Services and IT stay visually distinct
// per docs/URL-DECISION-REGISTER.md D-002. Sourced from src/config/sectors.ts.
// Chosen to match the sectors with an approved photo (see
// featuredSectorImages below); swap in other sectors as more photos land.
const featuredSectorSlugs = [
  "hr-company-for-startups-and-scale-ups",
  "hr-company-for-professional-services",
  "hr-company-for-healthcare",
  "hr-company-for-it",
  "hr-company-for-construction",
  "hr-company-for-distribution",
  "hr-company-for-manufacturers",
  "hr-company-for-hospitality",
];

export const featuredSectors: FeaturedSector[] = sectors
  .filter((sector) => featuredSectorSlugs.includes(sector.slug))
  .map((sector) => ({
    slug: sector.slug,
    title: sector.title,
    href: `/sector/${sector.slug}/`,
    imageSrc: sectorImages[sector.slug],
  }));

// --- How Apex works ---------------------------------------------------------

export interface ProcessStepContent {
  id: string;
  step: string;
  title: string;
  detail: string;
}

// Per CLAUDE.md section 11.
export const processSteps: ProcessStepContent[] = [
  { id: "understand", step: "01", title: "Understand", detail: "We learn your business, your countries and your plans." },
  { id: "diagnose", step: "02", title: "Diagnose", detail: "We find what is working, market by market, and what is holding you back." },
  { id: "recommend", step: "03", title: "Recommend", detail: "We propose one plan, with local steps where countries differ." },
  { id: "implement", step: "04", title: "Implement", detail: "We deliver it with head office and local teams." },
  { id: "measure", step: "05", title: "Measure", detail: "We track results and adjust as you enter new markets." },
];

// --- Case studies ---------------------------------------------------------

export interface CaseStudyPreview {
  id: string;
  title: string;
  summary: string;
  href: string;
  /** Visible evidence label, e.g. "Scenario" — required for non-verified records. */
  label?: string;
  /** Optional sector/service categorisation line. */
  meta?: string;
}

// No verified case studies are approved yet — kept empty rather than
// fabricated. EmptyEditorialState renders in place of this list.
export const caseStudyPreviews: CaseStudyPreview[] = [];

// --- Experts ---------------------------------------------------------------

export interface ExpertPreview {
  id: string;
  name: string;
  role: string;
  bio: string;
  href: string;
  imageSrc?: string;
}

// No approved practitioner profiles exist yet — kept empty rather than
// fabricated. EmptyEditorialState renders in place of this list.
export const expertPreviews: ExpertPreview[] = [];

// --- Candidate gateway -------------------------------------------------------

export interface CandidateGatewayContent {
  kicker: string;
  heading: string;
  description: string;
  links: CtaLink[];
}

// `links` order matters: CandidateGatewaySection renders the first as a
// primary button and the second as a secondary button. Join the Talent
// Pool and Candidate Resources aren't listed here — they're reachable via
// the primary navigation's "Candidates" item (routes.forCandidates) per
// CLAUDE.md section 5, so CLAUDE.md section 14's candidate-gateway routes
// all stay reachable without every one needing a button in this section.
export const candidateGateway: CandidateGatewayContent = {
  kicker: "Careers",
  heading: "Looking for a role in one of our markets?",
  description:
    "Search vacancies across our twelve countries, or join the Apex talent pool and tell us where you would like to work.",
  links: [
    { label: "Job Board", href: routes.jobs.path, analyticsId: "candidate-gateway-job-board" },
    { label: "Upload Your CV", href: routes.forCandidates.path, analyticsId: "candidate-gateway-upload-cv" },
  ],
};

// --- Insights ---------------------------------------------------------------

export interface InsightPreview {
  id: string;
  contentType: string;
  title: string;
  summary: string;
  /** Machine-readable ISO date for the `<time dateTime>` attribute. */
  date?: string;
  /** Human-readable date label; falls back to `date` when omitted. */
  dateDisplay?: string;
  topic: string;
  href: string;
  /**
   * Already resolved through the featured-image fallback chain (WordPress
   * featured media -> Yoast OG image -> first content image) — see
   * src/lib/wordpress/client.ts's `resolveFeaturedImage`. `null`/omitted
   * means none of those three real sources exist; InsightCard applies the
   * local Apex HR placeholder image in that case, not this file.
   */
  image?: { url: string; alt: string; width?: number; height?: number } | null;
}

// --- FAQs --------------------------------------------------------------

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

// TODO: Replace with stakeholder-approved employer FAQ content.
export const employerFaqs: FaqItem[] = [
  {
    id: "outsourced-hr",
    question: "How does outsourced HR work across several countries?",
    answer:
      "Apex HR becomes your HR adviser for head office and local managers, covering policies, contracts, employee relations and day-to-day questions in each country, without an HR team in every market.",
  },
  {
    id: "recruitment-scope",
    question: "Can Apex HR hire our first employees in a new country?",
    answer:
      "Yes. Apex HR supports single hires, first teams in a new market and ongoing recruitment programmes, including permanent, contract, executive and RPO.",
  },
  {
    id: "international",
    question: "Which countries do you work in?",
    answer:
      "Apex HR supports employers across Africa (including Nigeria, Kenya, South Africa and Ghana), North America (the United States and Canada), Europe and the Middle East (including the UAE, Saudi Arabia and Qatar).",
  },
  {
    id: "find-talent-process",
    question: "How does a Find Talent enquiry work?",
    answer: "Submit your hiring need through Find Talent and an Apex HR advisor will follow up to discuss next steps.",
  },
];

// --- Final CTA ---------------------------------------------------------

export interface FinalCtaContent {
  heading: string;
  description: string;
  primaryCta: CtaLink;
}

export const finalCta: FinalCtaContent = {
  heading: "Hiring or growing in a new market?",
  description: "Tell us the countries and the role or challenge, and an Apex HR adviser will get back to you.",
  primaryCta: { label: "Find Talent", href: routes.findTalent.path, analyticsId: "final-cta-find-talent" },
};
