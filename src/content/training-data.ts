import type { ContentFaqItem } from "@/types/content";
import type { TrainingAudience, TrainingSection } from "@/config/training";

/**
 * Copy for the Nigeria training pages (see src/config/training.ts and
 * docs/TRAINING-NIGERIA.md). All of it is an AI-authored first draft pending
 * Apex HR's review (contentStatus "ai-draft" in src/content/manifest.ts).
 *
 * Rules this copy follows, guarded by tests/unit/training-pages.test.tsx:
 * - Exam preparation only. No claim of accreditation, approval, official
 *   status, pass rates or guarantees.
 * - Each exam page names its awarding body and states that Apex HR is
 *   independent of it.
 * - No fees, dates, class schedules, instructors or venues: Apex HR has not
 *   confirmed them yet, so pages say these are confirmed on enquiry.
 * - Nigerian rules are named without figures that change.
 */

export interface TrainingPoint {
  title: string;
  detail: string;
}

export interface ExamDetails {
  /** Full name of the awarding or certifying body. */
  awardingBody: string;
  /** Qualification structure in general terms, without changeable figures. */
  structure: string;
  /** What candidates handle directly with the awarding body. */
  registration: string;
  /** Where to check current rules. */
  checkCurrentRules: string;
}

export interface TrainingProgrammeContent {
  slug: string;
  audience: TrainingAudience;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  heroSummary: string;
  primaryKeyword: string;
  challengeHeading: string;
  challenge: string[];
  whoFor: string[];
  covers: TrainingPoint[];
  outcomes: string[];
  approach: TrainingPoint[];
  exam?: ExamDetails;
  /** Existing service pages on this site, by slug. */
  relatedServiceSlugs: string[];
  faqs: ContentFaqItem[];
  legalReviewRequired: boolean;
}

export interface TrainingHubContent {
  id: "all" | TrainingSection;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  heroSummary: string;
  primaryKeyword: string;
  intro: string[];
  points: TrainingPoint[];
  faqs: ContentFaqItem[];
}

/** Shown on every exam page. Keeps Apex HR's role clear. */
export function examIndependenceNotice(awardingBody: string): string {
  const shortName = awardingBody.split(/ \(|,/)[0];
  return `Apex HR is an independent training provider. It is not an approved centre, learning partner or exam provider for ${awardingBody}, and is not affiliated with or endorsed by ${shortName}. Qualification names are trademarks of their owners.`;
}

const ITF_NOTE =
  "Employers covered by the Industrial Training Fund Act contribute to the Industrial Training Fund (ITF), and may be able to reclaim part of that contribution against qualifying staff training. ITF rules change, so check the current position, and whether a programme qualifies, before relying on it.";

const corporateApproach: TrainingPoint[] = [
  {
    title: "Assess",
    detail:
      "A short training needs assessment with the managers involved: what people do today, where performance falls short and what the business needs next.",
  },
  {
    title: "Design",
    detail:
      "A programme built around your roles, your policies and real situations your teams face, rather than a generic course pack.",
  },
  {
    title: "Deliver",
    detail:
      "Sessions run in a format agreed with you: at your premises, at a venue you choose, online, or a mix. Group size and timing are set around operations.",
  },
  {
    title: "Review",
    detail:
      "A follow-up on what has changed in practice, with recommendations for the next stage of development where they are useful.",
  },
];

const examApproach: TrainingPoint[] = [
  {
    title: "Check where you are",
    detail:
      "We start with your background, any exemptions or credits you may hold, and the level or papers you are aiming for.",
  },
  {
    title: "Agree a study plan",
    detail:
      "A realistic plan around your work and exam dates, with the class format and pace agreed before you start.",
  },
  {
    title: "Prepare with a tutor",
    detail:
      "Structured preparation on the syllabus areas you need, with time spent on exam technique as well as content.",
  },
  {
    title: "Book and sit your exam",
    detail:
      "You register and book your exam directly with the awarding body. We explain the steps so nothing is missed.",
  },
];

const courseApproach: TrainingPoint[] = [
  {
    title: "Check the fit",
    detail: "A short conversation about your role, your experience and what you want to be able to do after the course.",
  },
  {
    title: "Agree the format",
    detail: "We confirm the format, schedule and what's included before you commit.",
  },
  {
    title: "Learn by doing",
    detail: "Sessions are built around exercises, templates and realistic project or business scenarios.",
  },
  {
    title: "Use it at work",
    detail: "The course ends with a plan for applying what you learned in your current or next role.",
  },
];

export const trainingHubContent: TrainingHubContent[] = [
  {
    id: "all",
    metaTitle: "Training in Nigeria: Corporate Training & Exam Preparation",
    metaDescription:
      "Corporate training for organisations and professional exam preparation for individuals in Nigeria, from Apex HR. Tell us what you need and we'll recommend a programme.",
    h1: "Training in Nigeria for organisations and professionals",
    heroSummary:
      "Apex HR runs practical training for Nigerian employers and exam preparation for professionals working towards international qualifications. Start with the route that fits you.",
    primaryKeyword: "training in Nigeria",
    intro: [
      "Organisations come to Apex HR when a team needs new skills: managers who have been promoted without support, HR responsibilities spread across line managers, projects that keep slipping, or reporting that still lives in spreadsheets nobody trusts.",
      "Professionals come to us for structured preparation towards qualifications such as SHRM, ACCA, CIMA, PMP, PRINCE2, CAPM and IIBA's business analysis certifications, and for practical project management and business analysis courses. We prepare you for the exam; the qualification itself is awarded by its own professional body.",
    ],
    points: [
      {
        title: "Corporate training",
        detail: "Programmes designed around your teams, delivered in-house, at a venue or online.",
      },
      {
        title: "Exam preparation",
        detail: "Tutor-led preparation for international professional qualifications, planned around your work.",
      },
      {
        title: "Joined up with HR support",
        detail: "Training sits alongside Apex HR's HR, recruitment and advisory services when a wider need comes up.",
      },
    ],
    faqs: [
      {
        id: "ng-training-who",
        question: "Who is Apex HR training for?",
        answer:
          "Two groups: organisations in Nigeria that want to develop their managers and staff, and individual professionals preparing for international qualification exams.",
      },
      {
        id: "ng-training-awarding",
        question: "Does Apex HR award qualifications?",
        answer:
          "No. Apex HR prepares candidates for exams set by bodies such as SHRM, ACCA, CIMA, PMI, PeopleCert and IIBA. Those bodies set the rules, run the exams and award the qualifications.",
      },
      {
        id: "ng-training-where",
        question: "Where does training take place?",
        answer:
          "Corporate programmes can run at your premises, at a venue you choose or online. For exam preparation, we confirm the available formats when you enquire.",
      },
      {
        id: "ng-training-fees",
        question: "How much does training cost?",
        answer:
          "Fees depend on the programme, group size and format. Send an enquiry and we'll come back with options and a quote.",
      },
    ],
  },
  {
    id: "corporate",
    metaTitle: "Corporate Training in Nigeria | Staff & Leadership Training",
    metaDescription:
      "In-house and online corporate training for organisations in Nigeria: leadership, HR, project management, compliance, digital and soft skills. Request a training proposal.",
    h1: "Corporate training for organisations in Nigeria",
    heroSummary:
      "Practical programmes for managers and teams, designed around your organisation and delivered in-house, at a venue or online.",
    primaryKeyword: "corporate training in Nigeria",
    intro: [
      "Good training starts with the problem, not the course list. Before we propose anything, we look at the roles involved, the gaps managers see every week and what the business needs from those teams over the next year.",
      ITF_NOTE,
    ],
    points: [
      { title: "Built on a needs assessment", detail: "Each programme starts from your teams' real gaps and goals." },
      { title: "Flexible delivery", detail: "In-house, at a venue or online, scheduled around operations." },
      { title: "Measured follow-up", detail: "A review of what has changed, and what to develop next." },
    ],
    faqs: [
      {
        id: "ng-corporate-tailored",
        question: "Can a programme be tailored to our organisation?",
        answer:
          "Yes. Every corporate programme starts with a needs assessment, and examples, exercises and timing are built around your roles and policies.",
      },
      {
        id: "ng-corporate-size",
        question: "What group sizes do you train?",
        answer:
          "Programmes can be run for a single team or across several groups. Tell us how many people are involved and we'll recommend a structure.",
      },
      {
        id: "ng-corporate-itf",
        question: "Can we use our ITF contribution towards training?",
        answer:
          "Possibly. Employers covered by the Industrial Training Fund Act may be able to reclaim part of their contribution against qualifying training. Check the current ITF rules, and whether a programme qualifies, before relying on it.",
      },
      {
        id: "ng-corporate-proposal",
        question: "What happens after we send an enquiry?",
        answer:
          "We arrange a short consultation, agree the scope, then send a written proposal with the programme outline, delivery plan and fees. There's no commitment until you accept it.",
      },
    ],
  },
  {
    id: "professional",
    metaTitle: "Professional Exam Preparation in Nigeria | PMP, CBAP, ACCA & More",
    metaDescription:
      "Tutor-led exam preparation in Nigeria for PMP, PRINCE2, CAPM, CBAP, CCBA, ECBA, ACCA, CIMA and SHRM. Apex HR is independent; awarding bodies run the exams.",
    h1: "Professional exam preparation in Nigeria",
    heroSummary:
      "Structured, tutor-led preparation for international professional exams, planned around your job.",
    primaryKeyword: "professional exam preparation Nigeria",
    intro: [
      "Each qualification below is set and awarded by its own professional body. Apex HR is an independent training provider: we help you prepare, and you register and sit the exam with that body directly.",
      "Not sure which qualification suits your career? Tell us about your role and goals and we'll talk you through the options.",
    ],
    points: [
      { title: "Clear about our role", detail: "Independent preparation, with the exam booked directly with the awarding body." },
      { title: "Planned around work", detail: "A study plan and class format agreed before you start." },
      { title: "Exam technique", detail: "Time spent on how to answer, not only what to know." },
    ],
    faqs: [
      {
        id: "ng-professional-register",
        question: "Do you register me for the exam?",
        answer:
          "No. You register and book your exam with the awarding body yourself, and pay its fees directly. We explain the steps for your qualification.",
      },
      {
        id: "ng-professional-choose",
        question: "Which qualification should I choose?",
        answer:
          "It depends on your field and where you want your career to go: SHRM for HR, ACCA or CIMA for accounting and finance, PMP, PRINCE2 or CAPM for project management, and ECBA, CCBA or CBAP for business analysis. We're happy to talk it through.",
      },
      {
        id: "ng-professional-format",
        question: "Are classes online or in person?",
        answer:
          "We confirm the formats available for each programme when you enquire, so you can choose what works around your job.",
      },
      {
        id: "ng-professional-guarantee",
        question: "Do you guarantee a pass?",
        answer:
          "No provider can. Results depend on your preparation and on the exam itself. We focus on a realistic plan and on exam technique.",
      },
    ],
  },
  {
    id: "project-management",
    metaTitle: "Project Management Training in Nigeria | PMP, PRINCE2, CAPM & Courses",
    metaDescription:
      "Project management training in Nigeria: PMP, PRINCE2 and CAPM exam preparation plus practical, agile and industry courses. Find the right programme for you.",
    h1: "Project management training in Nigeria",
    heroSummary:
      "Exam preparation for PMP, PRINCE2 and CAPM, plus practical, agile and industry-focused courses for people who run projects.",
    primaryKeyword: "project management training Nigeria",
    intro: [
      "Projects drive change in every Nigerian industry, from oil and gas to banking and technology. Employers want people who can plan, deliver and report on them reliably.",
      "Choose exam preparation if you want an international certificate, or a practical course if you want hands-on skills for your role. Many people do both.",
    ],
    points: [
      { title: "Certificates", detail: "Preparation for PMP, PRINCE2 and CAPM, with the exam booked directly with PMI or PeopleCert." },
      { title: "Practical courses", detail: "A hands-on bootcamp and agile delivery training." },
      { title: "Industry focus", detail: "Courses for oil and gas, finance and insurance, and tech." },
    ],
    faqs: [
      {
        id: "ng-pm-hub-start",
        question: "Where should I start in project management?",
        answer:
          "If you are new to projects, CAPM preparation or the practical bootcamp. If you already manage projects, PMP or PRINCE2. We can talk it through.",
      },
      {
        id: "ng-pm-hub-course-vs-exam",
        question: "What is the difference between a course and exam preparation?",
        answer:
          "Exam preparation gets you ready for a certificate set by PMI or PeopleCert. Courses build practical skills and do not include an external exam.",
      },
      {
        id: "ng-pm-hub-industry",
        question: "Do you offer industry-specific project management training?",
        answer: "Yes: for oil and gas, finance and insurance, and tech and start-ups.",
      },
      {
        id: "ng-pm-hub-teams",
        question: "Can organisations book this for their teams?",
        answer: "Yes. See Project Management Training for Teams, or request a training proposal.",
      },
    ],
  },
  {
    id: "business-analysis",
    metaTitle: "Business Analysis Training in Nigeria | ECBA, CCBA, CBAP & Course",
    metaDescription:
      "Business analysis training in Nigeria: ECBA, CCBA and CBAP exam preparation plus a practical requirements and BPMN course. Find the right level for you.",
    h1: "Business analysis training in Nigeria",
    heroSummary:
      "Exam preparation for IIBA's ECBA, CCBA and CBAP certifications, plus a practical course in requirements and process modelling.",
    primaryKeyword: "business analysis training Nigeria",
    intro: [
      "Business analysts connect what a business needs with the solutions it builds or buys. Banks, telecoms firms and technology companies in Nigeria rely on them for almost every change.",
      "IIBA's three certifications match three stages of a career, and the practical course builds the day-to-day skills employers look for.",
    ],
    points: [
      { title: "Three certification levels", detail: "ECBA for newcomers, CCBA with some experience, CBAP for experienced analysts." },
      { title: "Practical skills", detail: "Requirements, user stories and BPMN process modelling." },
      { title: "Clear about our role", detail: "Independent preparation, with the exam booked directly with IIBA." },
    ],
    faqs: [
      {
        id: "ng-ba-hub-level",
        question: "Which business analysis certification should I take?",
        answer:
          "ECBA suits people new to the field, CCBA those with some experience and CBAP experienced analysts. IIBA sets the requirements for each; check its current rules.",
      },
      {
        id: "ng-ba-hub-course",
        question: "Do I need a certificate to work as a business analyst?",
        answer: "Not always. Many employers value practical skills as much as certificates, which is why we offer a practical course as well.",
      },
      {
        id: "ng-ba-hub-switch",
        question: "Can I move into business analysis from another role?",
        answer: "Yes. Many analysts come from operations, customer service, IT support or finance. The practical course and ECBA preparation are good starting points.",
      },
      {
        id: "ng-ba-hub-format",
        question: "Is training online or in person?",
        answer: "We confirm the available formats for each programme when you enquire.",
      },
    ],
  },
];

export const trainingProgrammeContent: TrainingProgrammeContent[] = [
  {
    slug: "leadership-and-management",
    audience: "corporate",
    metaTitle: "Leadership & Management Training in Nigeria | In-House Programmes",
    metaDescription:
      "Leadership and management training for organisations in Nigeria, built around your managers. In-house, at a venue or online. Request a training proposal from Apex HR.",
    h1: "Leadership & Management Training in Nigeria",
    heroSummary:
      "Practical development for new and experienced managers, so they lead teams, handle performance and make decisions with more confidence.",
    primaryKeyword: "leadership training in Nigeria",
    challengeHeading: "When good people become managers without support",
    challenge: [
      "Many managers in growing Nigerian organisations were promoted because they were strong at the job, not because they had been prepared to lead. They are expected to set priorities, give feedback, manage conflict and keep people motivated, often while still doing much of their old role.",
      "The cost shows up in turnover, uneven performance between teams and senior leaders pulled into problems that should have been solved lower down.",
    ],
    whoFor: [
      "First-time and newly promoted managers",
      "Experienced managers who have never had formal development",
      "Supervisors and team leads moving into management",
      "Management teams going through growth or restructuring",
    ],
    covers: [
      { title: "Leading a team", detail: "Setting direction, delegating well and building accountability." },
      { title: "Performance conversations", detail: "Setting expectations, giving feedback and handling underperformance fairly." },
      { title: "Communication and influence", detail: "Running effective meetings and managing up, down and across." },
      { title: "Handling conflict", detail: "Spotting issues early and resolving them before they escalate." },
      { title: "Decision-making", detail: "Weighing options, using data and owning the outcome." },
      { title: "Developing people", detail: "Coaching, building capability and planning for succession." },
    ],
    outcomes: [
      "Managers who hold clearer, fairer performance conversations",
      "Fewer issues escalated to senior leaders",
      "More consistent management practice across teams",
      "A shared language for leadership across the organisation",
    ],
    approach: corporateApproach,
    relatedServiceSlugs: [
      "leadership-and-management-training-firm",
      "performance-management-firm",
      "succession-planning-and-talent-mapping-firm",
    ],
    faqs: [
      {
        id: "ng-leadership-levels",
        question: "Is this for new or experienced managers?",
        answer:
          "Both. The needs assessment shows where your managers are, and the programme is pitched to match, from first-line supervisors to senior management teams.",
      },
      {
        id: "ng-leadership-length",
        question: "How long is a leadership programme?",
        answer:
          "It ranges from a focused workshop to a programme spread over several months. We recommend a structure once we understand your goals and availability.",
      },
      {
        id: "ng-leadership-policies",
        question: "Will the training reflect our own policies?",
        answer:
          "Yes. Where you have performance, disciplinary or leave policies, we build exercises around them so managers practise what they will actually use.",
      },
      {
        id: "ng-leadership-coaching",
        question: "Can you add one-to-one coaching for senior leaders?",
        answer:
          "Yes. Group training can be combined with individual coaching for senior leaders as part of the same engagement.",
      },
    ],
    legalReviewRequired: false,
  },
  {
    slug: "hr-management",
    audience: "corporate",
    metaTitle: "HR Management Training for Managers in Nigeria",
    metaDescription:
      "HR management training for line managers and HR teams in Nigeria: recruitment, performance, discipline, records and Nigerian employment rules. Request a proposal.",
    h1: "HR Management Training for Managers in Nigeria",
    heroSummary:
      "Practical HR skills for line managers and growing HR teams, grounded in how employment works in Nigeria.",
    primaryKeyword: "HR training in Nigeria",
    challengeHeading: "When HR work sits with people who weren't trained for it",
    challenge: [
      "In many organisations, line managers recruit, handle discipline and manage leave and performance with little HR training. Small HR teams cover everything from payroll queries to policy writing.",
      "Without a shared approach, decisions vary from manager to manager, records are incomplete and the organisation is exposed when a dispute reaches the National Industrial Court.",
    ],
    whoFor: [
      "Line managers with day-to-day people responsibilities",
      "New or growing HR teams",
      "Business owners handling HR themselves",
      "Supervisors involved in hiring and discipline",
    ],
    covers: [
      { title: "Fair recruitment", detail: "Job descriptions, structured interviews and consistent selection." },
      { title: "Contracts and onboarding", detail: "Written terms, probation and a good first few months." },
      { title: "Performance and discipline", detail: "Clear standards, fair process and proper documentation." },
      { title: "Leave and absence", detail: "Managing leave, sickness and return to work consistently." },
      { title: "Employee records and data", detail: "Keeping records accurately and handling personal data with care." },
      { title: "The Nigerian framework", detail: "Where the Labour Act, pensions and data protection rules affect managers." },
    ],
    outcomes: [
      "More consistent people decisions across managers",
      "Better records to support fair and defensible decisions",
      "Fewer disputes caused by poorly handled processes",
      "Managers who know when to involve HR or a legal adviser",
    ],
    approach: corporateApproach,
    relatedServiceSlugs: [
      "employee-handbooks-and-hr-policies-firm",
      "hr-compliance-audit-firm",
      "retained-hr-services-firm",
    ],
    faqs: [
      {
        id: "ng-hr-legal",
        question: "Does this training cover Nigerian employment law?",
        answer:
          "It covers where rules such as the Labour Act, the Pension Reform Act 2014 and the Nigeria Data Protection Act 2023 affect everyday management. It is practical guidance, not legal advice; specific cases should go to a qualified Nigerian lawyer.",
      },
      {
        id: "ng-hr-policies",
        question: "Can you train our managers on our own HR policies?",
        answer:
          "Yes. If you have a handbook or policies, we build the training around them. If you don't, we can help you write them as a separate piece of work.",
      },
      {
        id: "ng-hr-team",
        question: "Is this suitable for an HR team as well as managers?",
        answer:
          "Yes. We adjust depth and focus for HR practitioners, who may need more on process design and record-keeping than line managers do.",
      },
      {
        id: "ng-hr-cipd",
        question: "Is this a CIPD qualification?",
        answer:
          "No. This is practical, in-house training and does not lead to a CIPD or other formal qualification.",
      },
    ],
    legalReviewRequired: true,
  },
  {
    slug: "project-management",
    audience: "corporate",
    metaTitle: "Project Management Training for Teams in Nigeria | In-House",
    metaDescription:
      "In-house project management training for teams in Nigeria: planning, risk, stakeholders and delivery. Practical, built around your projects. Request a proposal.",
    h1: "Project Management Training for Teams in Nigeria",
    heroSummary:
      "Practical project skills for teams that deliver projects alongside their day jobs, built around the work they actually do.",
    primaryKeyword: "project management training in Nigeria",
    challengeHeading: "When projects depend on goodwill instead of method",
    challenge: [
      "Projects in many organisations are run by capable people with no shared method. Scope grows, deadlines move, risks are spotted late and nobody is sure who decides what.",
      "A common, practical approach helps teams plan properly, report honestly and finish what they start, without turning every project into paperwork.",
    ],
    whoFor: [
      "Staff who run projects alongside their main role",
      "New project and programme coordinators",
      "Department heads who sponsor projects",
      "Teams in construction, engineering, technology, finance and operations",
    ],
    covers: [
      { title: "Starting well", detail: "Defining objectives, scope and what success looks like." },
      { title: "Planning", detail: "Breaking work down, estimating and building a realistic schedule." },
      { title: "Risks and issues", detail: "Finding risks early and deciding what to do about them." },
      { title: "Stakeholders", detail: "Keeping sponsors and users informed and involved." },
      { title: "Tracking and reporting", detail: "Simple, honest progress reporting that supports decisions." },
      { title: "Closing and learning", detail: "Handing over, closing properly and capturing lessons." },
    ],
    outcomes: [
      "A shared project method across teams",
      "Earlier warning when projects drift",
      "Clearer roles between sponsors, managers and teams",
      "More projects finished on time and in scope",
    ],
    approach: corporateApproach,
    relatedServiceSlugs: [
      "change-management-firm",
      "organisation-design-firm",
      "learning-strategy-and-capability-development-firm",
    ],
    faqs: [
      {
        id: "ng-pm-cert",
        question: "Does this lead to a PMP or PRINCE2 certificate?",
        answer:
          "No. This is practical in-house training. Individuals who want a formal certificate can look at our separate PMP and PRINCE2 exam preparation.",
      },
      {
        id: "ng-pm-method",
        question: "Which project method do you teach?",
        answer:
          "We teach widely used good practice and adapt it to how your organisation already works, rather than imposing a single branded method.",
      },
      {
        id: "ng-pm-projects",
        question: "Can the training use our real projects?",
        answer:
          "Yes. Working on live or recent projects is usually the most useful part of the programme.",
      },
      {
        id: "ng-pm-tools",
        question: "Do you train on project management software?",
        answer:
          "We can include the tools your teams already use. Tell us what you have when you enquire.",
      },
    ],
    legalReviewRequired: false,
  },
  {
    slug: "excel-and-power-bi",
    audience: "corporate",
    metaTitle: "Excel & Power BI Training for Teams in Nigeria",
    metaDescription:
      "Excel and Power BI training for teams in Nigeria: cleaner data, reliable reports and dashboards managers trust. In-house or online. Request a training proposal.",
    h1: "Excel & Power BI Training for Teams in Nigeria",
    heroSummary:
      "Hands-on data skills for teams that report, analyse and plan, from dependable spreadsheets to Power BI dashboards.",
    primaryKeyword: "Power BI training in Nigeria",
    challengeHeading: "When reporting takes days and nobody trusts the numbers",
    challenge: [
      "Finance, HR, sales and operations teams often rebuild the same reports by hand each month, copying data between spreadsheets that break when one cell changes.",
      "Better Excel habits and well-built Power BI reports free up time and give managers figures they can rely on.",
    ],
    whoFor: [
      "Finance, HR, sales and operations teams",
      "Analysts and officers who prepare management reports",
      "Managers who need to read and question dashboards",
      "Teams moving from spreadsheets to Power BI",
    ],
    covers: [
      { title: "Clean, structured data", detail: "Setting data up so it can be analysed and reused." },
      { title: "Core Excel skills", detail: "Formulas, lookups, tables and PivotTables used properly." },
      { title: "Reliable workbooks", detail: "Checks and structure that stop errors spreading." },
      { title: "Power BI basics", detail: "Connecting data, building a model and your first report." },
      { title: "Dashboards that inform", detail: "Choosing measures and visuals that support decisions." },
      { title: "Sharing and governance", detail: "Publishing reports and keeping access appropriate." },
    ],
    outcomes: [
      "Less time spent rebuilding reports by hand",
      "Fewer spreadsheet errors reaching management",
      "Dashboards managers actually use",
      "Teams able to answer more of their own questions from data",
    ],
    approach: corporateApproach,
    relatedServiceSlugs: [
      "people-analytics-and-hr-dashboards-firm",
      "digital-hr-transformation-firm",
      "learning-strategy-and-capability-development-firm",
    ],
    faqs: [
      {
        id: "ng-data-levels",
        question: "Can you train mixed ability groups?",
        answer:
          "We assess skill levels first and usually split groups so beginners and advanced users both get value.",
      },
      {
        id: "ng-data-own",
        question: "Can we use our own data?",
        answer:
          "Yes, where it's appropriate. Using your own reports makes the training more useful. If data is sensitive, we can work with anonymised or sample versions.",
      },
      {
        id: "ng-data-licence",
        question: "Do staff need Power BI licences?",
        answer:
          "Staff need access to Power BI for hands-on practice. We'll confirm what's needed for your setup before training starts.",
      },
      {
        id: "ng-data-cert",
        question: "Is this a Microsoft certification course?",
        answer:
          "No. This is practical workplace training and is not a Microsoft certification or exam preparation course.",
      },
    ],
    legalReviewRequired: false,
  },
  {
    slug: "shrm-exam-preparation",
    audience: "professional",
    metaTitle: "SHRM Exam Preparation in Nigeria | SHRM-CP & SHRM-SCP",
    metaDescription:
      "Tutor-led SHRM-CP and SHRM-SCP exam preparation in Nigeria. Apex HR is an independent provider, not affiliated with SHRM. Enquire about the next intake.",
    h1: "SHRM Certification Exam Preparation in Nigeria",
    heroSummary:
      "Structured preparation for the SHRM-CP and SHRM-SCP exams, planned around your HR role.",
    primaryKeyword: "SHRM certification Nigeria",
    challengeHeading: "An international HR credential, prepared for properly",
    challenge: [
      "SHRM certification is recognised by employers well beyond the United States, and many HR professionals in Nigeria use it to show their knowledge against an international standard.",
      "The exams test judgement in realistic HR situations as well as knowledge, so preparation needs to cover both.",
    ],
    whoFor: [
      "HR officers and generalists building their careers",
      "HR managers looking for an international credential",
      "Senior HR professionals considering SHRM-SCP",
      "Professionals moving into HR from other functions",
    ],
    covers: [
      { title: "The SHRM framework", detail: "How SHRM organises HR knowledge and behavioural competencies." },
      { title: "People and organisation", detail: "Talent, employee relations, structure and workforce planning." },
      { title: "Workplace and strategy", detail: "HR strategy, risk and working across different markets." },
      { title: "Situational judgement", detail: "Practising scenario-based questions and how to approach them." },
    ],
    outcomes: [
      "A clear understanding of what the exam tests",
      "A study plan that fits around work",
      "Confidence with scenario-based questions",
    ],
    approach: examApproach,
    exam: {
      awardingBody: "SHRM (the Society for Human Resource Management)",
      structure:
        "SHRM offers two certifications: SHRM-CP for HR professionals in operational roles and SHRM-SCP for senior and strategic roles. Eligibility depends on your HR experience and education.",
      registration:
        "You apply, pay exam fees and book your exam with SHRM directly, including choosing a testing option.",
      checkCurrentRules: "Check SHRM's website for current eligibility, fees, exam windows and testing options.",
    },
    relatedServiceSlugs: [],
    faqs: [
      {
        id: "ng-shrm-which",
        question: "Should I take SHRM-CP or SHRM-SCP?",
        answer:
          "SHRM-CP suits HR professionals in operational roles; SHRM-SCP suits those in senior or strategic roles. SHRM sets eligibility for each, so check its current rules. We can talk through which fits your experience.",
      },
      {
        id: "ng-shrm-register",
        question: "Do you book my SHRM exam?",
        answer: "No. You apply and book with SHRM directly. We explain the process.",
      },
      {
        id: "ng-shrm-affiliation",
        question: "Is Apex HR an approved SHRM provider?",
        answer:
          "No. Apex HR is an independent training provider and is not affiliated with or endorsed by SHRM.",
      },
      {
        id: "ng-shrm-materials",
        question: "Which study materials do I need?",
        answer:
          "We'll confirm the recommended materials for your exam window when you enquire, as they can change from one year to the next.",
      },
    ],
    legalReviewRequired: false,
  },
  {
    slug: "acca-exam-preparation",
    audience: "professional",
    metaTitle: "ACCA Exam Preparation in Nigeria | ACCA Tuition",
    metaDescription:
      "ACCA exam preparation and tuition in Nigeria, planned around your job. Apex HR is an independent provider, not affiliated with ACCA. Enquire about the papers you need.",
    h1: "ACCA Exam Preparation in Nigeria",
    heroSummary:
      "Tutor-led preparation for ACCA exams, with a study plan built around the papers you are taking next.",
    primaryKeyword: "ACCA tuition Nigeria",
    challengeHeading: "A long qualification, taken one paper at a time",
    challenge: [
      "ACCA is a respected global accounting qualification, but it is long, and most students study while working. Momentum is easy to lose between exam sittings.",
      "Good preparation means a realistic plan for each paper and plenty of practice with the style of question the exam uses.",
    ],
    whoFor: [
      "Accounting and finance graduates",
      "Finance staff working towards a professional qualification",
      "Students returning after a break between papers",
      "Professionals moving into finance roles",
    ],
    covers: [
      { title: "Paper-by-paper planning", detail: "A plan for the specific papers you are taking next." },
      { title: "Core technical content", detail: "The syllabus areas for your papers, in a structured order." },
      { title: "Exam technique", detail: "Reading requirements, managing time and presenting answers." },
      { title: "Question practice", detail: "Working through exam-style questions and reviewing your approach." },
    ],
    outcomes: [
      "A clear plan for your next sitting",
      "Better use of limited study time",
      "Stronger exam technique",
    ],
    approach: examApproach,
    exam: {
      awardingBody: "ACCA (the Association of Chartered Certified Accountants)",
      structure:
        "The ACCA Qualification is taken in levels, from Applied Knowledge and Applied Skills to Strategic Professional, alongside an ethics module and a practical experience requirement. Exemptions may apply depending on your earlier studies.",
      registration: "You register as an ACCA student, enter for exams and pay exam fees with ACCA directly.",
      checkCurrentRules: "Check ACCA's website for current syllabuses, exemptions, exam sessions and fees.",
    },
    relatedServiceSlugs: [],
    faqs: [
      {
        id: "ng-acca-papers",
        question: "Which ACCA papers do you prepare for?",
        answer:
          "Tell us which papers you are taking next and we'll confirm what we can offer for them when you enquire.",
      },
      {
        id: "ng-acca-exemptions",
        question: "Will I get exemptions from some papers?",
        answer:
          "Exemptions are decided by ACCA based on your earlier qualifications. Check them with ACCA when you register.",
      },
      {
        id: "ng-acca-affiliation",
        question: "Is Apex HR an ACCA Approved Learning Partner?",
        answer:
          "No. Apex HR is an independent training provider and is not affiliated with or endorsed by ACCA.",
      },
      {
        id: "ng-acca-work",
        question: "Can I study while working full-time?",
        answer: "Yes. Most ACCA students do. We agree a study plan and class format around your job before you start.",
      },
    ],
    legalReviewRequired: false,
  },
  {
    slug: "cima-exam-preparation",
    audience: "professional",
    metaTitle: "CIMA Exam Preparation in Nigeria | Management Accounting",
    metaDescription:
      "CIMA exam preparation in Nigeria for objective tests and case study exams. Apex HR is an independent provider, not affiliated with CIMA. Enquire about your level.",
    h1: "CIMA Exam Preparation in Nigeria",
    heroSummary:
      "Preparation for CIMA's objective tests and case study exams, for finance professionals heading into business-facing roles.",
    primaryKeyword: "CIMA training Nigeria",
    challengeHeading: "Management accounting for people who want to shape decisions",
    challenge: [
      "CIMA focuses on management accounting: using financial information to plan, control and make business decisions. It suits finance professionals who want to work closely with the business, not only report on it.",
      "Its case study exams reward applying knowledge to a realistic business scenario, which needs a different kind of preparation from objective tests.",
    ],
    whoFor: [
      "Finance professionals in business-facing roles",
      "Accountants moving towards management accounting",
      "Graduates starting a finance career in industry",
      "Managers who want stronger financial skills",
    ],
    covers: [
      { title: "Level planning", detail: "A plan for the level and exams you are taking next." },
      { title: "Objective test preparation", detail: "Covering the syllabus and practising the question style." },
      { title: "Case study preparation", detail: "Working with a business scenario and answering under time pressure." },
      { title: "Business application", detail: "Linking technical content to real decisions." },
    ],
    outcomes: [
      "A clear plan for your next exams",
      "Confidence with the case study format",
      "Stronger links between technical content and business decisions",
    ],
    approach: examApproach,
    exam: {
      awardingBody: "CIMA (the Chartered Institute of Management Accountants)",
      structure:
        "The CIMA Professional Qualification is taken in levels, each assessed through objective tests and a case study exam. Entry routes and exemptions depend on your earlier studies.",
      registration: "You register with CIMA, book exams and pay exam fees directly.",
      checkCurrentRules: "Check CIMA's website for the current syllabus, entry routes, exemptions and exam windows.",
    },
    relatedServiceSlugs: [],
    faqs: [
      {
        id: "ng-cima-vs-acca",
        question: "Should I choose CIMA or ACCA?",
        answer:
          "CIMA focuses on management accounting in business; ACCA is broader and includes audit and financial reporting. Your choice depends on the career you want. We can talk it through.",
      },
      {
        id: "ng-cima-case",
        question: "Do you prepare for the case study exams?",
        answer: "Yes. Case study preparation is part of the approach. We confirm what's available for your level when you enquire.",
      },
      {
        id: "ng-cima-affiliation",
        question: "Is Apex HR a CIMA-approved provider?",
        answer:
          "No. Apex HR is an independent training provider and is not affiliated with or endorsed by CIMA.",
      },
      {
        id: "ng-cima-register",
        question: "Who books my CIMA exams?",
        answer: "You book them with CIMA directly. We explain the steps.",
      },
    ],
    legalReviewRequired: false,
  },
  {
    slug: "pmp-exam-preparation",
    audience: "professional",
    metaTitle: "PMP Exam Preparation in Nigeria | PMP Certification Training",
    metaDescription:
      "PMP exam preparation in Nigeria for experienced project managers. Apex HR is an independent provider, not affiliated with PMI. Enquire about the next intake.",
    h1: "PMP Exam Preparation in Nigeria",
    heroSummary:
      "Preparation for the Project Management Professional (PMP) exam, for project managers ready to formalise their experience.",
    primaryKeyword: "PMP training Nigeria",
    challengeHeading: "Turning project experience into a recognised credential",
    challenge: [
      "The PMP is one of the most widely recognised project management certifications, and it is aimed at people who already have real project experience.",
      "The exam covers people skills, process and the business environment, across predictive, agile and hybrid ways of working, so preparation has to go beyond memorising terms.",
    ],
    whoFor: [
      "Project managers with several years of project experience",
      "Programme and portfolio staff",
      "Engineers, IT and operations leads who run projects",
      "Professionals moving into formal project roles",
    ],
    covers: [
      { title: "Eligibility and application", detail: "Understanding PMI's requirements and preparing your application." },
      { title: "People", detail: "Leading teams, managing conflict and working with stakeholders." },
      { title: "Process", detail: "Planning, delivery, risk and quality across different approaches." },
      { title: "Business environment", detail: "Compliance, benefits and organisational change." },
      { title: "Exam practice", detail: "Scenario-based questions and time management." },
    ],
    outcomes: [
      "A clear view of PMI's eligibility requirements",
      "A structured study plan",
      "Confidence with situational questions",
    ],
    approach: examApproach,
    exam: {
      awardingBody: "PMI (the Project Management Institute)",
      structure:
        "PMI requires PMP candidates to have project experience and 35 contact hours of project management education, among other conditions. The exam covers people, process and the business environment.",
      registration: "You apply to PMI, pay exam fees and schedule your exam with PMI directly.",
      checkCurrentRules: "Check PMI's website for current eligibility, the exam content outline and fees.",
    },
    relatedServiceSlugs: [],
    faqs: [
      {
        id: "ng-pmp-hours",
        question: "Does this course count towards PMI's 35 contact hours?",
        answer:
          "We'll confirm how many hours a course provides when you enquire. PMI sets the rules on what counts towards the requirement, so check its current guidance before applying.",
      },
      {
        id: "ng-pmp-eligible",
        question: "Am I eligible for the PMP?",
        answer:
          "PMI sets eligibility based on your education and project experience. Check its current requirements; we can help you understand how they apply to you.",
      },
      {
        id: "ng-pmp-affiliation",
        question: "Is Apex HR a PMI Authorized Training Partner?",
        answer:
          "No. Apex HR is an independent training provider and is not affiliated with or endorsed by PMI.",
      },
      {
        id: "ng-pmp-vs-prince2",
        question: "Should I take PMP or PRINCE2?",
        answer:
          "PMP is aimed at experienced project managers and covers a broad body of practice; PRINCE2 is a specific method with Foundation and Practitioner levels. Your sector and employer may favour one. We can help you choose.",
      },
    ],
    legalReviewRequired: false,
  },
  {
    slug: "prince2-exam-preparation",
    audience: "professional",
    metaTitle: "PRINCE2 Exam Preparation in Nigeria | Foundation & Practitioner",
    metaDescription:
      "PRINCE2 Foundation and Practitioner exam preparation in Nigeria. Apex HR is an independent provider, not affiliated with PeopleCert. Enquire about the next intake.",
    h1: "PRINCE2 Exam Preparation in Nigeria",
    heroSummary:
      "Preparation for the PRINCE2 Foundation and Practitioner exams, for professionals who manage or support projects.",
    primaryKeyword: "PRINCE2 training Nigeria",
    challengeHeading: "A structured project method, recognised internationally",
    challenge: [
      "PRINCE2 is a process-based project management method used by organisations around the world, and it is often requested by employers and clients working on structured projects.",
      "Foundation tests your understanding of the method; Practitioner tests whether you can apply it to a scenario, so preparation needs both knowledge and practice.",
    ],
    whoFor: [
      "Project managers and coordinators",
      "Team members working on PRINCE2-run projects",
      "Professionals whose employers or clients use PRINCE2",
      "Anyone starting a formal project management career",
    ],
    covers: [
      { title: "Principles, practices and processes", detail: "The building blocks of the PRINCE2 method." },
      { title: "Tailoring", detail: "Adapting PRINCE2 to the size and type of project." },
      { title: "Applying the method", detail: "Working through a project scenario as the Practitioner exam does." },
      { title: "Exam practice", detail: "Question styles and time management for each level." },
    ],
    outcomes: [
      "A working understanding of the PRINCE2 method",
      "Confidence applying it to a scenario",
      "Clear steps to book your exam",
    ],
    approach: examApproach,
    exam: {
      awardingBody: "PeopleCert, which owns and certifies PRINCE2",
      structure:
        "PRINCE2 is certified at Foundation and Practitioner levels. Practitioner usually requires a Foundation pass or an accepted alternative.",
      registration: "You book your exam with PeopleCert directly and pay its exam fees.",
      checkCurrentRules: "Check PeopleCert's website for the current edition, prerequisites, exam format and fees.",
    },
    relatedServiceSlugs: [],
    faqs: [
      {
        id: "ng-prince2-levels",
        question: "Should I start with Foundation or Practitioner?",
        answer:
          "Most people start with Foundation. Practitioner usually requires Foundation or an accepted alternative; check PeopleCert's current prerequisites.",
      },
      {
        id: "ng-prince2-affiliation",
        question: "Is Apex HR an accredited PRINCE2 training organisation?",
        answer:
          "No. Apex HR is an independent training provider and is not affiliated with or endorsed by PeopleCert.",
      },
      {
        id: "ng-prince2-book",
        question: "Who books my PRINCE2 exam?",
        answer: "You book it with PeopleCert directly. We explain the steps.",
      },
      {
        id: "ng-prince2-edition",
        question: "Which edition of PRINCE2 do you prepare for?",
        answer: "We prepare for the edition currently examined by PeopleCert, and confirm this when you enquire.",
      },
    ],
    legalReviewRequired: false,
  },
  {
    slug: "capm-exam-preparation",
    audience: "professional",
    metaTitle: "CAPM Exam Preparation in Nigeria | Entry-Level Project Management",
    metaDescription:
      "CAPM exam preparation in Nigeria for people starting a project management career. Apex HR is an independent provider, not affiliated with PMI. Enquire today.",
    h1: "CAPM Exam Preparation in Nigeria",
    heroSummary:
      "Preparation for the Certified Associate in Project Management (CAPM) exam, the entry-level step before PMP.",
    primaryKeyword: "CAPM certification Nigeria",
    challengeHeading: "A recognised first step into project management",
    challenge: [
      "Many people who want a project career in Nigeria do not yet have the project experience PMP asks for. CAPM is PMI's entry-level certification, designed for exactly that stage.",
      "It tests your grasp of project management fundamentals, agile and business analysis basics, so preparation focuses on building a clear foundation rather than memorising terms.",
    ],
    whoFor: [
      "Graduates starting a project career",
      "Project coordinators and assistants",
      "Professionals moving into project roles",
      "Team members who want a recognised foundation before PMP",
    ],
    covers: [
      { title: "Project fundamentals", detail: "Life cycles, roles, scope, schedule, cost and risk basics." },
      { title: "Predictive and agile approaches", detail: "When each fits and how hybrid delivery works." },
      { title: "Business analysis basics", detail: "Gathering and managing requirements." },
      { title: "Exam practice", detail: "Question styles and time management." },
    ],
    outcomes: [
      "A clear understanding of project management fundamentals",
      "A realistic study plan for the CAPM exam",
      "A foundation to build on towards PMP later",
    ],
    approach: examApproach,
    exam: {
      awardingBody: "PMI (the Project Management Institute)",
      structure:
        "CAPM is PMI's entry-level project management certification. PMI sets the education and project management education it requires before you can apply.",
      registration: "You apply to PMI, pay exam fees and schedule your exam with PMI directly.",
      checkCurrentRules: "Check PMI's website for current eligibility, the exam content outline and fees.",
    },
    relatedServiceSlugs: [],
    faqs: [
      {
        id: "ng-capm-vs-pmp",
        question: "Should I take CAPM or PMP?",
        answer:
          "CAPM suits people at the start of a project career; PMP is for experienced project managers. PMI sets the eligibility for each, so check its current rules. We can help you decide.",
      },
      {
        id: "ng-capm-experience",
        question: "Do I need project experience for CAPM?",
        answer: "PMI does not ask for the project experience PMP needs, but it does set education requirements. Check PMI's current eligibility before applying.",
      },
      {
        id: "ng-capm-affiliation",
        question: "Is Apex HR a PMI Authorized Training Partner?",
        answer: "No. Apex HR is an independent training provider and is not affiliated with or endorsed by PMI.",
      },
      {
        id: "ng-capm-register",
        question: "Who books my CAPM exam?",
        answer: "You apply and book with PMI directly. We explain the steps.",
      },
    ],
    legalReviewRequired: false,
  },
  {
    slug: "ecba-exam-preparation",
    audience: "professional",
    metaTitle: "ECBA Exam Preparation in Nigeria | Entry-Level Business Analysis",
    metaDescription:
      "ECBA exam preparation in Nigeria for people starting in business analysis. Apex HR is an independent provider, not affiliated with IIBA. Enquire today.",
    h1: "ECBA Exam Preparation in Nigeria",
    heroSummary:
      "Preparation for IIBA's Entry Certificate in Business Analysis (ECBA), the first step into a business analysis career.",
    primaryKeyword: "ECBA training Nigeria",
    challengeHeading: "A structured way into business analysis",
    challenge: [
      "Business analysts help banks, telecoms firms and technology companies turn business needs into workable solutions. Many people move into the role from operations, customer service or IT support.",
      "ECBA shows you understand the core of business analysis practice, and preparing for it gives you a working vocabulary for your first analyst role.",
    ],
    whoFor: [
      "Graduates interested in business analysis",
      "Professionals moving into analyst roles",
      "Product, operations and IT staff who work with analysts",
      "Anyone planning a path towards CCBA or CBAP",
    ],
    covers: [
      { title: "Business analysis foundations", detail: "The analyst's role, key concepts and the core knowledge areas." },
      { title: "Requirements", detail: "Eliciting, analysing and managing requirements." },
      { title: "Techniques", detail: "Common techniques such as process modelling and user stories." },
      { title: "Exam practice", detail: "Question styles and time management." },
    ],
    outcomes: [
      "A clear grasp of business analysis fundamentals",
      "A study plan for the ECBA exam",
      "A foundation for later IIBA levels",
    ],
    approach: examApproach,
    exam: {
      awardingBody: "IIBA (the International Institute of Business Analysis)",
      structure:
        "ECBA is IIBA's entry-level business analysis certification. IIBA sets the professional development it requires before you can sit the exam.",
      registration: "You apply to IIBA, pay exam fees and book your exam with IIBA directly.",
      checkCurrentRules: "Check IIBA's website for current eligibility, the exam format and fees.",
    },
    relatedServiceSlugs: [],
    faqs: [
      {
        id: "ng-ecba-levels",
        question: "Which IIBA level is right for me?",
        answer:
          "ECBA suits people new to business analysis, CCBA those with some experience and CBAP experienced analysts. IIBA sets the requirements for each level, so check its current rules.",
      },
      {
        id: "ng-ecba-experience",
        question: "Do I need business analysis experience for ECBA?",
        answer: "ECBA is designed for people new to the field. IIBA sets its professional development requirements; check them before applying.",
      },
      {
        id: "ng-ecba-affiliation",
        question: "Is Apex HR an IIBA Endorsed Education Provider?",
        answer: "No. Apex HR is an independent training provider and is not affiliated with or endorsed by IIBA.",
      },
      {
        id: "ng-ecba-register",
        question: "Who books my ECBA exam?",
        answer: "You apply and book with IIBA directly. We explain the steps.",
      },
    ],
    legalReviewRequired: false,
  },
  {
    slug: "ccba-exam-preparation",
    audience: "professional",
    metaTitle: "CCBA Exam Preparation in Nigeria | Business Analysis Certification",
    metaDescription:
      "CCBA exam preparation in Nigeria for business analysts with some experience. Apex HR is an independent provider, not affiliated with IIBA. Enquire today.",
    h1: "CCBA Exam Preparation in Nigeria",
    heroSummary:
      "Preparation for IIBA's Certification of Capability in Business Analysis (CCBA), for analysts building on their experience.",
    primaryKeyword: "CCBA certification Nigeria",
    challengeHeading: "Turning business analysis experience into a credential",
    challenge: [
      "Once you have worked as an analyst for a while, CCBA is a way to show employers your capability against an international standard.",
      "Its questions are built around realistic scenarios, so preparation means connecting what you already do at work to IIBA's framework.",
    ],
    whoFor: [
      "Business analysts with some years of experience",
      "Systems, product and process analysts",
      "Project team members who carry out analysis work",
      "Analysts planning a path towards CBAP",
    ],
    covers: [
      { title: "The BABOK framework", detail: "IIBA's knowledge areas and how they fit together." },
      { title: "Applying techniques", detail: "Choosing the right technique for a situation." },
      { title: "Scenario questions", detail: "Working through case-style questions." },
      { title: "Exam practice", detail: "Time management and question styles." },
    ],
    outcomes: [
      "A structured view of your own experience against IIBA's framework",
      "A study plan for the CCBA exam",
      "Confidence with scenario questions",
    ],
    approach: examApproach,
    exam: {
      awardingBody: "IIBA (the International Institute of Business Analysis)",
      structure:
        "CCBA is IIBA's certification for analysts with some business analysis experience. IIBA sets the work experience and professional development it requires.",
      registration: "You apply to IIBA, pay exam fees and book your exam with IIBA directly.",
      checkCurrentRules: "Check IIBA's website for current eligibility, the exam format and fees.",
    },
    relatedServiceSlugs: [],
    faqs: [
      {
        id: "ng-ccba-eligible",
        question: "Am I eligible for CCBA?",
        answer: "IIBA sets eligibility based on your business analysis work experience and professional development. Check its current rules; we can help you understand how they apply to you.",
      },
      {
        id: "ng-ccba-vs-cbap",
        question: "Should I take CCBA or go straight to CBAP?",
        answer: "It depends on how much business analysis experience you have. CBAP is aimed at experienced analysts. We can talk it through.",
      },
      {
        id: "ng-ccba-affiliation",
        question: "Is Apex HR an IIBA Endorsed Education Provider?",
        answer: "No. Apex HR is an independent training provider and is not affiliated with or endorsed by IIBA.",
      },
      {
        id: "ng-ccba-register",
        question: "Who books my CCBA exam?",
        answer: "You apply and book with IIBA directly. We explain the steps.",
      },
    ],
    legalReviewRequired: false,
  },
  {
    slug: "cbap-exam-preparation",
    audience: "professional",
    metaTitle: "CBAP Exam Preparation in Nigeria | Senior Business Analysis",
    metaDescription:
      "CBAP exam preparation in Nigeria for experienced business analysts. Apex HR is an independent provider, not affiliated with IIBA. Enquire about the next intake.",
    h1: "CBAP Exam Preparation in Nigeria",
    heroSummary:
      "Preparation for IIBA's Certified Business Analysis Professional (CBAP) exam, for experienced analysts.",
    primaryKeyword: "CBAP certification training Nigeria",
    challengeHeading: "A senior credential for experienced analysts",
    challenge: [
      "CBAP is aimed at business analysts with substantial experience who lead analysis work and shape solutions.",
      "The exam relies heavily on case-based questions, so preparation focuses on judgement across complex situations, not only knowledge of the framework.",
    ],
    whoFor: [
      "Senior and lead business analysts",
      "Analysts moving into business architecture or product roles",
      "Consultants who lead requirements work",
      "Experienced analysts wanting an international credential",
    ],
    covers: [
      { title: "The BABOK framework in depth", detail: "Every knowledge area and its techniques." },
      { title: "Case-based questions", detail: "Reading long scenarios and choosing the best response." },
      { title: "Eligibility and application", detail: "Understanding IIBA's requirements and preparing your application." },
      { title: "Exam practice", detail: "Time management for a long exam." },
    ],
    outcomes: [
      "A clear view of IIBA's eligibility requirements",
      "A structured study plan",
      "Confidence with case-based questions",
    ],
    approach: examApproach,
    exam: {
      awardingBody: "IIBA (the International Institute of Business Analysis)",
      structure:
        "CBAP is IIBA's certification for experienced business analysts. IIBA sets substantial work experience and professional development requirements.",
      registration: "You apply to IIBA, pay exam fees and book your exam with IIBA directly.",
      checkCurrentRules: "Check IIBA's website for current eligibility, the exam format and fees.",
    },
    relatedServiceSlugs: [],
    faqs: [
      {
        id: "ng-cbap-eligible",
        question: "Am I eligible for CBAP?",
        answer: "IIBA sets eligibility based on your business analysis work experience and professional development. Check its current rules; we can help you understand how they apply to you.",
      },
      {
        id: "ng-cbap-application",
        question: "Can you help with the CBAP application?",
        answer: "Yes. We help you understand what IIBA asks for and how to document your experience. IIBA decides on every application.",
      },
      {
        id: "ng-cbap-affiliation",
        question: "Is Apex HR an IIBA Endorsed Education Provider?",
        answer: "No. Apex HR is an independent training provider and is not affiliated with or endorsed by IIBA.",
      },
      {
        id: "ng-cbap-register",
        question: "Who books my CBAP exam?",
        answer: "You apply and book with IIBA directly. We explain the steps.",
      },
    ],
    legalReviewRequired: false,
  },
  {
    slug: "practical-project-management-bootcamp",
    audience: "professional",
    metaTitle: "Practical Project Management Bootcamp in Nigeria | Hands-On Course",
    metaDescription:
      "A hands-on project management bootcamp in Nigeria: plan, run and report on real projects with practical tools and templates. Enquire about the next intake.",
    h1: "Practical Project Management Bootcamp in Nigeria",
    heroSummary:
      "A hands-on course for people who want to run projects confidently at work, built around real tools and realistic projects rather than exam theory.",
    primaryKeyword: "practical project management course Nigeria",
    challengeHeading: "Project skills employers can see you use",
    challenge: [
      "A certificate shows what you know; employers also want to see that you can plan a project, keep it on track and report honestly when it slips.",
      "This bootcamp focuses on doing the work: building plans, managing risks and stakeholders, and producing the documents real projects need.",
    ],
    whoFor: [
      "People moving into project roles",
      "Coordinators and officers who already run projects informally",
      "Professionals preparing for PMP or PRINCE2 who want practical experience",
      "Team leads asked to deliver projects alongside their main job",
    ],
    covers: [
      { title: "Starting a project", detail: "Charters, scope and success measures." },
      { title: "Planning and scheduling", detail: "Work breakdown, estimates and schedules in common tools." },
      { title: "Risks and issues", detail: "Risk registers, issue logs and escalation." },
      { title: "Stakeholders and reporting", detail: "Status reports and stakeholder updates people read." },
      { title: "Tools", detail: "Templates and the project software teams commonly use." },
      { title: "Closing well", detail: "Handover, lessons learned and closure." },
    ],
    outcomes: [
      "A set of project templates you can reuse at work",
      "Practice planning and running a realistic project",
      "Confidence explaining your project approach in interviews",
    ],
    approach: courseApproach,
    relatedServiceSlugs: [],
    faqs: [
      {
        id: "ng-bootcamp-certificate",
        question: "Does the bootcamp lead to a PMP or PRINCE2 qualification?",
        answer:
          "No. It builds practical skills. If you want a formal certificate, see our PMP, PRINCE2 or CAPM exam preparation.",
      },
      {
        id: "ng-bootcamp-experience",
        question: "Do I need project experience first?",
        answer: "No. The bootcamp suits beginners and people who already run projects informally.",
      },
      {
        id: "ng-bootcamp-format",
        question: "Is it online or in person?",
        answer: "We confirm the available formats and schedule when you enquire.",
      },
      {
        id: "ng-bootcamp-tools",
        question: "Which tools does it use?",
        answer: "Common planning and tracking tools, plus templates you keep. We confirm the current tool list when you enquire.",
      },
    ],
    legalReviewRequired: false,
  },
  {
    slug: "agile-project-management",
    audience: "professional",
    metaTitle: "Agile Project Management Training in Nigeria | Scrum & Hybrid",
    metaDescription:
      "Agile project management training in Nigeria: Scrum, Kanban and hybrid delivery in practice, for project and product teams. Enquire about the next intake.",
    h1: "Agile Project Management Training in Nigeria",
    heroSummary:
      "Practical training in agile and hybrid delivery for project managers, product teams and anyone working in iterative projects.",
    primaryKeyword: "agile project management training Nigeria",
    challengeHeading: "Agile that works in a real organisation",
    challenge: [
      "Banks, telecoms firms and technology companies in Nigeria increasingly run projects in sprints, but many teams adopt the ceremonies without the underlying way of working.",
      "This course covers how agile delivery actually works, when a hybrid approach fits better, and how to report progress to leaders who expect traditional plans.",
    ],
    whoFor: [
      "Project managers moving from traditional to agile delivery",
      "Product owners and team leads",
      "Business analysts working in agile teams",
      "Managers overseeing agile projects",
    ],
    covers: [
      { title: "Agile principles", detail: "What agile is for, and what it is not." },
      { title: "Scrum and Kanban", detail: "Roles, events and boards in practice." },
      { title: "Backlogs and user stories", detail: "Writing, sizing and prioritising work." },
      { title: "Hybrid delivery", detail: "Combining agile teams with traditional governance." },
      { title: "Measuring progress", detail: "Velocity, flow and honest reporting." },
    ],
    outcomes: [
      "A working understanding of Scrum, Kanban and hybrid delivery",
      "Practice writing and prioritising a backlog",
      "Ways to report agile progress to traditional stakeholders",
    ],
    approach: courseApproach,
    relatedServiceSlugs: [],
    faqs: [
      {
        id: "ng-agile-cert",
        question: "Does this course lead to a Scrum or agile certification?",
        answer: "No. It is practical training and does not include a certification exam.",
      },
      {
        id: "ng-agile-vs-pmp",
        question: "Is agile covered in PMP and CAPM preparation?",
        answer: "Yes, both exams include agile and hybrid approaches. This course goes deeper into using them day to day.",
      },
      {
        id: "ng-agile-teams",
        question: "Can you run this for our whole team?",
        answer: "Yes. Organisations can request it as in-house corporate training through a training proposal.",
      },
      {
        id: "ng-agile-format",
        question: "Is it online or in person?",
        answer: "We confirm the available formats and schedule when you enquire.",
      },
    ],
    legalReviewRequired: false,
  },
  {
    slug: "project-management-for-oil-and-gas",
    audience: "professional",
    metaTitle: "Project Management for Oil & Gas in Nigeria | Industry Course",
    metaDescription:
      "Project management training for Nigeria's oil and gas and energy sector: planning, contractors, safety and local content in practice. Enquire today.",
    h1: "Project Management for Oil & Gas in Nigeria",
    heroSummary:
      "Project management applied to Nigeria's oil, gas and energy sector, for engineers, contract staff and coordinators moving into project roles.",
    primaryKeyword: "oil and gas project management training Nigeria",
    challengeHeading: "Projects where cost, safety and contractors all matter",
    challenge: [
      "Oil and gas projects combine large budgets, many contractors, strict safety requirements and Nigerian content obligations. Small planning gaps become expensive quickly.",
      "This course applies core project management practice to that environment, using examples from upstream, midstream and energy services work.",
    ],
    whoFor: [
      "Engineers moving into project or package management",
      "Project coordinators and planners in energy companies",
      "Contractor and service-company staff",
      "Professionals in Port Harcourt, Lagos and other energy hubs",
    ],
    covers: [
      { title: "Project phases in energy", detail: "From concept and front-end planning to execution and handover." },
      { title: "Contractors and procurement", detail: "Managing scopes, interfaces and contractor performance." },
      { title: "Cost and schedule control", detail: "Baselines, change control and progress measurement." },
      { title: "Safety and risk", detail: "Building safety and risk management into the project plan." },
      { title: "Nigerian content", detail: "Planning for local content requirements under the Nigerian Oil and Gas Industry Content Development Act." },
    ],
    outcomes: [
      "A practical view of how energy projects are planned and controlled",
      "Tools for managing contractors and change",
      "Industry examples to use in your current or next role",
    ],
    approach: courseApproach,
    relatedServiceSlugs: [],
    faqs: [
      {
        id: "ng-oilgas-cert",
        question: "Does this course lead to a qualification?",
        answer: "No. It is industry-focused practical training. For a formal certificate, see PMP or PRINCE2 preparation.",
      },
      {
        id: "ng-oilgas-local-content",
        question: "Does it cover local content rules?",
        answer: "It covers how local content requirements affect project planning, in general terms. It is not legal advice; check current requirements with the regulator or a qualified adviser.",
      },
      {
        id: "ng-oilgas-company",
        question: "Can you run this for our company?",
        answer: "Yes. Organisations can request it as in-house training through a training proposal.",
      },
      {
        id: "ng-oilgas-format",
        question: "Where does training take place?",
        answer: "We confirm the available formats and locations when you enquire.",
      },
    ],
    legalReviewRequired: true,
  },
  {
    slug: "project-management-for-finance-and-insurance",
    audience: "professional",
    metaTitle: "Project Management for Finance & Insurance in Nigeria",
    metaDescription:
      "Project management training for Nigerian banks, insurers and fintechs: regulatory projects, technology change and risk in practice. Enquire today.",
    h1: "Project Management for Finance & Insurance in Nigeria",
    heroSummary:
      "Project management applied to banking, insurance and fintech, where regulatory deadlines, technology change and risk all shape delivery.",
    primaryKeyword: "project management training for banks Nigeria",
    challengeHeading: "Delivering change in a regulated industry",
    challenge: [
      "Banks, insurers and fintechs run constant projects: new products, system upgrades and changes driven by regulators such as the Central Bank of Nigeria and NAICOM.",
      "This course applies project practice to that setting, with attention to governance, risk and the controls regulated firms work under.",
    ],
    whoFor: [
      "Staff in banks, insurers and fintechs moving into project roles",
      "Project and change coordinators in financial services",
      "Business and technology teams delivering regulatory change",
      "Risk and compliance staff who contribute to projects",
    ],
    covers: [
      { title: "Project governance", detail: "Steering, approvals and documentation regulated firms expect." },
      { title: "Regulatory projects", detail: "Planning around fixed external deadlines." },
      { title: "Technology change", detail: "Working with IT teams, vendors and testing." },
      { title: "Risk and controls", detail: "Building risk management into delivery." },
      { title: "Reporting", detail: "Status reporting for executives and committees." },
    ],
    outcomes: [
      "A practical approach to projects in a regulated setting",
      "Tools for governance, risk and reporting",
      "Industry examples to use in your current or next role",
    ],
    approach: courseApproach,
    relatedServiceSlugs: [],
    faqs: [
      {
        id: "ng-finance-cert",
        question: "Does this course lead to a qualification?",
        answer: "No. It is industry-focused practical training. For a formal certificate, see PMP or PRINCE2 preparation.",
      },
      {
        id: "ng-finance-regulation",
        question: "Does it cover specific regulations?",
        answer: "It covers how regulation shapes project planning, in general terms. It is not regulatory advice; check current rules with the regulator or your compliance team.",
      },
      {
        id: "ng-finance-company",
        question: "Can you run this for our bank or insurer?",
        answer: "Yes. Organisations can request it as in-house training through a training proposal.",
      },
      {
        id: "ng-finance-format",
        question: "Is it online or in person?",
        answer: "We confirm the available formats and schedule when you enquire.",
      },
    ],
    legalReviewRequired: false,
  },
  {
    slug: "project-management-for-tech-and-start-ups",
    audience: "professional",
    metaTitle: "Project Management for Tech & Start-ups in Nigeria",
    metaDescription:
      "Project management training for Nigerian tech companies and start-ups: agile delivery, product launches and lean planning in practice. Enquire today.",
    h1: "Project Management for Tech & Start-ups in Nigeria",
    heroSummary:
      "Project and delivery skills for technology companies and start-ups, where priorities change fast and teams are small.",
    primaryKeyword: "tech project management training Nigeria",
    challengeHeading: "Shipping on time when everything moves fast",
    challenge: [
      "Nigeria's tech companies and start-ups move quickly, often with small teams and shifting priorities. Heavy process slows them down; no process leads to missed launches.",
      "This course covers lightweight, practical delivery: agile planning, product launches and keeping stakeholders and investors informed.",
    ],
    whoFor: [
      "Project and delivery managers in tech companies",
      "Founders and early team members running delivery",
      "Product and engineering leads",
      "Professionals moving into tech project roles",
    ],
    covers: [
      { title: "Lean planning", detail: "Just enough planning for small, fast teams." },
      { title: "Agile delivery", detail: "Sprints, boards and backlogs in practice." },
      { title: "Product launches", detail: "Coordinating engineering, marketing and support." },
      { title: "Working with vendors and partners", detail: "Integrations and external dependencies." },
      { title: "Stakeholder updates", detail: "Clear reporting to leaders and investors." },
    ],
    outcomes: [
      "A lightweight delivery approach suited to small teams",
      "Practice planning a product launch",
      "Ways to keep leaders and investors informed",
    ],
    approach: courseApproach,
    relatedServiceSlugs: [],
    faqs: [
      {
        id: "ng-tech-cert",
        question: "Does this course lead to a qualification?",
        answer: "No. It is practical training. For a formal certificate, see PMP, PRINCE2 or CAPM preparation.",
      },
      {
        id: "ng-tech-agile",
        question: "How is this different from the Agile Project Management course?",
        answer: "This course applies delivery practice to start-ups and tech firms specifically, including launches and investor updates. The Agile course goes deeper into agile methods.",
      },
      {
        id: "ng-tech-company",
        question: "Can you run this for our team?",
        answer: "Yes. Organisations can request it as in-house training through a training proposal.",
      },
      {
        id: "ng-tech-format",
        question: "Is it online or in person?",
        answer: "We confirm the available formats and schedule when you enquire.",
      },
    ],
    legalReviewRequired: false,
  },
  {
    slug: "practical-business-analysis",
    audience: "professional",
    metaTitle: "Practical Business Analysis Course in Nigeria | Requirements & BPMN",
    metaDescription:
      "A hands-on business analysis course in Nigeria: requirements, user stories and BPMN process modelling with practical exercises. Enquire about the next intake.",
    h1: "Practical Business Analysis & Process Modelling in Nigeria",
    heroSummary:
      "A hands-on course in the everyday work of a business analyst: gathering requirements, writing user stories and modelling processes with BPMN.",
    primaryKeyword: "business analysis training Nigeria",
    challengeHeading: "The day-to-day skills of a business analyst",
    challenge: [
      "Business analysis certifications test knowledge of a framework. Employers also want analysts who can run a workshop, write clear requirements and map a process people understand.",
      "This course focuses on those practical skills, using realistic business scenarios from banking, telecoms and services.",
    ],
    whoFor: [
      "People moving into business analyst roles",
      "Junior analysts wanting stronger practical skills",
      "Product, operations and IT staff who gather requirements",
      "Candidates preparing for ECBA, CCBA or CBAP who want practice",
    ],
    covers: [
      { title: "Eliciting requirements", detail: "Interviews, workshops and observation." },
      { title: "Writing requirements", detail: "Clear requirements and acceptance criteria." },
      { title: "User stories", detail: "Writing and refining stories with a team." },
      { title: "Process modelling", detail: "Mapping current and future processes with BPMN." },
      { title: "Working with stakeholders", detail: "Handling conflicting needs and getting sign-off." },
    ],
    outcomes: [
      "Practice running a requirements workshop",
      "Process maps and user stories for a realistic scenario",
      "Confidence explaining your analysis approach in interviews",
    ],
    approach: courseApproach,
    relatedServiceSlugs: [],
    faqs: [
      {
        id: "ng-ba-course-cert",
        question: "Does this course lead to an IIBA certification?",
        answer: "No. It builds practical skills. For a formal certificate, see our ECBA, CCBA or CBAP exam preparation.",
      },
      {
        id: "ng-ba-course-bpmn",
        question: "What is BPMN?",
        answer: "Business Process Model and Notation, a widely used standard for drawing business processes so that business and technical teams read them the same way.",
      },
      {
        id: "ng-ba-course-experience",
        question: "Do I need experience first?",
        answer: "No. The course suits beginners and junior analysts.",
      },
      {
        id: "ng-ba-course-format",
        question: "Is it online or in person?",
        answer: "We confirm the available formats and schedule when you enquire.",
      },
    ],
    legalReviewRequired: false,
  },
  {
    slug: "compliance-training",
    audience: "corporate",
    metaTitle: "Compliance Training for Organisations in Nigeria | In-House",
    metaDescription:
      "Compliance training for Nigerian organisations: data protection, workplace conduct, anti-bribery and safety awareness, tailored to your policies. Request a proposal.",
    h1: "Compliance Training for Organisations in Nigeria",
    heroSummary:
      "Practical compliance training that helps staff understand the rules that apply to their work and the policies your organisation has set.",
    primaryKeyword: "compliance training Nigeria",
    challengeHeading: "When policies exist but staff don't follow them",
    challenge: [
      "Most organisations have policies on data protection, conduct and safety. The risk comes when staff do not understand them or do not see how they apply to their daily work.",
      "This training explains the relevant rules in plain terms and builds them around your own policies, so staff know what to do and when to escalate.",
    ],
    whoFor: [
      "All-staff awareness programmes",
      "Managers responsible for team compliance",
      "Staff who handle personal data or payments",
      "New joiners as part of onboarding",
    ],
    covers: [
      { title: "Data protection", detail: "Handling personal data under the Nigeria Data Protection Act 2023." },
      { title: "Workplace conduct", detail: "Harassment, discrimination and raising concerns." },
      { title: "Anti-bribery and corruption", detail: "Gifts, conflicts of interest and red flags." },
      { title: "Health and safety awareness", detail: "Everyday safety responsibilities at work." },
      { title: "Your policies", detail: "Exercises built around your own handbook and procedures." },
    ],
    outcomes: [
      "Staff who understand how the rules apply to their roles",
      "Clear routes for raising and escalating concerns",
      "A record of training delivered for your compliance files",
    ],
    approach: corporateApproach,
    relatedServiceSlugs: ["hr-compliance-audit-firm", "employee-handbooks-and-hr-policies-firm", "workplace-investigations-firm"],
    faqs: [
      {
        id: "ng-compliance-legal",
        question: "Is this legal advice?",
        answer:
          "No. It is practical awareness training. Specific legal questions should go to a qualified Nigerian lawyer, and sector regulators publish their own current requirements.",
      },
      {
        id: "ng-compliance-policies",
        question: "Can you train staff on our own policies?",
        answer: "Yes. We build the training around your handbook and procedures. If you need policies written or updated, that can be a separate piece of work.",
      },
      {
        id: "ng-compliance-sector",
        question: "Do you cover sector-specific rules, such as banking?",
        answer: "We can tailor content to your sector after a needs assessment, and recommend specialist input where a topic needs it.",
      },
      {
        id: "ng-compliance-refresh",
        question: "How often should compliance training be repeated?",
        answer: "Many organisations refresh it yearly and when rules or policies change. We can help you plan a cycle.",
      },
    ],
    legalReviewRequired: true,
  },
  {
    slug: "digital-transformation-training",
    audience: "corporate",
    metaTitle: "Digital Transformation Training in Nigeria | For Managers & Teams",
    metaDescription:
      "Digital transformation training for Nigerian organisations: leading change, adopting new tools and data-driven ways of working. Request a training proposal.",
    h1: "Digital Transformation Training in Nigeria",
    heroSummary:
      "Training that helps managers and teams adopt new systems and ways of working, so technology investment turns into real change.",
    primaryKeyword: "digital transformation training Nigeria",
    challengeHeading: "When new systems arrive but ways of working don't change",
    challenge: [
      "Organisations invest in new systems, then find staff working around them. The gap is rarely the technology itself; it is skills, habits and leadership.",
      "This training helps managers lead the change and helps teams build the confidence and skills to use new tools well.",
    ],
    whoFor: [
      "Managers leading technology or process change",
      "Teams adopting new systems",
      "Change champions and project teams",
      "Leadership teams planning a transformation",
    ],
    covers: [
      { title: "Leading change", detail: "Explaining why, bringing people along and handling resistance." },
      { title: "Adopting new tools", detail: "Building habits and support for new systems." },
      { title: "Data-driven working", detail: "Using data in everyday decisions." },
      { title: "Process improvement", detail: "Simplifying processes before and after automation." },
      { title: "Measuring adoption", detail: "Knowing whether the change has worked." },
    ],
    outcomes: [
      "Managers equipped to lead technology change",
      "Teams more confident with new tools",
      "A plan to measure adoption",
    ],
    approach: corporateApproach,
    relatedServiceSlugs: ["digital-hr-transformation-firm", "change-management-firm", "hr-software-selection-firm"],
    faqs: [
      {
        id: "ng-digital-system",
        question: "Do you train staff on a specific software product?",
        answer: "This training focuses on change and ways of working. Product-specific training usually comes from the vendor; we can work alongside them.",
      },
      {
        id: "ng-digital-timing",
        question: "When should we run this training?",
        answer: "Ideally before and during a roll-out, so people are ready when the system arrives. We can plan it around your project timeline.",
      },
      {
        id: "ng-digital-hr",
        question: "Can this support an HR system roll-out?",
        answer: "Yes. It pairs well with Apex HR's digital HR transformation service.",
      },
      {
        id: "ng-digital-proposal",
        question: "What happens after we enquire?",
        answer: "We arrange a short consultation, agree the scope, then send a proposal. There's no commitment until you accept it.",
      },
    ],
    legalReviewRequired: false,
  },
  {
    slug: "soft-skills-training",
    audience: "corporate",
    metaTitle: "Soft Skills Training for Teams in Nigeria | In-House Programmes",
    metaDescription:
      "Soft skills training for Nigerian teams: communication, teamwork, customer service and time management, built around your workplace. Request a proposal.",
    h1: "Soft Skills Training for Teams in Nigeria",
    heroSummary:
      "Practical training in communication, teamwork, customer service and personal effectiveness, built around the situations your teams face.",
    primaryKeyword: "soft skills training Nigeria",
    challengeHeading: "When technical skill isn't the problem",
    challenge: [
      "Many performance problems are not about technical ability: unclear communication, friction between teams, or customers who feel unheard.",
      "This training builds the everyday skills that make teams work well together and with customers, using realistic scenarios from your workplace.",
    ],
    whoFor: [
      "Customer-facing teams",
      "New joiners and graduate intakes",
      "Teams working across departments",
      "Staff preparing for supervisory roles",
    ],
    covers: [
      { title: "Communication", detail: "Clear writing, speaking and listening at work." },
      { title: "Teamwork", detail: "Working across teams and handling disagreement." },
      { title: "Customer service", detail: "Handling enquiries and complaints well." },
      { title: "Time management", detail: "Prioritising and managing workload." },
      { title: "Presenting", detail: "Presenting ideas confidently to colleagues and clients." },
    ],
    outcomes: [
      "Clearer communication within and between teams",
      "Better handling of customer conversations",
      "Practical habits for managing time and workload",
    ],
    approach: corporateApproach,
    relatedServiceSlugs: ["leadership-and-management-training-firm", "employee-engagement-surveys-and-action-planning-firm", "learning-strategy-and-capability-development-firm"],
    faqs: [
      {
        id: "ng-soft-topics",
        question: "Can we choose which topics to cover?",
        answer: "Yes. The needs assessment decides which topics matter most for your teams, and the programme is built around them.",
      },
      {
        id: "ng-soft-groups",
        question: "Is this suitable for large groups?",
        answer: "Yes. Larger groups are usually split into smaller sessions so everyone can practise.",
      },
      {
        id: "ng-soft-onboarding",
        question: "Can this be part of our onboarding?",
        answer: "Yes. Soft skills sessions often work well as part of an onboarding or graduate programme.",
      },
      {
        id: "ng-soft-proposal",
        question: "What happens after we enquire?",
        answer: "We arrange a short consultation, agree the scope, then send a proposal. There's no commitment until you accept it.",
      },
    ],
    legalReviewRequired: false,
  },
  {
    slug: "custom-training-programmes",
    audience: "corporate",
    metaTitle: "Custom Training Programmes in Nigeria | Built Around Your Organisation",
    metaDescription:
      "Custom training programmes for Nigerian organisations, designed from a training needs assessment and delivered in-house, at a venue or online. Request a proposal.",
    h1: "Custom Training Programmes in Nigeria",
    heroSummary:
      "Training designed from scratch around your organisation's goals, when an off-the-shelf programme doesn't fit.",
    primaryKeyword: "custom corporate training Nigeria",
    challengeHeading: "When no standard course fits",
    challenge: [
      "Some training needs are specific to one organisation: a new operating model, a merger, a product launch or a skills gap no catalogue course covers.",
      "A custom programme starts from a training needs assessment and is built around your roles, processes and goals, combining topics from across our training where useful.",
    ],
    whoFor: [
      "Organisations going through change or growth",
      "Teams with a specific skills gap",
      "Annual development programmes across several roles",
      "Graduate and management development schemes",
    ],
    covers: [
      { title: "Training needs assessment", detail: "Finding the gaps that matter to the business." },
      { title: "Programme design", detail: "Objectives, content and format built for your teams." },
      { title: "Delivery", detail: "In-house, at a venue, online or blended." },
      { title: "Materials", detail: "Exercises and guides based on your own work." },
      { title: "Evaluation", detail: "Measuring what changed after the programme." },
    ],
    outcomes: [
      "A programme built around your organisation's priorities",
      "Content your teams recognise from their own work",
      "A clear view of what changed afterwards",
    ],
    approach: corporateApproach,
    relatedServiceSlugs: ["learning-strategy-and-capability-development-firm", "competency-frameworks-firm", "leadership-and-management-training-firm"],
    faqs: [
      {
        id: "ng-custom-start",
        question: "Where does a custom programme start?",
        answer: "With a training needs assessment: conversations with leaders and managers about what the business needs and where the gaps are.",
      },
      {
        id: "ng-custom-mix",
        question: "Can it combine several topics?",
        answer: "Yes. A custom programme can draw on leadership, project management, HR, data and soft skills content, adapted to your context.",
      },
      {
        id: "ng-custom-year",
        question: "Can you plan a full year of training?",
        answer: "Yes. We can design an annual training calendar and deliver it in stages.",
      },
      {
        id: "ng-custom-proposal",
        question: "What happens after we enquire?",
        answer: "We arrange a short consultation, agree the scope, then send a proposal. There's no commitment until you accept it.",
      },
    ],
    legalReviewRequired: false,
  },
];

export function getTrainingProgrammeContent(slug: string): TrainingProgrammeContent | undefined {
  return trainingProgrammeContent.find((entry) => entry.slug === slug);
}

export function getTrainingHubContent(id: TrainingHubContent["id"]): TrainingHubContent {
  const hub = trainingHubContent.find((entry) => entry.id === id);
  if (!hub) throw new Error(`Missing training hub content: ${id}`);
  return hub;
}
