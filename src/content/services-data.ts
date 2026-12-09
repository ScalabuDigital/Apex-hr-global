import type { ContentFaqItem, ContentGuide, RelatedInsightLink } from "@/types/content";

/**
 * Original first-draft service content, authored under the explicit
 * content-authoring authorisation recorded in CLAUDE.md section 32. Every
 * record here is `contentStatus: "ai-draft"` — see src/content/manifest.ts.
 *
 * Rules followed throughout:
 * - No client names, results, testimonials, statistics, accreditations or
 *   years-of-operation claims are stated as fact anywhere in this file.
 * - Employment-law-adjacent services use informational, non-absolute
 *   language and are flagged `legalReviewRequired: true`.
 * - Slugs and categorySlug values must match src/config/services.ts exactly
 *   — cross-checked against the Master Routes sheet of
 *   docs/Apex_HR_Master_Sitemap_and_URL_Register.xlsx (48 Confirmed child
 *   services, 10 Confirmed/Corrected parent categories).
 */

export interface ServiceCategoryChallenge {
  title: string;
  detail: string;
}

export interface ServiceCategoryApproachStep {
  title: string;
  detail: string;
}

export interface ServiceCategoryContent {
  slug: string;
  /** Short, service-family-specific hero headline. */
  tagline: string;
  summary: string;
  introduction: string;
  /** Three short employer problems this service family addresses. */
  challenges: ServiceCategoryChallenge[];
  /** Three-step "how we work" outline for this service family specifically
   * (distinct from the site-wide five-step process on the homepage). */
  approach: ServiceCategoryApproachStep[];
  /**
   * SEO audit Phase 3 Batch 5: one short paragraph explaining how this
   * family's child services differ from one another — answers "how do
   * these child services differ", the parent-page-only question a child
   * page never needs to answer for its own siblings.
   */
  differentiation: string;
  /**
   * SEO audit Phase 3 Batch 5: potential organisational outcomes for this
   * family, in cautious ("can help", "may support") language — never a
   * guaranteed result.
   */
  outcomes: string[];
  /** SEO audit Phase 3 Batch 5: 2-3 genuinely related service-family slugs. */
  relatedFamilySlugs: string[];
  /**
   * SEO audit Phase 3 Batch 5: genuine, family-specific decision-stage
   * FAQs — not the same questions repeated across every family page.
   */
  faqs: ContentFaqItem[];
  /**
   * Talent-acquisition SEO pass (docs/seo/talent-acquisition-research.md).
   * All optional and canonical-family-page-only: never read by
   * CategoryLocationTemplate, so category-location pages are unchanged.
   * `metaDescription` overrides `summary` for the meta tag only — `summary`
   * stays the visible hero copy and the category-location meta source.
   */
  metaDescription?: string;
  lifecycleKicker?: string;
  lifecycleHeading?: string;
  lifecycleIntro?: string;
  /** Ordered process stages; `detail` may contain inline links. */
  lifecycle?: ServiceCategoryApproachStep[];
  guide?: ContentGuide;
  relatedInsights?: RelatedInsightLink[];
}

export interface ServiceContent {
  slug: string;
  categorySlug: string;
  metaDescription: string;
  primaryKeyword: string;
  heroSummary: string;
  employerChallenge: string;
  businessOutcomes: string[];
  whatItIncludes: string[];
  whenNeeded: string[];
  whoWeSupport: string;
  deliveryApproach: string[];
  engagementOptions: string[];
  whyApex: string;
  relatedServiceSlugs: string[];
  relatedSectorSlugs: string[];
  faqs: ContentFaqItem[];
  legalReviewRequired: boolean;
  /**
   * SEO audit Phase 3 Batch 6A: what this specific service does NOT cover —
   * explicit scope boundaries, distinct from `whatItIncludes`. Optional
   * because most of the 48 services don't need one; only added where a
   * genuine boundary/cannibalisation risk exists (see the six Outsourced HR
   * Services children). Canonical-page-only — never read by
   * ServiceLocationTemplate or CategoryLocationTemplate, so adding it never
   * changes any service-location or category-location page's output.
   */
  outOfScope?: string[];
  /**
   * SEO audit Phase 3 Batch 6A: one short paragraph distinguishing this
   * service from its closest siblings, so a parent family's child services
   * don't read as interchangeable. Canonical-page-only, same rationale as
   * `outOfScope`.
   */
  differentiationNote?: string;
  /**
   * SEO audit Phase 3 Batch 6A: extra FAQs beyond `faqs`, rendered only on
   * the canonical service page. Deliberately a separate field rather than
   * appending to `faqs` — service-location combination pages read
   * `faqs.slice(0, 3)` directly (see src/app/services/[slug]/page.tsx), so
   * appending here would silently change location-page content for the two
   * of these six services that have service-location combinations
   * (HR Compliance Audit, HR Support for Small Businesses & Startups).
   * `additionalFaqs` is never read by any location template.
   */
  additionalFaqs?: ContentFaqItem[];
  /**
   * Talent-acquisition SEO pass: canonical-page-only explanatory guide
   * (H2 + H3 subsections). Never read by ServiceLocationTemplate.
   */
  guide?: ContentGuide;
  /** Verified, published Apex insight articles relevant to this service. */
  relatedInsights?: RelatedInsightLink[];
  /**
   * One sentence, shown after the employer challenge on the canonical
   * service page, with an inline `[anchor](url)` link to the closest
   * article on the UK blog (www.apexhrllc.co.uk), which hosts all Apex HR
   * articles. Never read by location templates.
   */
  furtherReading?: string;
}

export const serviceCategoryContent: ServiceCategoryContent[] = [
  {
    slug: "outsourced-hr-services-firm",
    tagline: "One HR partner for every country you employ in.",
    summary: "Day-to-day HR advice and outsourced HR leadership for businesses with people in several countries and no HR team in each.",
    introduction: "When a business starts employing people outside its home country, HR usually lands on a founder, a finance lead or a local office manager. Outsourced HR gives you one partner for policies, advice and hands-on support across your markets, with each country's local requirements checked rather than assumed.",
    challenges: [
      {
        "title": "Each country improvises",
        "detail": "Local managers handle people issues their own way, and head office only hears about problems late."
      },
      {
        "title": "Home-market documents travel badly",
        "detail": "Contracts and handbooks written for one country are reused in markets they were never designed for."
      },
      {
        "title": "No one owns the cross-border view",
        "detail": "Nobody can say where HR risk sits across the countries you employ in."
      }
    ],
    approach: [
      {
        "title": "Map",
        "detail": "Review how HR is handled in each country today."
      },
      {
        "title": "Agree scope",
        "detail": "Set out support, contacts and response expectations across time zones."
      },
      {
        "title": "Adapt",
        "detail": "Revisit priorities as you add countries and headcount."
      }
    ],
    differentiation:
      "The right service usually depends on how much ongoing support is needed and at what level. Retained HR Services and HR Support for Small Businesses & Startups both provide ongoing, day-to-day advisory access: the difference is business size and complexity. A Fractional HR Director or Chief People Officer sits at leadership-team level, focused on strategic direction rather than day-to-day queries. HR Compliance Audit and Employee Handbooks & HR Policies are more contained, output-focused reviews rather than ongoing partnerships, and Payroll Advisory is specifically about payroll process and provider relationships, not general HR support.",
    outcomes: [
      "A consistent approach to HR issues in every country you employ in",
      "Contracts and policies that fit each market, built on a shared core",
      "A clear route to HR advice for local managers",
      "A head-office view of people risk across countries"
    ],
    relatedFamilySlugs: ["employment-law-and-employee-relations-firm", "strategic-hr-and-workforce-advisory-firm"],
    faqs: [
      {
        "id": "retained-vs-fractional",
        "question": "Should an international business start with retained HR or a fractional HR director?",
        "answer": "Retained HR Services gives day-to-day advice across your countries. A Fractional HR Director or Chief People Officer works with the leadership team on direction, such as entering new markets. Many businesses start with one and add the other."
      },
      {
        "id": "audit-first",
        "question": "Is an HR compliance audit a good first step before outsourcing HR?",
        "answer": "Often, yes. A country-by-country audit shows where documents and practices stand before ongoing support begins, though it is not a requirement."
      },
      {
        "id": "size",
        "question": "Is outsourced HR only for small international teams?",
        "answer": "No. It suits businesses with a handful of overseas staff and larger organisations that want to supplement or lead their people function across countries without building a full internal team in each."
      },
      {
        "id": "payroll",
        "question": "Can outsourced HR cover payroll in several countries?",
        "answer": "Payroll Advisory covers payroll processes, controls and in-country providers. It is advisory, not payroll processing, and can sit alongside wider outsourced HR support."
      }
    ],
  },
  {
    slug: "recruitment-and-talent-acquisition-firm",
    tagline: "Hire in the markets where you need people.",
    summary: "Permanent, executive, contract, RPO and graduate hiring across Africa, North America, Europe and the Middle East, backed by HR expertise.",
    introduction: "Hiring outside your home market means learning a new talent pool: where candidates look for work, what they expect to be paid, how long their notice periods run and which checks apply. Apex HR's recruitment services combine local hiring with HR knowledge of role design and team fit, so a hire in a new country works for the person and for the organisation.",
    challenges: [
      {
        "title": "Unfamiliar talent markets",
        "detail": "Job boards, salary norms and notice periods differ in each country, and home-market methods miss good candidates."
      },
      {
        "title": "A wrong hire far from head office",
        "detail": "Problems with a hire in a distant team are slower to surface and harder to unwind."
      },
      {
        "title": "Leaders for new markets are scarce",
        "detail": "Country heads and regional leaders need a mix of local knowledge and company fit that few people have."
      }
    ],
    approach: [
      { title: "Brief", detail: "Understand the role, the team and what success looks like." },
      { title: "Search", detail: "Identify and assess candidates against the real requirements." },
      { title: "Appoint", detail: "Support the offer, onboarding and early weeks in the role." },
    ],
    differentiation:
      "These services are mainly differentiated by seniority, volume and employment type rather than by function. Permanent Recruitment covers standard permanent hiring; Executive Search is a more intensive, senior-level search approach for leadership and specialist roles. Contract Staffing covers fixed-term and interim hiring rather than permanent roles. Recruitment Process Outsourcing (RPO) is for employers with ongoing or high-volume hiring who want a recruitment function run as an extension of their own team, rather than a single campaign. Graduate Schemes & Early Careers Design is distinct again: it's about building an early-careers hiring programme, not filling one vacancy.",
    outcomes: [
      "Hiring that reaches the right candidates in each country",
      "Offers pitched to local pay and notice-period expectations",
      "One assessment standard across every market",
      "Recruitment capacity that grows with your expansion plans"
    ],
    relatedFamilySlugs: ["outsourced-hr-services-firm", "strategic-hr-and-workforce-advisory-firm"],
    faqs: [
      {
        "id": "executive-vs-permanent",
        "question": "When should a new country manager be found through executive search?",
        "answer": "When the role is senior, confidential or hard to fill, and the right person may be in another country or a competitor. Permanent Recruitment suits roles where good candidates are active in the local market."
      },
      {
        "id": "contract-vs-rpo",
        "question": "Contract staffing or RPO: which suits a market entry?",
        "answer": "Contract Staffing fills specific interim or project roles quickly. Recruitment Process Outsourcing (RPO) provides dedicated hiring capacity when you need to build a whole team in a new country."
      },
      {
        "id": "rpo-volume",
        "question": "Is RPO only for very high-volume hiring?",
        "answer": "No. Project RPO can support a defined campaign, such as opening a hub, and selective RPO can cover particular stages or roles while your team keeps the rest."
      },
      {
        "id": "combine-with-hr",
        "question": "Can international hiring be combined with HR support in the new country?",
        "answer": "Yes. Recruitment can sit alongside contracts, policies and onboarding support, so new hires in a new market start on the right footing."
      },
      {
        "id": "ta-vs-recruitment",
        "question": "What is the difference between talent acquisition and recruitment?",
        "answer": "Recruitment is the process of filling a specific vacancy, from advert to offer. Talent acquisition is the wider, longer-term discipline around it: workforce planning, employer brand, building talent pipelines before roles open, consistent assessment, onboarding and measuring whether hires succeed. Most organisations need both, and the right balance depends on how often and how predictably they hire."
      },
      {
        "id": "which-service",
        "question": "How do I choose the right recruitment service for my organisation?",
        "answer": "Start with three questions: is the role permanent or time-limited, how senior or scarce is it, and is this one hire or a continuing programme? A single permanent role usually suits Permanent Recruitment; senior or confidential appointments suit Executive Search; time-limited needs suit Contract Staffing; sustained or high-volume hiring suits RPO; and a planned intake of entry-level talent suits Graduate Schemes & Early Careers Design. Apex HR can help you decide during an initial conversation."
      },
      {
        "id": "workforce-planning-first",
        "question": "Do we need a workforce plan before we start recruiting?",
        "answer": "Not for a single replacement hire, but for growth, restructuring or repeated hiring a workforce plan makes recruitment far more effective. It clarifies which roles and skills are needed, when, and whether they are best hired, developed internally or resourced flexibly, so recruitment budgets go to the right places."
      },
      {
        "id": "measure-success",
        "question": "How should we measure whether our recruitment is working?",
        "answer": "Useful measures include time to hire, cost per hire, offer-acceptance rate, candidate experience, hiring-manager satisfaction and quality of hire, which looks at how new starters perform and whether they stay through probation and their first year. Choose a small set you can track consistently rather than every possible metric."
      },
      {
        "id": "hiring-compliance",
        "question": "What legal checks apply when recruiting in different countries?",
        "answer": "Requirements differ by country, but most employers must follow local anti-discrimination and data protection law throughout hiring and confirm a candidate's legal right to work before employment starts. Some roles also need background, professional registration or licence checks. Apex HR builds the relevant steps into the process for each market; formal legal questions should be confirmed with qualified in-country employment counsel."
      }
    ],
    metaDescription:
      "Talent acquisition for employers: workforce planning, sourcing, assessment and onboarding across permanent, executive, contract, RPO and graduate hiring.",
    lifecycleKicker: "The talent acquisition lifecycle",
    lifecycleHeading: "How does the talent acquisition process work?",
    lifecycleIntro:
      "Talent acquisition connects every step from deciding what capability the organisation needs to making sure new starters settle and stay. The eight stages below apply whether you are filling one role or running a full hiring programme; the specialist service that leads each stage depends on the type of hire.",
    lifecycle: [
      {
        title: "Workforce planning",
        detail:
          "Translate business plans into the roles, skills and headcount you need, and decide what to hire, develop or resource flexibly. Larger or longer-term plans are supported through [strategic workforce planning](/services/strategic-workforce-planning-firm/).",
      },
      {
        title: "Vacancy definition",
        detail:
          "Agree why the role exists, what success looks like and the essential and desirable criteria, captured in a job description and person specification that every interviewer works from.",
      },
      {
        title: "Employer brand and attraction",
        detail:
          "Decide where suitable candidates are and what will persuade them to apply. A clear [employer brand and employee value proposition](/services/employer-branding-and-employee-value-proposition-evp-firm/) makes every advert and approach more credible.",
      },
      {
        title: "Sourcing",
        detail:
          "Combine advertising, talent pools and direct approach. Senior and scarce roles usually need [executive search](/services/executive-search-firm/) to reach people who are not actively looking.",
      },
      {
        title: "Screening and assessment",
        detail:
          "Assess candidates consistently against the agreed criteria using structured interviews, work samples or, for early-careers intakes, [graduate assessment centres](/services/graduate-schemes-and-early-careers-design-firm/).",
      },
      {
        title: "Selection and offer",
        detail:
          "Make a fair, evidence-based decision, complete references and right to work checks, and manage the offer and any counter-offer. This is the core of [permanent recruitment](/services/permanent-recruitment-firm/) and [contract staffing](/services/contract-staffing-firm/).",
      },
      {
        title: "Onboarding",
        detail:
          "Keep in touch between offer and start date, then give new starters a structured induction, clear early objectives and a well-run probation period.",
      },
      {
        title: "Retention and measurement",
        detail:
          "Review quality of hire, early attrition and hiring-manager feedback, and feed what you learn back into planning. Organisations hiring continuously often run this cycle through [recruitment process outsourcing (RPO)](/services/recruitment-process-outsourcing-rpo-firm/).",
      },
    ],
    guide: {
      kicker: "Talent acquisition explained",
      heading: "What employers need to know about talent acquisition",
      intro:
        "Most hiring problems start before a vacancy is advertised: unclear requirements, no pipeline, inconsistent interviews or no way of knowing whether past hires worked out. These are the building blocks of a talent acquisition approach that holds up.",
      sections: [
        {
          heading: "Talent acquisition vs recruitment",
          paragraphs: [
            "Recruitment fills a specific vacancy. Talent acquisition is the strategic discipline around recruitment: anticipating future needs, building relationships with potential candidates before roles open, protecting the employer brand and measuring outcomes after people join. Our article on [talent acquisition vs recruitment vs talent management](/talent-acquisition-vs-recruitment-vs-talent-management/) explains where each one starts and stops.",
          ],
        },
        {
          heading: "Strategic workforce planning and skills-gap analysis",
          paragraphs: [
            "Workforce planning compares the capability the organisation has with the capability its plans require, then decides how to close the gaps: hire permanently, hire on a contract or interim basis, develop existing people or redesign roles. The CIPD's [Resourcing and talent planning report 2026](https://www.cipd.org/en/about/press-releases/rtp-2026/) found that 46% of organisations still take an ad hoc approach to recruitment, which is why planning is often the quickest improvement available.",
            "Where gaps sit in leadership roles, workforce planning links directly to [succession planning and talent mapping](/services/succession-planning-and-talent-mapping-firm/).",
          ],
        },
        {
          heading: "Employer branding, candidate attraction and talent pipelines",
          paragraphs: [
            "Candidates compare employers on reputation, reward, flexibility, development and how they are treated during the process. A consistent employer brand, accurate job adverts and a respectful candidate experience improve both the number and the suitability of applicants. Talent pipelines (people who have been assessed or engaged before a role opens) shorten future hiring, particularly for roles you recruit repeatedly.",
          ],
        },
        {
          heading: "Recruitment technology and applicant tracking systems",
          paragraphs: [
            "An applicant tracking system (ATS) keeps candidate records, communication and interview feedback in one place and makes reporting possible. The value comes from a clear process configured in the system, not from the software alone; [HR software selection](/services/hr-software-selection-firm/) and [HRIS implementation](/services/hris-implementation-firm/) help where recruitment technology is part of a wider HR systems change. Any automated screening should keep meaningful human review of decisions.",
          ],
        },
        {
          heading: "Measuring recruitment performance and quality of hire",
          paragraphs: [
            "Time to hire and cost per hire show efficiency; quality of hire shows effectiveness, using measures such as new-starter performance, probation outcomes and first-year retention. The same CIPD survey found only 19% of organisations calculate the return on investment of their recruitment processes. [People analytics and HR dashboards](/services/people-analytics-and-hr-dashboards-firm/) can bring these measures together.",
          ],
        },
        {
          heading: "Fair, compliant hiring across borders",
          paragraphs: [
            "Hiring rules are set country by country, but the same principles apply almost everywhere: treat candidates fairly and consistently, avoid discriminatory criteria, confirm the right to work before employment starts, and tell candidates how their personal data is used and how long it is kept. Data protection regimes such as the EU GDPR, Nigeria's Data Protection Act, South Africa's POPIA and Kenya's Data Protection Act all apply to candidate data. Apex HR builds market-specific checks into each hiring process and works alongside in-country legal counsel where formal advice is needed. This content is general information rather than legal advice.",
          ],
        },
      ],
    },
    relatedInsights: [
      {
        title: "Talent acquisition vs recruitment vs talent management",
        path: "/talent-acquisition-vs-recruitment-vs-talent-management/",
      },
      { title: "What is talent acquisition and retention in HRM?", path: "/what-is-talent-acquisition-and-retention-in-hrm/" },
      { title: "RPO vs recruitment agency: which suits a scaling team?", path: "/rpo-vs-recruitment-agency/" },
    ],
  },
  {
    slug: "employment-law-and-employee-relations-firm",
    tagline: "Employee relations across different legal systems.",
    summary: "Practical, informational HR support for restructuring, transfers, investigations, mediation and disputes in the countries where you employ people.",
    introduction: "Employee relations is where country differences matter most. Consultation duties, dismissal rules, the role of works councils and unions, and the bodies that hear claims all vary from one jurisdiction to the next. Apex HR supports the HR process and the people involved, working alongside qualified employment lawyers in each country rather than replacing them.",
    challenges: [
      {
        "title": "Different rules in every market",
        "detail": "A process that is routine in one country can breach consultation or notice requirements in another."
      },
      {
        "title": "Sensitive cases far from head office",
        "detail": "Grievances and conduct issues in overseas teams are hard to handle fairly from a distance."
      },
      {
        "title": "Representatives you have not dealt with before",
        "detail": "Works councils, unions and employee forums carry different rights from country to country."
      }
    ],
    approach: [
      { title: "Assess", detail: "Understand the situation and the options available." },
      { title: "Advise", detail: "Provide practical, informational guidance on next steps." },
      { title: "Support", detail: "Stay involved through to resolution, referring to legal counsel where needed." },
    ],
    differentiation:
      "Each service addresses a distinct type of employee-relations situation: Redundancy & Restructuring Support and TUPE Advisory apply to organisational change (job losses and business transfers respectively); Workplace Investigations and Workplace Mediation & Conflict Resolution apply to individual or team-level disputes and concerns; Employment Tribunal HR Support applies once a claim has been raised; Outplacement & Career Transition Services supports departing employees after a redundancy or exit; Industrial Relations & Trade Union Negotiations applies specifically where a recognised union is involved; and Skilled Worker Sponsorship HR Support applies to the HR process side of sponsoring overseas workers.",
    outcomes: [
      "Clear next steps when a difficult situation arises in any country",
      "Better-documented HR processes that respect local requirements",
      "Earlier involvement of local legal advice where it is needed",
      "More confident managers in each market"
    ],
    relatedFamilySlugs: ["outsourced-hr-services-firm", "organisation-development-and-change-management-firm"],
    faqs: [
      {
        "id": "is-this-legal-advice",
        "question": "Is this legal advice in each country?",
        "answer": "No. Apex HR provides practical HR process support. Legal questions, especially in higher-risk or contested situations, should be confirmed with a qualified employment lawyer in the relevant country."
      },
      {
        "id": "investigation-vs-mediation",
        "question": "When is an investigation needed rather than mediation?",
        "answer": "An investigation establishes the facts of a concern, such as a grievance or alleged misconduct. Mediation helps people in conflict find a way to keep working together. Serious allegations usually need an investigation first."
      },
      {
        "id": "redundancy-vs-tupe",
        "question": "Can you support a restructuring that also involves a business transfer?",
        "answer": "Yes. Restructuring and transfers often overlap in cross-border deals, and the HR process for both can be planned together, with legal input on what applies in each country."
      },
      {
        "id": "tribunal-timing",
        "question": "When should HR support start after a claim is filed?",
        "answer": "As early as possible. Gathering records and timelines soon after a claim arrives, in whichever country it is filed, makes it easier for your lawyers to respond."
      }
    ],
  },
  {
    slug: "organisation-development-and-change-management-firm",
    tagline: "Organise and change across countries, without losing your people.",
    summary: "Organisation design, change, culture and deal integration for businesses growing or reorganising across countries.",
    introduction: "Growth across borders strains how a business is organised. Decisions get stuck between head office and local teams, change lands differently in each market, and acquisitions bring cultures of their own. Organisation development work helps international employers set clear structures, lead change country by country and build a shared culture.",
    challenges: [
      {
        "title": "Head office and countries pull apart",
        "detail": "Nobody is sure which decisions belong at the centre, the region or the local team."
      },
      {
        "title": "Change lands unevenly",
        "detail": "A change designed centrally meets different consultation rules and working cultures in each market."
      },
      {
        "title": "Several cultures under one name",
        "detail": "Expansion and acquisitions leave teams with different ways of working."
      }
    ],
    approach: [
      { title: "Understand", detail: "Diagnose the business need, people risks and readiness for change." },
      { title: "Design", detail: "Build a practical solution with clear ownership, milestones and measures." },
      { title: "Embed", detail: "Equip leaders and managers to make the change work beyond the project." },
    ],
    differentiation:
      "Organisation Design is about the structure itself: roles, reporting lines and decision rights. Change Management is about how a change, including a redesign, is planned, communicated and implemented. Culture Transformation addresses behaviours and ways of working, which can be a distinct piece of work or run alongside a structural or change programme. M&A People Due Diligence & Post-Merger Integration applies specifically around a merger or acquisition, combining elements of design, change and culture work at speed.",
    outcomes: [
      "Clear structures and decision rights across countries",
      "Change plans that work in each market",
      "A shared culture that respects local ways of working",
      "Better-managed people risk in cross-border deals"
    ],
    relatedFamilySlugs: ["strategic-hr-and-workforce-advisory-firm", "employee-experience-and-engagement-firm"],
    faqs: [
      {
        "id": "design-vs-change",
        "question": "Do we need organisation design, change management or both?",
        "answer": "Organisation Design decides the structure across head office, regions and countries. Change Management helps people in each market move to it. Larger reorganisations usually need both."
      },
      {
        "id": "culture-standalone",
        "question": "Can culture work happen without a major change programme?",
        "answer": "Yes. Culture Transformation is often useful on its own, for example when values mean different things in different countries."
      },
      {
        "id": "ma-timing",
        "question": "When should people due diligence start in a cross-border deal?",
        "answer": "As early as possible, ideally before terms are fixed, so workforce risks in each country can inform the deal and the integration plan."
      },
      {
        "id": "timelines",
        "question": "How long do international organisation changes take?",
        "answer": "It depends on scope and on consultation requirements in each country, which can add time. A realistic timeline is planned market by market."
      }
    ],
  },
  {
    slug: "compensation-reward-and-benefits-firm",
    tagline: "Pay and reward that make sense in every market.",
    summary: "Salary benchmarking, grading, reward strategy, pay equity, benefits and executive pay for employers paying people in several countries.",
    introduction: "Paying people across countries raises questions a single-market employer never faces: how to set pay where you have no data, how far to standardise reward, which benefits are expected locally, and how to answer new pay transparency rules. Reward work gives international employers a consistent basis for these decisions while respecting each market.",
    challenges: [
      {
        "title": "No reference point in new markets",
        "detail": "Pay for first hires in a new country is often set by guesswork or currency conversion."
      },
      {
        "title": "A patchwork of local reward",
        "detail": "Allowances, bonuses and benefits have grown country by country with no shared logic."
      },
      {
        "title": "Transparency rules are spreading",
        "detail": "Pay gap reporting and pay transparency requirements now apply in more of the countries you employ in."
      }
    ],
    approach: [
      { title: "Benchmark", detail: "Compare current pay against relevant market data." },
      { title: "Design", detail: "Build structures and a reward approach that fit the business." },
      { title: "Implement", detail: "Support rollout and ongoing governance of the new approach." },
    ],
    differentiation:
      "Salary Benchmarking compares current pay to the external market. Job Evaluation & Pay Structures builds the internal framework (pay bands and levels) that benchmarking data feeds into. Reward Strategy sits above both, setting the overall approach to pay, benefits and recognition. Pay Equity & Pay Gap Reporting focuses specifically on fairness and reporting. Employee Benefits Consulting covers the non-salary elements of reward, and Executive Compensation & Share Schemes applies specifically to senior leadership reward design, including share scheme structuring considerations.",
    outcomes: [
      "Pay decisions grounded in local market data",
      "A clear line between global reward principles and local practice",
      "Grading that lets roles be compared across countries",
      "Better-prepared answers to pay transparency questions"
    ],
    relatedFamilySlugs: ["performance-and-talent-management-firm", "outsourced-hr-services-firm"],
    faqs: [
      {
        "id": "benchmarking-vs-evaluation",
        "question": "Benchmarking or job evaluation: which comes first for an international business?",
        "answer": "Job evaluation creates one grading framework across countries; salary benchmarking then shows what each grade pays in each market. Many employers do both, starting with whichever question is more urgent."
      },
      {
        "id": "statutory-reporting",
        "question": "Can Apex HR help with pay gap and pay transparency reporting?",
        "answer": "Support is given at a process and analysis level. Obligations differ by country and change over time, so they should be confirmed with a qualified adviser in each jurisdiction."
      },
      {
        "id": "exec-comp-separate",
        "question": "Is executive pay handled within the wider reward strategy?",
        "answer": "Executive Compensation & Share Schemes is a separate service, because executive and share-based reward raise their own governance and cross-border tax questions. It sits within the organisation-wide approach a reward strategy sets."
      },
      {
        "id": "benefits-included",
        "question": "Do you advise on benefits as well as pay in each country?",
        "answer": "Yes. Employee Benefits Consulting looks at what is required and expected in each market, alongside pay. Apex HR does not arrange providers or give regulated financial advice."
      }
    ],
  },
  {
    slug: "learning-and-leadership-development-firm",
    tagline: "Develop leaders for an international business.",
    summary: "Management training, executive coaching and learning strategy for organisations whose leaders and teams work across countries.",
    introduction: "Managing across borders is a skill few managers are taught. Teams sit in different time zones, expectations of feedback and authority vary, and senior leaders take on markets they do not know. Learning and leadership development builds the capability your managers need to lead in an international business, delivered in person or online.",
    challenges: [
      {
        "title": "Managers inherit international teams",
        "detail": "People are promoted into roles managing staff in other countries with no preparation."
      },
      {
        "title": "Training is bought country by country",
        "detail": "Each market chooses its own courses, so quality and spend vary."
      },
      {
        "title": "Senior leaders lack honest feedback",
        "detail": "Leaders in regional and global roles hear least about how they come across."
      }
    ],
    approach: [
      { title: "Diagnose", detail: "Identify the specific capability gaps holding teams back." },
      { title: "Develop", detail: "Design training and coaching around real scenarios." },
      { title: "Reinforce", detail: "Support managers to apply new skills after the programme ends." },
    ],
    differentiation:
      "Leadership & Management Training is group-based, skills-focused development for managers and teams. Executive Coaching & 360 Feedback is individual, typically for a senior leader, combining structured feedback with one-to-one coaching. Learning Strategy & Capability Development sits above both: it's about the broader approach to building capability across the organisation, which training and coaching then deliver against.",
    outcomes: [
      "Managers more confident running teams across countries",
      "Leaders with clearer, structured development plans",
      "Learning spend linked to the capabilities the business needs",
      "More consistent management practice between markets"
    ],
    relatedFamilySlugs: ["performance-and-talent-management-firm", "employee-experience-and-engagement-firm"],
    faqs: [
      {
        "id": "training-vs-strategy",
        "question": "Should an international business start with training or a learning strategy?",
        "answer": "If managers need help now, training can start straight away. If learning is fragmented across countries, a learning strategy first helps direct spend and avoid duplication."
      },
      {
        "id": "coaching-for-underperformance",
        "question": "Is coaching mainly for leaders who are struggling?",
        "answer": "No. Executive coaching is often used for leaders taking on a new regional or international role, or preparing for greater responsibility."
      },
      {
        "id": "what-is-360",
        "question": "How does 360 feedback work for leaders with teams in several countries?",
        "answer": "Structured feedback is gathered from colleagues across locations, usually online, and themes are used to build a development plan. It is not a clinical or psychological assessment."
      },
      {
        "id": "tailored-training",
        "question": "Can training reflect the countries our managers work in?",
        "answer": "Yes. Training is designed around your managers' real situations, including remote and cross-cultural teams, and scheduled to suit their time zones."
      }
    ],
  },
  {
    slug: "performance-and-talent-management-firm",
    tagline: "Consistent people decisions in every country.",
    summary: "Performance management, succession planning and competency frameworks that work across the countries you operate in.",
    introduction: "When each country rates performance, plans succession and defines good behaviour in its own way, talent decisions cannot be compared and international moves get harder. Performance and talent management gives international employers a shared basis for these decisions, with room for local practice and rules.",
    challenges: [
      {
        "title": "Every country reviews performance differently",
        "detail": "Ratings, cycles and forms vary, so results cannot be compared."
      },
      {
        "title": "Key local roles have no successor",
        "detail": "Country managers often hold knowledge and relationships nobody else has."
      },
      {
        "title": "Expectations are not shared",
        "detail": "There is no common language for what good looks like across markets."
      }
    ],
    approach: [
      { title: "Review", detail: "Assess current performance and talent processes." },
      { title: "Design", detail: "Build frameworks that are consistent and easy for managers to use." },
      { title: "Embed", detail: "Train managers and monitor how the approach is working." },
    ],
    differentiation:
      "Performance Management is the ongoing process of setting expectations and reviewing individual performance. Succession Planning & Talent Mapping looks ahead, identifying key roles and potential successors before a gap arises. Competency Frameworks underpin both: they define the expectations and standards that performance reviews and succession decisions are measured against.",
    outcomes: [
      "One performance approach used across countries",
      "Successors identified for key roles in each market",
      "A shared competency language for hiring and development",
      "Talent decisions that can be compared between countries"
    ],
    relatedFamilySlugs: ["learning-and-leadership-development-firm", "compensation-reward-and-benefits-firm"],
    faqs: [
      {
        "id": "framework-first",
        "question": "Should a competency framework come before a global performance process?",
        "answer": "It helps but is not essential. A framework gives the performance process shared criteria; the two are often designed together."
      },
      {
        "id": "succession-vs-workforce-planning",
        "question": "How is succession planning different from planning the future workforce?",
        "answer": "Succession planning focuses on critical roles, such as country heads, and who could step into them. Strategic Workforce Planning looks at future numbers, skills and locations across the business."
      },
      {
        "id": "existing-reviews",
        "question": "Our countries already run performance reviews. Can this still help?",
        "answer": "Yes. Existing processes can be reviewed and brought onto a shared basis, keeping what works locally."
      },
      {
        "id": "org-size",
        "question": "Is this only for large multinationals?",
        "answer": "No. Smaller businesses with teams in a few countries benefit from shared criteria and a clear view of key-person risk."
      }
    ],
  },
  {
    slug: "employee-experience-and-engagement-firm",
    tagline: "One employee experience, wherever people work.",
    summary: "Employee experience, engagement surveys, employer branding, wellbeing and inclusion for organisations with people in several countries.",
    introduction: "For international employers, the employee experience often depends on which country someone works in. Onboarding, communication, wellbeing support and even the employer brand vary by office. Employee experience and engagement work helps build a consistent, credible experience across countries, adapted where local culture, language and law require it.",
    challenges: [
      {
        "title": "Experience depends on location",
        "detail": "Employees in some countries get far less support and contact than those near head office."
      },
      {
        "title": "Global surveys hide local issues",
        "detail": "Translation, response styles and small teams make results hard to read."
      },
      {
        "title": "One brand, many markets",
        "detail": "An employer brand built at home may mean little to candidates in a new country."
      }
    ],
    approach: [
      { title: "Listen", detail: "Understand the current employee experience and engagement levels." },
      { title: "Design", detail: "Build a targeted action plan around what you've heard." },
      { title: "Sustain", detail: "Track progress and keep the plan current." },
    ],
    differentiation:
      "Employee Experience Strategy sets the overall direction. Employee Engagement Surveys & Action Planning measures how employees actually experience work and turns that into a plan. Employer Branding & Employee Value Proposition (EVP) focuses specifically on how the organisation is presented to candidates and employees. Workplace Wellbeing & Mental Health addresses everyday wellbeing practice. This is HR-led workplace support, not clinical or occupational-health provision. Diversity, Equity & Inclusion (DEI) Consulting focuses specifically on fairness and inclusion across people practices.",
    outcomes: [
      "A consistent employee journey across countries",
      "Engagement results that lead to local action",
      "An employer brand credible in each market",
      "Wellbeing and inclusion approaches that fit local context"
    ],
    relatedFamilySlugs: ["learning-and-leadership-development-firm", "organisation-development-and-change-management-firm"],
    faqs: [
      {
        "id": "survey-before-plan",
        "question": "Do we need a global survey before planning improvements?",
        "answer": "Not always. Existing feedback, exit data and conversations with local managers can be enough to start. A survey helps where you have little reliable data from some countries."
      },
      {
        "id": "wellbeing-not-clinical",
        "question": "Does the wellbeing service provide clinical or occupational health support?",
        "answer": "No. Workplace Wellbeing & Mental Health is HR strategy and manager support. Clinical needs should be referred to occupational health or medical services in the relevant country."
      },
      {
        "id": "dei-vs-strategy",
        "question": "How does inclusion work relate to employee experience across countries?",
        "answer": "DEI Consulting focuses on inclusion strategy, policy and practice, which differ by country. Employee Experience Strategy looks at the whole journey. They are often connected."
      },
      {
        "id": "evp-in-recruitment",
        "question": "Can the employer brand be used in recruitment in each market?",
        "answer": "Yes. The Employee Value Proposition (EVP) is designed to be adapted into local recruitment messaging, coordinated with your marketing team or agency."
      }
    ],
  },
  {
    slug: "hr-technology-and-people-analytics-firm",
    tagline: "HR technology that works in every country you operate in.",
    summary: "HR software selection, HRIS implementation, people analytics, digital HR transformation and AI policy for multi-country employers.",
    introduction: "International employers often run HR on a mix of local systems, spreadsheets and email, with each country counting and recording things differently. HR technology work helps choose and implement systems that support every market, bring workforce data into one reliable view, and set sensible rules for AI at work.",
    challenges: [
      {
        "title": "Data in a different place in each country",
        "detail": "Headcount, turnover and absence are recorded in different systems and formats."
      },
      {
        "title": "Systems built for one market",
        "detail": "HR software that fits head office may not support local leave, payroll or languages."
      },
      {
        "title": "Transformation stalls far from the centre",
        "detail": "Changes rolled out at head office lose momentum in other countries."
      }
    ],
    approach: [
      { title: "Assess", detail: "Review current systems, data and reporting needs." },
      { title: "Select or build", detail: "Recommend the right technology and analytics approach." },
      { title: "Adopt", detail: "Support rollout, training and change management." },
    ],
    differentiation:
      "HR Software Selection helps choose the right system before anything is built. HRIS Implementation is the delivery of a chosen system. People Analytics & HR Dashboards is about using the data a system produces, rather than the system itself. Digital HR Transformation is broader again: the wider change programme that technology sits within. AI Workplace Policy & HR Integration is distinct from all of these: it's about how AI is used responsibly within HR and the wider workplace, not a specific software system.",
    outcomes: [
      "Systems chosen for the countries you actually operate in",
      "Workforce data defined the same way across the group",
      "Rollouts that are adopted in every market",
      "Clear guidance on AI use at work"
    ],
    relatedFamilySlugs: ["strategic-hr-and-workforce-advisory-firm", "organisation-development-and-change-management-firm"],
    faqs: [
      {
        "id": "selection-vs-implementation",
        "question": "Do we need help choosing a system or implementing one?",
        "answer": "HR Software Selection helps choose a system that covers your countries. HRIS Implementation plans and delivers the rollout once a system is chosen. Many employers use both in sequence."
      },
      {
        "id": "analytics-vs-transformation",
        "question": "Should we fix our data or transform our HR processes first?",
        "answer": "People Analytics brings existing data into a usable view and is often a quick win. Digital HR Transformation is broader, changing processes, systems and service delivery across countries."
      },
      {
        "id": "vendor-independence",
        "question": "Does Apex HR work for any HR software vendor?",
        "answer": "No. Apex HR is not a software vendor or reseller and receives no vendor commission."
      },
      {
        "id": "ai-policy-scope",
        "question": "What does AI workplace policy cover for an international employer?",
        "answer": "A policy on how employees use AI tools, how AI may be used in HR processes and where rules differ by country. It is HR policy guidance, not legal or technical advice."
      }
    ],
  },
  {
    slug: "strategic-hr-and-workforce-advisory-firm",
    tagline: "People plans for an international business.",
    summary: "People strategy, strategic workforce planning and global mobility for organisations growing across countries.",
    introduction: "International growth turns people questions into strategic ones: which countries to hire in, how to organise the workforce across them, and how to move people between them. Strategic HR and workforce advisory links your people plans to where the business is heading, including the markets you have not entered yet.",
    challenges: [
      {
        "title": "HR priorities are set country by country",
        "detail": "Local issues drive the agenda instead of the group's direction."
      },
      {
        "title": "Location choices are made late",
        "detail": "Roles are placed where a manager happens to be, not where talent and cost make sense."
      },
      {
        "title": "Moving people is improvised",
        "detail": "Each relocation or assignment is handled from scratch."
      }
    ],
    approach: [
      { title: "Understand", detail: "Connect business strategy to future workforce needs." },
      { title: "Plan", detail: "Build a practical workforce and people strategy." },
      { title: "Advise", detail: "Provide ongoing strategic input as plans evolve." },
    ],
    differentiation:
      "People Strategy is the overarching direction: how the people function supports business goals. Strategic Workforce Planning is more specific: forecasting the roles, skills and headcount the organisation will need. Global Mobility & Expatriate HR Management applies specifically where people move across borders, covering the HR considerations of international assignments.",
    outcomes: [
      "People priorities aligned with your international strategy",
      "Workforce plans that include where roles should be based",
      "A repeatable process for international moves",
      "Stronger people input into expansion decisions"
    ],
    relatedFamilySlugs: ["organisation-development-and-change-management-firm", "recruitment-and-talent-acquisition-firm"],
    faqs: [
      {
        "id": "people-strategy-vs-workforce-planning",
        "question": "People strategy or workforce planning: what do we need before entering a new market?",
        "answer": "People Strategy sets HR priorities for the business. Strategic Workforce Planning works out the numbers, skills and locations you need. A market entry usually benefits from both."
      },
      {
        "id": "mobility-small-numbers",
        "question": "Do we need global mobility support for only a few moves a year?",
        "answer": "Even a few relocations benefit from a clear process and coordinated advisers, and a light policy avoids deciding everything from scratch."
      },
      {
        "id": "large-orgs-only",
        "question": "Is strategic HR advice only for large multinationals?",
        "answer": "No. Smaller businesses expanding into their second or third country often gain the most from planning ahead."
      },
      {
        "id": "immigration",
        "question": "Does Apex HR give immigration advice for international moves?",
        "answer": "No. Immigration, tax and local employment law questions must be handled by qualified specialists in each country. Apex HR coordinates the HR process around their advice."
      }
    ],
  },
];

export const serviceContent: ServiceContent[] = [
  // ---- Outsourced HR Services ----
  {
    slug: "retained-hr-services-firm",
    categorySlug: "outsourced-hr-services-firm",
    metaDescription: "Apex HR is a retained HR services firm giving employers with staff in several countries one ongoing HR adviser, with local rules checked market by market.",
    primaryKeyword: "retained HR services",
    heroSummary: "One retained HR adviser for a workforce spread across countries, so managers in every market know who to call and get an answer that fits local rules.",
    employerChallenge: "Once a business employs people in more than one country, HR questions arrive in different time zones, under different employment laws and often through local managers with no HR background. Without a retained adviser, each country improvises its own answers and head office loses sight of the risk.",
    furtherReading: "For a closer look at what a retainer usually covers, see our UK guide to [what retained HR services include](https://www.apexhrllc.co.uk/what-are-retained-hr-services-uk/).",
    businessOutcomes: [
      "One named HR contact for managers in every country you employ in",
      "Consistent handling of people issues across markets, with local differences recorded",
      "Head office visibility of HR risk that would otherwise sit with local managers",
      "Less founder and finance-team time spent on cross-border HR questions"
    ],
    whatItIncludes: [
      "Ongoing HR advice for head office and local managers",
      "Review of employment contracts and policies country by country",
      "Support with individual employee cases in each market",
      "A periodic cross-country review of HR risk areas"
    ],
    whenNeeded: [
      "You employ people in two or more countries without an HR team in each",
      "Local managers are handling HR issues on their own",
      "You have just hired your first employees in a new market"
    ],
    whoWeSupport: "Small and mid-sized employers with teams in several countries, including businesses whose first overseas hires have outgrown informal support.",
    deliveryApproach: [
      "Map where you employ people and how each country is handled today",
      "Agree scope, contacts and response expectations across time zones",
      "Advise on issues as they arise, checking each country's local requirements",
      "Review risk across markets as headcount and countries change"
    ],
    engagementOptions: ["Ongoing retained support", "Fixed-term project support", "Ad hoc advisory sessions"],
    whyApex: "Apex HR combines HR advice with recruitment and organisation design experience, so retained support can follow you into new markets instead of stopping at one country's border.",
    relatedServiceSlugs: ["hr-support-for-small-businesses-and-startups-firm", "hr-compliance-audit-firm", "employee-handbooks-and-hr-policies-firm", "fractional-hr-director-chief-people-officer-firm"],
    relatedSectorSlugs: ["hr-company-for-startups-and-scale-ups", "hr-company-for-professional-services", "hr-company-for-construction"],
    faqs: [
      {
        "id": "scope",
        "question": "What does a retained HR arrangement cover for an international team?",
        "answer": "Usually ongoing advice for head office and local managers, contract and policy review for each country you employ in, and support with individual cases. The countries and the scope are agreed at the start."
      },
      {
        "id": "response",
        "question": "How do you handle questions from different time zones?",
        "answer": "Contacts and response expectations are agreed for each market at the outset, so local managers know how and when to raise an issue before one comes up."
      }
    ],
    outOfScope: [
      "A specific guaranteed response time: expectations are agreed as part of the engagement, not promised upfront",
      "Unlimited or 24/7 availability",
      "Replacing a dedicated in-house HR team for organisations that need one",
      "Payroll processing or formal HR compliance certification",
    ],
    differentiationNote:
      "Retained HR Services provides ongoing, operational HR advisory access: distinct from a one-off HR Compliance Audit (a fixed-scope review), Employee Handbooks & HR Policies (a specific drafting deliverable), and a Fractional HR Director or Chief People Officer (senior strategic leadership, not day-to-day advisory support).",
    additionalFaqs: [
      {
        "id": "vs-inhouse",
        "question": "Is retained support a substitute for local HR staff in each country?",
        "answer": "It covers the advice an international team needs without hiring HR staff in every market. Larger country operations may still need their own in-house HR, and retained support can work alongside them."
      }
    ],
    legalReviewRequired: false,
  },
  {
    slug: "hr-support-for-small-businesses-and-startups-firm",
    categorySlug: "outsourced-hr-services-firm",
    metaDescription: "Apex HR is an HR support firm for small businesses and startups hiring across borders, setting up contracts, policies and first hires in each new market.",
    primaryKeyword: "HR support for startups",
    heroSummary: "HR foundations for startups and small businesses that hire beyond their home country, so remote and overseas hires start on the right footing.",
    employerChallenge: "Startups now hire their first people wherever the talent is, often in a different country from the founders. Contracts copied from the home market, contractors who look like employees and missing local paperwork can all create risk that only shows up during fundraising or a dispute.",
    furtherReading: "If you are still deciding what to put in place first, our UK article on [the HR services small businesses need](https://www.apexhrllc.co.uk/what-hr-services-do-small-businesses-need-in-the-uk/) is a useful starting point.",
    businessOutcomes: [
      "Contracts and offer letters that fit the country each person works in",
      "A clear view of when to engage people as employees and when as contractors",
      "HR foundations that hold up to investor due diligence",
      "More founder time spent on the business rather than cross-border paperwork"
    ],
    whatItIncludes: [
      "Country-appropriate contract and offer templates for first hires",
      "A core policy set for a distributed team",
      "Guidance on employee, contractor and employer-of-record options",
      "Advice on probation, onboarding and remote working across countries"
    ],
    whenNeeded: [
      "Making your first hires in a country where you have no entity",
      "Relying on contractors who now work like full-time staff",
      "Preparing for a funding round or due diligence"
    ],
    whoWeSupport: "Founders and early leadership teams building remote or multi-country teams, from the first overseas hire to the first fifty employees.",
    deliveryApproach: [
      "Understand where your team is, how they are engaged and your hiring plans",
      "Set up essential contracts and policies for each country",
      "Support first hires and onboarding in new markets",
      "Stay available as the team grows into more countries"
    ],
    engagementOptions: ["Fixed-scope HR foundations project", "Ongoing lightweight retained support"],
    whyApex: "Apex HR talks to founders in plain language about cross-border hiring decisions, instead of handing over home-market templates that do not fit the countries your team works in.",
    relatedServiceSlugs: ["retained-hr-services-firm", "employee-handbooks-and-hr-policies-firm", "fractional-hr-director-chief-people-officer-firm", "permanent-recruitment-firm"],
    relatedSectorSlugs: ["hr-company-for-startups-and-scale-ups", "hr-company-for-it", "hr-company-for-professional-services"],
    faqs: [
      {
        "id": "first-hire",
        "question": "Should we sort out HR before hiring our first overseas employee?",
        "answer": "Ideally yes. The way that first person is engaged, as an employee, a contractor or through an employer-of-record provider, sets a pattern that is harder to change later."
      },
      {
        "id": "growth",
        "question": "What happens when the team spreads across more countries?",
        "answer": "Support can move into retained HR services or a fractional HR director arrangement as headcount, countries and complexity increase."
      }
    ],
    outOfScope: [
      "Enterprise-scale HR programmes built for large, established organisations",
      "Senior strategic leadership at Chief People Officer level (see Fractional HR Director/CPO)",
      "Formal HR compliance certification",
    ],
    differentiationNote:
      "This service is scoped to the size and stage of an early business (foundational contracts, policies and first-hire support) rather than the broader ongoing advisory access of Retained HR Services or the senior strategic focus of a Fractional HR Director/CPO.",
    additionalFaqs: [
      {
        "id": "one-size",
        "question": "Is there a standard HR package for international startups?",
        "answer": "No. The right setup depends on where your people are, how they are engaged and how quickly you plan to grow, so support is scoped to your stage and countries."
      }
    ],
    legalReviewRequired: false,
  },
  {
    slug: "fractional-hr-director-chief-people-officer-firm",
    categorySlug: "outsourced-hr-services-firm",
    metaDescription: "Apex HR is a fractional HR director firm giving growing international businesses part-time senior people leadership across their countries and teams.",
    primaryKeyword: "fractional HR director",
    heroSummary: "Part-time senior people leadership for businesses growing across countries, before a full-time Chief People Officer makes sense.",
    employerChallenge: "International growth raises people questions that need a senior voice: where to hire, how to organise teams across countries, how far to standardise pay and policy. Many businesses reach that point well before they can justify a full-time HR director.",
    furtherReading: "Our UK guide explains [what a fractional HR director does and when to hire one](https://www.apexhrllc.co.uk/fractional-hr-director-uk/).",
    businessOutcomes: [
      "Senior people leadership at board or leadership-team level without a full-time hire",
      "A people strategy that matches the countries you operate in and plan to enter",
      "Group-wide HR governance that still respects local requirements"
    ],
    whatItIncludes: [
      "Regular senior HR leadership time with the leadership team",
      "People strategy and market-entry workforce planning",
      "Oversight of HR policy, structure and risk across countries",
      "Coaching for local HR, people-operations or office managers"
    ],
    whenNeeded: [
      "Expanding into new countries without a senior HR lead",
      "Preparing for investment, acquisition or a cross-border merger",
      "Local teams have grown apart in how they handle people matters"
    ],
    whoWeSupport: "Scale-ups and mid-sized international businesses that need senior people leadership across several markets without a full-time executive hire.",
    deliveryApproach: [
      "Assess people strategy and HR maturity in each country",
      "Agree a regular cadence of leadership time across time zones",
      "Set group priorities and decide what stays local",
      "Review priorities as markets, headcount and plans change"
    ],
    engagementOptions: ["Fixed days per month", "Project-based leadership for a defined initiative"],
    whyApex: "Apex HR's fractional leaders bring HR strategy and international recruitment experience together, which matters when growth means hiring in new countries.",
    relatedServiceSlugs: ["retained-hr-services-firm", "people-strategy-firm", "strategic-workforce-planning-firm", "organisation-design-firm"],
    relatedSectorSlugs: ["hr-company-for-startups-and-scale-ups", "hr-company-for-it", "hr-company-for-financial-services"],
    faqs: [
      {
        "id": "vs-retained",
        "question": "How is a fractional HR director different from retained HR support?",
        "answer": "Retained support answers day-to-day questions. A fractional HR director or CPO sits with the leadership team and sets people direction across the business and its countries."
      },
      {
        "id": "time",
        "question": "How much time does a fractional HR director spend with us?",
        "answer": "It is agreed with you, from a set number of days a month to a defined leadership role for a project such as entering a new market."
      }
    ],
    outOfScope: [
      "Acting as a statutory company director, company secretary or other legal officer",
      "Day-to-day operational HR administration (see Retained HR Services)",
      "Internal management authority over your existing staff: decisions remain with your organisation",
    ],
    differentiationNote:
      "This is senior, strategic HR leadership: distinct from Retained HR Services, which provides ongoing operational advisory access rather than leadership-team-level strategic input.",
    additionalFaqs: [
      {
        "id": "statutory-officer",
        "question": "Does a Fractional HR Director become a company officer in any of our entities?",
        "answer": "No. This is an advisory leadership role, not a statutory director or company secretary appointment in any country, and it does not transfer legal or management authority to Apex HR."
      }
    ],
    legalReviewRequired: false,
  },
  {
    slug: "hr-compliance-audit-firm",
    categorySlug: "outsourced-hr-services-firm",
    metaDescription: "Apex HR is an HR compliance audit firm reviewing contracts, policies and HR processes country by country for multinational employers, with a prioritised plan.",
    primaryKeyword: "HR compliance audit",
    // SEO audit Phase 3 Batch 6C2: "independent" removed as an unsupported
    // positioning claim (no accreditation or verified independent-auditor
    // status exists in the approved business information) — completes the
    // Batch 6C1 metaDescription/whoWeSupport fix. This field is shared
    // with 8 HR Compliance Audit service-location pages and the
    // Outsourced HR Services–Worcester category-location page's child
    // card; this specific change was explicitly authorised for exactly
    // those pages, reported in full in the Batch 6C2 closing report.
    heroSummary: "A country-by-country review of your HR practices, showing where each market falls short and what to fix first.",
    employerChallenge: "Employers with staff in several countries often apply one set of documents everywhere, or let each country drift on its own. Either way, gaps against local employment law, data protection rules or work-permit requirements stay hidden until an inspection, a dispute or a deal brings them out.",
    furtherReading: "For an example of the checks involved, see our UK article on [what an HR compliance audit covers](https://www.apexhrllc.co.uk/what-is-an-hr-compliance-audit-uk/).",
    businessOutcomes: [
      "A side-by-side view of HR compliance risk in each country",
      "A prioritised action plan that ranks fixes across markets",
      "Documented evidence that HR practice has been reviewed"
    ],
    whatItIncludes: [
      "Review of contracts, policies and HR records in each country in scope",
      "Gap analysis against good practice and known local requirements",
      "A findings report comparing markets, with prioritised recommendations",
      "Optional support putting the recommendations in place"
    ],
    whenNeeded: [
      "You have never reviewed HR practice outside your home country",
      "Preparing for investment, acquisition or entry into a new market",
      "After a dispute, inspection or near-miss in one of your countries"
    ],
    whoWeSupport: "Employers with people in more than one country who want an objective view of where their HR practice stands in each market.",
    deliveryApproach: [
      "Agree the countries, entities and records in scope",
      "Review documents and processes against each market's requirements",
      "Report findings country by country, with priorities across the group",
      "Support implementation where needed, with local counsel for higher-risk issues"
    ],
    engagementOptions: ["Fixed-scope audit", "Audit plus implementation support"],
    whyApex: "The audit compares your countries side by side and ends in a plan you can act on, rather than a separate checklist for each market.",
    relatedServiceSlugs: ["employee-handbooks-and-hr-policies-firm", "retained-hr-services-firm", "workplace-investigations-firm"],
    relatedSectorSlugs: ["hr-company-for-professional-services", "hr-company-for-financial-services", "hr-company-for-construction"],
    faqs: [
      {
        "id": "outcome",
        "question": "What does the audit report show for each country?",
        "answer": "The gaps and risks found in each market reviewed, with practical recommendations ranked across the whole group so you know where to start."
      },
      {
        "id": "legal",
        "question": "Is a multi-country HR audit a legal audit?",
        "answer": "No. It is a review of HR practice, not a substitute for legal advice in each jurisdiction. Higher-risk findings may be referred to a qualified employment lawyer in the relevant country."
      }
    ],
    outOfScope: [
      "A legal audit or formal regulatory certification",
      "A guarantee of legal compliance",
      "A substitute for advice from a qualified employment lawyer",
    ],
    differentiationNote:
      "An audit is a fixed-scope review producing findings and recommendations: distinct from Retained HR Services (ongoing advisory support) and Employee Handbooks & HR Policies (specific document drafting), though audit findings often lead into one of those services.",
    additionalFaqs: [
      {
        "id": "certification",
        "question": "Does the audit certify that we comply in every country?",
        "answer": "No. It identifies gaps and gives practical recommendations based on the evidence reviewed. It is not a certification or guarantee, and higher-risk findings may still need review by a qualified employment lawyer in the relevant country."
      }
    ],
    legalReviewRequired: true,
  },
  {
    slug: "employee-handbooks-and-hr-policies-firm",
    categorySlug: "outsourced-hr-services-firm",
    metaDescription: "Apex HR is an HR policy firm writing global employee handbooks with country addenda, so one core policy set works for every market you employ in.",
    primaryKeyword: "employee handbook and HR policies",
    heroSummary: "A global employee handbook with country addenda, so staff everywhere share the same core policies and each market's local rules are covered.",
    employerChallenge: "Copying a home-country handbook to every market creates policies that local law does not support, while separate handbooks per country make it hard to keep one culture and one standard. International employers need a shared core and a clear record of where each country differs.",
    furtherReading: "For a single-country example, read our UK guide to [what an employee handbook should include](https://www.apexhrllc.co.uk/what-should-employee-handbook-include-uk/).",
    businessOutcomes: [
      "One core set of policies that applies to staff everywhere",
      "Country addenda that record where local rules differ",
      "Managers in every market applying policies the same way"
    ],
    whatItIncludes: [
      "A global handbook built around your values and ways of working",
      "Country addenda for leave, working time and other local differences",
      "Core policies such as conduct, remote work, data protection and anti-harassment",
      "Guidance for local managers on applying the policies consistently"
    ],
    whenNeeded: [
      "You use one country's handbook in markets it was not written for",
      "Each country has its own policies and they no longer match",
      "You are entering a new market or rolling out a global HR system"
    ],
    whoWeSupport: "Employers with people in several countries who want one recognisable set of policies without ignoring local requirements.",
    deliveryApproach: [
      "Review existing policies and practices in each country",
      "Draft the global core and the country addenda",
      "Refine with your leadership and local managers, and local counsel where needed",
      "Support rollout and briefing for managers in each market"
    ],
    engagementOptions: ["Full handbook and policy suite", "Individual policy drafting", "Annual policy review retainer"],
    whyApex: "Policies are written around how your business works across its countries, with local differences kept in addenda so the core stays the same everywhere.",
    relatedServiceSlugs: ["hr-compliance-audit-firm", "retained-hr-services-firm", "hr-support-for-small-businesses-and-startups-firm"],
    relatedSectorSlugs: ["hr-company-for-professional-services", "hr-company-for-care-homes", "hr-company-for-hospitality"],
    faqs: [
      {
        "id": "template",
        "question": "Can one handbook really work in several countries?",
        "answer": "A shared core can. Policies that depend on local law, such as leave or working time, sit in country addenda so the global handbook stays consistent."
      },
      {
        "id": "update",
        "question": "How often should a global handbook be reviewed?",
        "answer": "At least once a year, and sooner when you enter a new country or when the law changes in one of your markets."
      }
    ],
    outOfScope: [
      "A guarantee that a template or policy document ensures legal compliance",
      "Ongoing HR advisory support beyond the drafting and review engagement (see Retained HR Services)",
    ],
    differentiationNote:
      "A handbook sets out an organisation's overall workplace rules and culture in one document; individual policies (for example leave, conduct or flexible working) cover specific topics in more detail and can be created or updated independently of the full handbook.",
    additionalFaqs: [
      {
        "id": "no-guarantee",
        "question": "Does a global handbook make us compliant in every country?",
        "answer": "No document can guarantee compliance on its own. Policies reflect current good practice and your business, and country addenda should be checked against local law and kept under review as it changes."
      }
    ],
    legalReviewRequired: true,
  },
  {
    slug: "payroll-advisory-firm",
    categorySlug: "outsourced-hr-services-firm",
    metaDescription: "Apex HR is a payroll advisory firm helping employers paying staff in several countries review payroll processes, controls and in-country providers.",
    primaryKeyword: "payroll advisory",
    heroSummary: "Advice on running payroll across several countries: processes, controls, HR data flows and the in-country providers who pay your people.",
    employerChallenge: "Paying staff in several countries usually means several payroll providers, currencies, tax rules and pay calendars. Data passed by email between HR and each provider, and no one view of the whole, make errors more likely and harder to spot.",
    furtherReading: "Our UK article sets out [what a payroll adviser does for employers](https://www.apexhrllc.co.uk/what-does-a-payroll-advisor-do-uk/).",
    businessOutcomes: [
      "Better-controlled payroll in each country you pay staff",
      "Cleaner data flows between HR and every payroll provider",
      "Better-informed choices between local providers and multi-country platforms"
    ],
    whatItIncludes: [
      "Review of payroll processes and controls in each country",
      "Guidance on HR-to-payroll data handoffs and pay calendars",
      "Support comparing in-country providers and multi-country payroll platforms",
      "Process-level advice on statutory payroll obligations in each market"
    ],
    whenNeeded: [
      "Recurring payroll errors or queries in one or more countries",
      "Adding a country, or consolidating several payroll providers",
      "Headcount growth has outgrown spreadsheets and email handoffs"
    ],
    whoWeSupport: "Employers paying people in more than one country who want confidence in their payroll processes and providers.",
    deliveryApproach: [
      "Map current payroll providers, calendars and pain points by country",
      "Find the gaps in data flows between HR and each provider",
      "Recommend process, control or provider changes",
      "Support implementation of the agreed changes"
    ],
    engagementOptions: ["One-off payroll process review", "Provider selection support", "Ongoing advisory retainer"],
    whyApex: "This is advice on your payroll set-up and providers, not payroll processing, so recommendations are not tied to any one provider or platform.",
    relatedServiceSlugs: ["hr-compliance-audit-firm", "hris-implementation-firm", "reward-strategy-firm"],
    relatedSectorSlugs: ["hr-company-for-professional-services", "hr-company-for-manufacturers", "hr-company-for-distribution"],
    faqs: [
      {
        "id": "process-payroll",
        "question": "Does Apex HR run payroll in any country?",
        "answer": "No. This service reviews and improves your payroll processes and provider relationships. Payroll itself is processed by your in-country providers or platform."
      },
      {
        "id": "provider",
        "question": "Can you help us choose between local payroll providers and a global platform?",
        "answer": "Yes. Support includes comparing options against your countries, headcount and reporting needs."
      }
    ],
    outOfScope: [
      "Processing payroll or running payroll on your behalf",
      "Filing taxes or providing regulated tax advice",
      "Acting as your accountant",
      "Guaranteeing payroll accuracy: this sits with your payroll provider or system",
    ],
    differentiationNote:
      "This is advisory support around payroll process, controls and provider relationships: distinct from payroll processing (a payroll bureau or software), tax filing (an accountant or tax adviser) and regulated financial advice.",
    additionalFaqs: [
      {
        "id": "tax-filing",
        "question": "Does Apex HR file payroll taxes in our countries?",
        "answer": "No. Apex HR does not file taxes or give regulated tax or accounting advice in any country. Tax matters should involve an accountant or qualified tax adviser in the relevant jurisdiction."
      },
      {
        "id": "accuracy",
        "question": "Does Apex HR guarantee payroll will be error-free in every country?",
        "answer": "No. This service advises on process, controls and providers to reduce the risk of errors, but day-to-day payroll accuracy sits with your payroll providers or platform."
      }
    ],
    legalReviewRequired: false,
  },

  // ---- Recruitment & Talent Acquisition ----
  {
    slug: "permanent-recruitment-firm",
    categorySlug: "recruitment-and-talent-acquisition-firm",
    metaDescription: "Apex HR is a permanent recruitment firm hiring for employers across Africa, North America, Europe and the Middle East, from role scoping to offer.",
    primaryKeyword: "permanent recruitment",
    heroSummary: "Permanent hiring in the countries where you need people, with role scoping, sourcing and assessment shaped by each local talent market.",
    employerChallenge: "Hiring permanently in a country you know less well is harder: salary expectations, notice periods, job titles and the best places to find candidates all differ by market. A process built for your home country can miss good people or make offers that do not land.",
    furtherReading: "For a step-by-step view of a permanent hire, see our UK guide to [how the permanent hiring process works](https://www.apexhrllc.co.uk/permanent-recruitment-solutions-how-the-hiring-process-works-in-the-uk/).",
    businessOutcomes: [
      "Candidates sourced through the channels that work in each country",
      "Offers pitched against local salary, benefit and notice-period norms",
      "One consistent assessment standard across every market you hire in"
    ],
    whatItIncludes: [
      "Role scoping, including local job titles and pay expectations",
      "Candidate sourcing, screening and shortlisting in the target country",
      "Structured interview design that works across cultures and time zones",
      "Offer, notice-period and onboarding guidance for the local market"
    ],
    whenNeeded: [
      "Making permanent hires in a country new to your business",
      "Hiring for one role across several countries at once",
      "Local hiring has not found people who fit your wider organisation"
    ],
    whoWeSupport: "Employers hiring permanent staff outside their home market, or across several countries, who want one structured process.",
    deliveryApproach: [
      "Scope the role, team and success criteria for the local market",
      "Source and screen candidates in the target country",
      "Run structured interviews and assessment, remotely or in person",
      "Support the offer, notice period and first weeks in the role"
    ],
    engagementOptions: ["Single-role recruitment", "Multiple concurrent roles", "Ongoing recruitment partnership"],
    whyApex: "Apex HR brings HR knowledge of role design and team fit to international hiring, so candidates are matched to the job and the organisation, not just to a CV.",
    relatedServiceSlugs: ["executive-search-firm", "contract-staffing-firm", "recruitment-process-outsourcing-rpo-firm", "graduate-schemes-and-early-careers-design-firm"],
    relatedSectorSlugs: ["hr-company-for-professional-services", "hr-company-for-it", "hr-company-for-financial-services"],
    faqs: [
      {
        "id": "timescale",
        "question": "How long does a permanent hire take in a new country?",
        "answer": "It depends on the role, the local talent market and notice periods, which vary widely between countries. Timescales are agreed during scoping rather than promised in advance."
      },
      {
        "id": "guarantee",
        "question": "What happens if an international hire leaves early?",
        "answer": "Engagement terms, including any rebate or replacement arrangement, are agreed and confirmed in writing before the search begins."
      }
    ],
    outOfScope: [
      "A guarantee of candidate availability, hiring speed or a successful placement",
      "The final hiring decision: this remains with your organisation",
      "Senior executive search (see Executive Search) or temporary and contract placements (see Contract Staffing)",
    ],
    differentiationNote:
      "Permanent Recruitment covers standard permanent hiring. Executive Search is a more intensive, targeted approach reserved for senior leadership and business-critical roles. Contract Staffing covers fixed-term or interim placements rather than permanent roles, and Recruitment Process Outsourcing (RPO) hands Apex HR an ongoing recruitment function rather than a single campaign.",
    additionalFaqs: [
      {
        "id": "final-decision",
        "question": "Who decides which candidate is hired?",
        "answer": "You do. Apex HR runs sourcing, screening and the process, but the hiring decision and the offer stay with your organisation."
      },
      {
        "id": "permanent-fees",
        "question": "How are fees for permanent hires charged?",
        "answer": "Usually either contingency, where a fee is due only if you hire a candidate Apex HR introduced, or retained or staged, where part of the fee is paid up front for a dedicated search. Fees are often a percentage of first-year salary. Apex HR confirms the fee basis, stages and any rebate terms in writing before work starts."
      },
      {
        "id": "permanent-vs-contract",
        "question": "When is a permanent hire better than a contractor in a new market?",
        "answer": "A permanent hire suits ongoing work where knowledge should stay in the business. A contractor or interim hire suits a defined project, uncertain demand or a test of a new market. Some employers use a contract hire while a permanent search runs, taking local advice on how contractors can be engaged in that country."
      },
      {
        "id": "counter-offers",
        "question": "How do you manage counter-offers and long notice periods?",
        "answer": "By understanding why each candidate wants to move, raising the possibility of a counter-offer before the offer stage, keeping the process moving and staying in touch through the notice period, which in some countries runs to several months. The risk can be managed, not removed."
      },
      {
        "id": "competency-interviews",
        "question": "Do structured interviews work across different countries?",
        "answer": "Yes, when the criteria are agreed up front and interviewers are briefed. Asking every candidate for examples against the same competencies makes decisions easier to compare across markets and reduces the influence of cultural style on scoring."
      }
    ],
    guide: {
      kicker: "Permanent recruitment explained",
      heading: "How permanent recruitment works, from vacancy brief to appointment",
      intro:
        "A good permanent hire depends less on the number of CVs and more on how clearly the role is defined and how consistently candidates are assessed. This is how Apex HR runs a permanent recruitment process, and what employers can do to make each stage work.",
      sections: [
        {
          heading: "1. Vacancy briefing and role scoping",
          paragraphs: [
            "Every search starts with why the role exists, what the first twelve months should deliver, where it sits in the team and what the realistic salary range and working pattern are. Testing these early avoids the most common reason searches stall: a brief that the market cannot meet.",
          ],
        },
        {
          heading: "2. Job description and person specification",
          paragraphs: [
            "The job description sets out the purpose and responsibilities of the role; the person specification sets out the skills, experience and qualifications needed to do it, split into essential and desirable criteria. Every criterion should be justifiable for the job, because unnecessary requirements narrow the field and can disadvantage some groups of candidates.",
          ],
        },
        {
          heading: "3. Candidate sourcing and screening",
          paragraphs: [
            "Sourcing combines job adverts, existing networks and direct approach to people who are not actively applying. Screening then tests applications against the person specification, followed by a short screening call to confirm motivation, notice period, salary expectations and right to work before a shortlist is presented.",
          ],
        },
        {
          heading: "4. Structured and competency-based interviews",
          paragraphs: [
            "Structured interviews ask every candidate the same core questions and score answers against agreed criteria. Competency-based questions, work samples or short technical exercises can be added where they reflect the job. Two trained interviewers and written scoring make the decision easier to compare, explain and defend.",
          ],
        },
        {
          heading: "5. Offer, checks and counter-offers",
          paragraphs: [
            "Before a start date is confirmed, employers must confirm the candidate's legal right to work in the country of employment, and should complete references and any role-specific checks such as background screening or professional registration. Managing the offer conversation and any counter-offer from the current employer is often where hires are won or lost.",
          ],
        },
        {
          heading: "6. Onboarding, probation and retention",
          paragraphs: [
            "Staying in touch through the notice period, a planned induction and clear probation objectives reduce early leaving. Probation rules, notice periods and dismissal protections differ from country to country, so probation arrangements should be set up to match local requirements, with in-country legal advice where needed.",
          ],
        },
        {
          heading: "Permanent recruitment, executive search or contract staffing?",
          paragraphs: [
            "Permanent recruitment suits most ongoing roles. Senior or confidential appointments are better served by [executive search](/services/executive-search-firm/); time-limited needs by [contract staffing](/services/contract-staffing-firm/); and planned entry-level intakes by [graduate schemes and early careers design](/services/graduate-schemes-and-early-careers-design-firm/). Our guide to [contract staffing vs permanent staffing](https://www.apexhrllc.co.uk/contract-staffing-vs-permanent-staffing-which-hiring-model-is-right-for-your-business/) compares the two in more detail, and the [recruitment and talent acquisition](/services/recruitment-and-talent-acquisition-firm/) overview shows how they fit together.",
          ],
        },
      ],
    },
    relatedInsights: [
      {
        title: "Permanent recruitment solutions: how the hiring process works in the UK",
        path: "/permanent-recruitment-solutions-how-the-hiring-process-works-in-the-uk/",
      },
      { title: "Contract staffing vs permanent staffing: key differences", path: "/contract-staffing-vs-permanent-staffing-which-hiring-model-is-right-for-your-business/" },
    ],
    legalReviewRequired: true,
  },
  {
    slug: "executive-search-firm",
    categorySlug: "recruitment-and-talent-acquisition-firm",
    metaDescription: "Apex HR is an executive search firm for international leadership hires: country heads, regional directors and C-suite roles, with cross-border market mapping.",
    primaryKeyword: "executive search",
    heroSummary: "Confidential search for country heads, regional leaders and executives, mapping talent across borders as well as in the market where the role sits.",
    employerChallenge: "International leadership roles often draw on a small pool of people with the right mix of market knowledge, language and experience. The best candidates may sit in another country or a competitor, and a wrong appointment far from head office is hard to spot and expensive to correct.",
    furtherReading: "Our article explains [what an executive search consultant does](https://www.apexhrllc.co.uk/what-does-an-executive-search-consultant-do/) during a senior appointment.",
    businessOutcomes: [
      "A search that reaches leaders in the region, not only in one city",
      "Candidates assessed for managing teams far from head office and across cultures",
      "A confidential process for sensitive or replacement appointments"
    ],
    whatItIncludes: [
      "Cross-border market mapping and direct approach",
      "Leadership assessment against a success profile agreed with the board",
      "Insight into how comparable roles are structured and paid in the region",
      "Support with relocation, notice periods and the move into the role"
    ],
    whenNeeded: [
      "Appointing a country manager or regional head for a new market",
      "Replacing a senior leader confidentially",
      "Local searches have not produced leaders of the right calibre"
    ],
    whoWeSupport: "Organisations appointing country heads, regional directors, executives and other senior roles where the right person may be in another country.",
    deliveryApproach: [
      "Define the leadership brief, region and success profile",
      "Map the talent market across relevant countries and approach candidates directly",
      "Assess the shortlist against the brief, including cross-cultural leadership",
      "Support offer, referencing, relocation and the transition"
    ],
    engagementOptions: ["Retained executive search", "Confidential replacement search"],
    whyApex: "Search is grounded in organisational and HR context, so a leader is matched to how your international business is structured as well as to the role.",
    relatedServiceSlugs: ["permanent-recruitment-firm", "fractional-hr-director-chief-people-officer-firm", "succession-planning-and-talent-mapping-firm"],
    relatedSectorSlugs: ["hr-company-for-financial-services", "hr-company-for-professional-services", "hr-company-for-life-sciences"],
    faqs: [
      {
        "id": "confidential",
        "question": "Can an international executive search be kept confidential?",
        "answer": "Confidential search, including for replacement hires, is Apex HR's standard approach for senior appointments. How much confidentiality is achievable depends on the situation and is agreed and managed case by case."
      },
      {
        "id": "levels",
        "question": "Which international leadership roles does executive search cover?",
        "answer": "Typically country managers, regional directors, functional heads and executive roles, agreed at the start of each engagement."
      }
    ],
    outOfScope: [
      "A guarantee of a particular success rate, placement outcome or timescale",
      "An exclusive or proprietary candidate database: search draws on genuine market mapping and direct approach, not a claimed private network",
      "Absolute, unconditional confidentiality in every circumstance",
    ],
    differentiationNote:
      "Executive Search is reserved for senior leadership, executive or other business-critical roles where a targeted, confidential search is more effective than standard advertising: distinct from Permanent Recruitment, which covers standard permanent hiring more broadly.",
    additionalFaqs: [
      {
        "id": "exclusive-network",
        "question": "Do you rely on a private database of international executives?",
        "answer": "No. Each search is run through genuine market mapping and direct approach for that brief, rather than a claimed proprietary or exclusive candidate database."
      },
      {
        "id": "retained-vs-contingent",
        "question": "Should an international leadership search be retained or contingent?",
        "answer": "Senior and confidential searches are usually retained: the firm is engaged exclusively and paid in stages, which funds cross-border research, direct approach and in-depth assessment. Contingent recruitment is paid only on placement and tends to rely on candidates who are already looking."
      },
      {
        "id": "market-mapping",
        "question": "What does cross-border market mapping involve?",
        "answer": "Research to identify the organisations, teams and people in each relevant country who hold the experience the role needs, whether or not they are looking. It produces the longlist for direct approach and shows how comparable roles are structured in the region."
      },
      {
        "id": "headhunting-vs-search",
        "question": "How does executive search differ from headhunting overseas?",
        "answer": "Headhunting, approaching people directly, is one part of a search. A full search also defines the brief, researches the market across countries, assesses candidates in a structured way, takes references and supports the offer and relocation."
      },
      {
        "id": "leadership-assessment",
        "question": "How are candidates for international leadership roles assessed?",
        "answer": "Through structured interviews against an agreed success profile, evidence of results in comparable markets, stakeholder or panel interviews and, where useful, psychometric or leadership assessments interpreted by a qualified practitioner. References, taken with the candidate's agreement, complete the picture."
      }
    ],
    guide: {
      kicker: "Executive search explained",
      heading: "How executive search works for senior and C-suite appointments",
      intro:
        "Executive search is a research-led, usually retained approach to hiring senior leaders. It exists because the strongest candidates for board, C-suite and director roles are rarely applying for jobs; they have to be identified, approached and persuaded, often in confidence.",
      sections: [
        {
          heading: "Executive search vs traditional recruitment",
          paragraphs: [
            "Traditional recruitment advertises a vacancy and selects from the people who respond. Executive search maps the whole market for a role, approaches the people best placed to do it and assesses them in depth against a leadership brief. It takes longer and costs more per hire, which is why it is reserved for appointments where the impact of a wrong decision is high. Our article on [executive search vs a recruitment agency](https://www.apexhrllc.co.uk/executive-search-vs-recruitment-agency-which-is-better-for-senior-hires/) compares the two for senior hires.",
          ],
        },
        {
          heading: "The retained search process",
          paragraphs: [
            "A typical search moves through a leadership brief and success profile; market mapping and a longlist; confidential direct approach; first-stage assessment; a shortlist of candidates presented with written assessments; client interviews; referencing; and offer, resignation and transition support. You see progress at each stage rather than only at shortlist.",
          ],
        },
        {
          heading: "Confidential and replacement searches",
          paragraphs: [
            "When an incumbent has not yet left, or a new role signals a strategic change, the search can be run without naming the organisation until a candidate has been qualified and has agreed to confidentiality. How far confidentiality can be maintained depends on the market and the number of people approached, so it is planned at the start.",
          ],
        },
        {
          heading: "Leadership assessment and fit",
          paragraphs: [
            "Senior hires fail more often on fit with the leadership team, culture and stakeholders than on technical capability. Assessment therefore tests evidence of results, leadership style, judgement and motivation, and involves the people the new leader will work with most closely. After appointment, [executive coaching and 360 feedback](/services/executive-coaching-and-360-feedback-firm/) can support the transition.",
          ],
        },
        {
          heading: "Succession planning and leadership continuity",
          paragraphs: [
            "The best time to plan a senior appointment is before it is urgent. [Succession planning and talent mapping](/services/succession-planning-and-talent-mapping-firm/) identifies critical roles and internal successors, and [strategic workforce planning](/services/strategic-workforce-planning-firm/) shows which leadership capabilities the organisation will need next. External search then fills the gaps that internal development cannot.",
          ],
        },
        {
          heading: "When executive search is not the right tool",
          paragraphs: [
            "For mid-level and specialist roles with an active candidate market, [permanent recruitment](/services/permanent-recruitment-firm/) is usually quicker and more cost-effective. If leadership is needed immediately while a search runs, an interim appointment through [contract staffing](/services/contract-staffing-firm/) or a [fractional HR director](/services/fractional-hr-director-chief-people-officer-firm/) for people leadership can bridge the gap. See how these fit together in our [recruitment and talent acquisition](/services/recruitment-and-talent-acquisition-firm/) overview.",
          ],
        },
      ],
    },
    relatedInsights: [
      {
        title: "Executive search vs recruitment agency: which is better for senior hires?",
        path: "/executive-search-vs-recruitment-agency-which-is-better-for-senior-hires/",
      },
      { title: "What does an executive search consultant do?", path: "/what-does-an-executive-search-consultant-do/" },
    ],
    legalReviewRequired: false,
  },
  {
    slug: "contract-staffing-firm",
    categorySlug: "recruitment-and-talent-acquisition-firm",
    metaDescription: "Apex HR is a contract staffing firm finding interim, fixed-term and project talent across countries, with attention to how contractors can be engaged locally.",
    primaryKeyword: "contract staffing",
    heroSummary: "Interim, contract and fixed-term talent for projects and gaps in the countries where you operate, with care over how each person is engaged.",
    employerChallenge: "Project and interim work often comes up in markets where you have no recruiter network, and the rules on engaging contractors vary sharply between countries. A contractor set-up that is routine in one country can be treated as disguised employment in another.",
    furtherReading: "Read our article on [when a business should use contract staffing](https://www.apexhrllc.co.uk/when-should-a-business-use-contract-staffing/) for the benefits, risks and typical use cases.",
    businessOutcomes: [
      "Faster access to interim and contract talent in each market",
      "Resourcing that can scale up or down by country and project",
      "Engagement models chosen with local worker-classification rules in mind"
    ],
    whatItIncludes: [
      "Sourcing and screening of interim and contract candidates by country",
      "Guidance on engagement options, including direct contracts and third-party providers",
      "Onboarding support for remote and on-site placements",
      "Coordination for the length of each placement"
    ],
    whenNeeded: [
      "Covering absence or a vacancy in an overseas team",
      "A cross-border project needs specialist skills for a set period",
      "Testing a new market before hiring permanent staff there"
    ],
    whoWeSupport: "Employers with project-based, interim or flexible resourcing needs in one or more countries.",
    deliveryApproach: [
      "Understand the requirement, country, timeline and budget",
      "Source and screen suitable interim or contract candidates",
      "Agree the engagement model and onboard the person",
      "Stay in contact for the length of the placement"
    ],
    engagementOptions: ["Single contract placement", "Ongoing flexible resourcing support"],
    whyApex: "Contract staffing is handled with the same HR care as permanent hiring, including how each contractor is engaged in the country where they work.",
    relatedServiceSlugs: ["permanent-recruitment-firm", "recruitment-process-outsourcing-rpo-firm", "outplacement-and-career-transition-services-firm"],
    relatedSectorSlugs: ["hr-company-for-construction", "hr-company-for-distribution", "hr-company-for-it"],
    faqs: [
      {
        "id": "ir35",
        "question": "Do you advise on contractor classification in each country?",
        "answer": "General guidance on engagement structure can be discussed, but rules on employment status differ by country, and formal determinations should be confirmed with a qualified adviser in the relevant jurisdiction."
      }
    ],
    outOfScope: [
      "Acting as the legal employer, agency worker provider, payroll operator or tax adviser, unless separately verified and agreed for a specific engagement",
      "Formal determination of employment status or IR35 position: this should be confirmed with a qualified adviser",
      "Permanent recruitment (see Permanent Recruitment) or an ongoing outsourced recruitment function (see Recruitment Process Outsourcing)",
    ],
    differentiationNote:
      "Contract Staffing covers fixed-term, interim or temporary placements: distinct from Permanent Recruitment (permanent roles) and Recruitment Process Outsourcing (an ongoing recruitment function across multiple hires). The specific contractual, employment-status and tax arrangements depend on the actual engagement model agreed for each placement.",
    additionalFaqs: [
      {
        "id": "who-employs",
        "question": "Who employs or contracts with the interim worker?",
        "answer": "That depends on the engagement model agreed for the placement and the country involved, and is not assumed to be Apex HR by default. Arrangements are confirmed when each engagement is set up, with formal status questions referred to a qualified adviser."
      },
      {
        "id": "interim-vs-temp",
        "question": "How do interim, contract and fixed-term arrangements differ between countries?",
        "answer": "Broadly, interim managers lead or change something for a period, contractors are specialists engaged for a project, temporary workers cover operational roles, and fixed-term employees are on your payroll until a set end date. Each country treats these differently for employment rights, tax and permitted duration, so the choice depends on where the person works."
      },
      {
        "id": "how-quickly",
        "question": "How quickly can an interim professional start in another country?",
        "answer": "Often faster than a permanent hire, but it depends on how specialist the skills are, any right-to-work or permit requirements and how quickly the engagement can be approved. A realistic timeline is agreed when scoping."
      },
      {
        "id": "contract-to-permanent",
        "question": "Can a contractor later join us permanently?",
        "answer": "Yes, if both sides agree and the terms allow it. Some engagement models include a transfer fee for moving a contractor into permanent employment, and in some countries a long contract can itself raise employment-status questions, so check the terms and local rules early."
      }
    ],
    guide: {
      kicker: "Contract staffing explained",
      heading: "When and how to use contract staffing",
      intro:
        "Contract staffing gives organisations access to skills for a defined period without adding permanent headcount. It works best when the requirement, the engagement model and the compliance responsibilities are all clear before anyone starts.",
      sections: [
        {
          heading: "When contract staffing makes sense",
          paragraphs: [
            "Common reasons include project delivery that needs specialist skills, cover for parental leave or long-term absence, seasonal or uncertain demand, interim leadership during a restructure or permanent search, and testing a new role before committing to it. Our article on [when to use contract staffing](https://www.apexhrllc.co.uk/when-should-a-business-use-contract-staffing/) looks at the benefits and risks in more detail.",
          ],
        },
        {
          heading: "Contract staffing as part of workforce planning",
          paragraphs: [
            "A contingent workforce of contractors, interim and temporary workers lets organisations flex capacity without long-term commitments, but it works best as a planned part of the workforce mix rather than a series of urgent fixes. [Strategic workforce planning](/services/strategic-workforce-planning-firm/) helps decide which capabilities should be permanent and which can be resourced flexibly. Where flexible hiring becomes continuous, [recruitment process outsourcing (RPO)](/services/recruitment-process-outsourcing-rpo-firm/) can be more efficient.",
          ],
        },
        {
          heading: "Employment status and contractor classification",
          paragraphs: [
            "Most countries distinguish between employees and independent contractors, and the consequences of getting it wrong (back taxes, social contributions, benefits and penalties) can be significant. The tests differ by country: the UK applies off-payroll working rules (IR35), the United States uses federal and state classification tests, and many African, European and Gulf jurisdictions have their own criteria. Apex HR helps structure engagements and document the working relationship but does not make formal status determinations, which should be confirmed with a qualified in-country adviser.",
          ],
        },
        {
          heading: "Agency and temporary worker rights",
          paragraphs: [
            "In many countries, temporary workers supplied through an agency gain rights over the course of an assignment. In the UK and across the EU, for example, agency workers become entitled to comparable basic pay and working conditions after a qualifying period or from day one. Planning for these rules at the outset avoids unexpected cost changes part-way through an assignment.",
          ],
        },
        {
          heading: "Contractor screening and onboarding",
          paragraphs: [
            "Contractors need the same care at the start as employees: confirming skills and references, right-to-work checks where the engagement requires them, any sector-specific checks, system access, a clear statement of deliverables and a named contact. Good onboarding is what lets a contractor be productive in days rather than weeks.",
          ],
        },
        {
          heading: "Contract staffing vs permanent staffing",
          paragraphs: [
            "Contract staffing trades a higher day rate for speed, flexibility and no long-term commitment; permanent hiring builds lasting capability and knowledge. Read our comparison of [contract staffing vs permanent staffing](https://www.apexhrllc.co.uk/contract-staffing-vs-permanent-staffing-which-hiring-model-is-right-for-your-business/), or see [permanent recruitment](/services/permanent-recruitment-firm/) and the wider [recruitment and talent acquisition](/services/recruitment-and-talent-acquisition-firm/) services.",
          ],
        },
      ],
    },
    relatedInsights: [
      { title: "When to use contract staffing: benefits and risks", path: "/when-should-a-business-use-contract-staffing/" },
      { title: "Contract staffing vs permanent staffing: key differences", path: "/contract-staffing-vs-permanent-staffing-which-hiring-model-is-right-for-your-business/" },
    ],
    legalReviewRequired: true,
  },
  {
    slug: "recruitment-process-outsourcing-rpo-firm",
    categorySlug: "recruitment-and-talent-acquisition-firm",
    metaDescription: "Apex HR is a Recruitment Process Outsourcing (RPO) firm for multi-country hiring: end-to-end or project RPO with one process and reporting across markets.",
    primaryKeyword: "recruitment process outsourcing",
    heroSummary: "An outsourced recruitment function for employers hiring at volume in several countries, with one process, one standard and one set of reports.",
    employerChallenge: "When hiring runs in several countries at once, each market tends to build its own process, agencies and reporting. Candidate experience varies, costs are hard to compare and head office cannot see where hiring is stuck.",
    furtherReading: "Our article explains [what recruitment process outsourcing is and how it works](https://www.apexhrllc.co.uk/recruitment-process-outsourcing-rpo/).",
    businessOutcomes: [
      "Recruitment capacity that scales by country and hiring wave",
      "A consistent candidate experience across markets",
      "Group-level reporting on time to hire, pipeline and cost"
    ],
    whatItIncludes: [
      "Dedicated recruiters working to your process across countries",
      "End-to-end management from sourcing through offer",
      "Local job advertising, screening and assessment in each market",
      "Pipeline and outcome reporting for each country and the group"
    ],
    whenNeeded: [
      "Opening a new site, hub or country team that needs many hires",
      "Seasonal or sustained hiring across several markets",
      "Too many local agencies with no shared standard or reporting"
    ],
    whoWeSupport: "Employers with sustained or high-volume hiring across one or more countries who want dedicated capacity and a single view of recruitment.",
    deliveryApproach: [
      "Agree countries, volumes, service levels and success measures",
      "Set up a shared process, with local adjustments where needed",
      "Run hiring end-to-end in each market",
      "Report across countries and refine the process"
    ],
    engagementOptions: ["Full RPO partnership", "Project-based RPO for a defined hiring period"],
    whyApex: "RPO from Apex HR draws on HR practice as well as recruitment delivery, so a consistent, fair process holds up at volume and across borders.",
    relatedServiceSlugs: ["permanent-recruitment-firm", "graduate-schemes-and-early-careers-design-firm", "contract-staffing-firm"],
    relatedSectorSlugs: ["hr-company-for-distribution", "hr-company-for-hospitality", "hr-company-for-manufacturers"],
    faqs: [
      {
        "id": "volume",
        "question": "When does RPO make sense for a multi-country employer?",
        "answer": "When hiring is sustained or at volume across several markets, and dedicated capacity with one process is more efficient than managing local agencies separately."
      }
    ],
    outOfScope: [
      "A guarantee of cost savings, reduced time-to-hire or a specific hiring volume",
      "One-off, single-role recruitment (see Permanent Recruitment or Executive Search)",
      "General outsourced HR support beyond recruitment (see Outsourced HR Services)",
    ],
    differentiationNote:
      "Recruitment Process Outsourcing (RPO) hands Apex HR an ongoing recruitment function or programme, covering multiple hires over time as an extension of your own team: distinct from a single recruitment campaign (Permanent Recruitment or Executive Search) and from Outsourced HR Services, which covers wider HR advisory rather than recruitment delivery specifically.",
    additionalFaqs: [
      {
        "id": "governance",
        "question": "Who signs off hires under a multi-country RPO?",
        "answer": "Apex HR runs the process end-to-end, but hiring decisions, governance and final sign-off stay with your organisation, including local managers where agreed."
      },
      {
        "id": "rpo-models",
        "question": "Which RPO model suits international hiring?",
        "answer": "End-to-end RPO covers most roles over a longer term. Project RPO covers a defined campaign, such as opening a hub in a new country. Selective or hybrid RPO outsources particular stages or role types while your team keeps the rest. Volume, predictability and in-house capability decide the fit."
      },
      {
        "id": "rpo-smes",
        "question": "Can a smaller business use RPO to enter a new market?",
        "answer": "Yes. A project-based or selective model suits a growing business that needs to build a team in a new country quickly without its own recruiters there. For occasional single hires, Permanent Recruitment is usually the better fit."
      },
      {
        "id": "rpo-pricing",
        "question": "How is multi-country RPO priced?",
        "answer": "Usually as a management fee for dedicated capacity, sometimes with a per-hire element, rather than a percentage of each salary. Countries, volumes, service levels and variable elements are agreed in the proposal."
      },
      {
        "id": "rpo-ats",
        "question": "Can RPO run in our existing applicant tracking system?",
        "answer": "Yes. Running RPO in your own applicant tracking system (ATS) keeps candidate data with you and simplifies group reporting, provided the system supports the countries and data protection rules involved. Where no suitable system exists, HR software selection support can help."
      }
    ],
    guide: {
      kicker: "RPO explained",
      heading: "How recruitment process outsourcing (RPO) works",
      intro:
        "In recruitment process outsourcing, an external provider runs some or all of an organisation's recruitment as an extension of its own team, using the employer's brand, process and hiring standards. It suits sustained or high-volume hiring, where a dedicated team is more efficient than placing roles one by one with agencies.",
      sections: [
        {
          heading: "RPO delivery models",
          paragraphs: [
            "End-to-end RPO takes on the full recruitment lifecycle, from workforce and hiring plans through sourcing, assessment and offer to onboarding handover. Project RPO covers a defined hiring campaign with a start and end date. Selective or hybrid RPO outsources specific stages or role families while the internal team keeps others. Our introduction to [what recruitment process outsourcing is](https://www.apexhrllc.co.uk/recruitment-process-outsourcing-rpo/) covers the basics.",
          ],
        },
        {
          heading: "RPO vs a traditional recruitment agency",
          paragraphs: [
            "An agency fills individual vacancies, usually on a contingency fee, and represents its own brand to candidates. An RPO team works under your brand, owns the process and the data, and is measured on the overall hiring programme rather than individual placements. See our comparison of [RPO vs a recruitment agency](https://www.apexhrllc.co.uk/rpo-vs-recruitment-agency/) for scaling teams.",
          ],
        },
        {
          heading: "High-volume and scalable recruitment",
          paragraphs: [
            "Volume hiring for contact centres, warehousing, retail, care or seasonal peaks depends on fast, consistent screening and a good candidate experience at scale. RPO builds repeatable assessment steps, interview scheduling and candidate communication so quality holds up as volumes rise, and capacity can scale up or down with demand. Seasonal or short-term roles can be combined with [contract staffing](/services/contract-staffing-firm/).",
          ],
        },
        {
          heading: "Recruitment technology and applicant tracking systems",
          paragraphs: [
            "An applicant tracking system is the backbone of RPO: it holds candidate data, automates communication and scheduling, and produces the reporting that governance relies on. Where the right system is not yet in place, [HR software selection](/services/hr-software-selection-firm/) helps choose one that fits your process and data protection obligations.",
          ],
        },
        {
          heading: "Recruitment metrics: time to hire, cost per hire and quality of hire",
          paragraphs: [
            "RPO engagements are governed through agreed measures, typically time to hire, cost per hire, offer-acceptance rate, candidate experience, hiring-manager satisfaction and quality of hire. The CIPD's [Resourcing and talent planning report 2026](https://www.cipd.org/en/about/press-releases/rtp-2026/) found that 31% of organisations track time to hire and 33% collect data on candidate experience, so many organisations start from limited data. [People analytics and HR dashboards](/services/people-analytics-and-hr-dashboards-firm/) can make these measures visible across the business.",
          ],
        },
        {
          heading: "When to consider RPO",
          paragraphs: [
            "Consider RPO when you are hiring continuously or in large numbers, agency spend is rising, candidate experience is inconsistent between teams, or growth means hiring faster than an internal team can manage. For single roles, [permanent recruitment](/services/permanent-recruitment-firm/) remains simpler; for planned entry-level intakes, combine RPO with [graduate schemes and early careers design](/services/graduate-schemes-and-early-careers-design-firm/). The [recruitment and talent acquisition](/services/recruitment-and-talent-acquisition-firm/) overview shows how the options fit together.",
          ],
        },
      ],
    },
    relatedInsights: [
      { title: "What is recruitment process outsourcing (RPO)?", path: "/recruitment-process-outsourcing-rpo/" },
      { title: "RPO vs recruitment agency: which suits a scaling team?", path: "/rpo-vs-recruitment-agency/" },
    ],
    legalReviewRequired: false,
  },
  {
    slug: "graduate-schemes-and-early-careers-design-firm",
    categorySlug: "recruitment-and-talent-acquisition-firm",
    metaDescription: "Apex HR is a graduate recruitment firm designing graduate schemes and early-careers programmes that run across countries, from attraction to retention.",
    primaryKeyword: "graduate scheme design",
    heroSummary: "Graduate and early-careers programmes designed to run across countries, with fair assessment and a shared development path for every intake.",
    employerChallenge: "Graduate markets differ by country: academic calendars, qualifications, national service schemes and expectations of a first job all vary. Employers who copy one country's programme elsewhere often get poor applications, uneven assessment and early leavers.",
    furtherReading: "For a worked example in one market, see our UK guide to [designing a graduate scheme that attracts and retains talent](https://www.apexhrllc.co.uk/design-graduate-scheme-attracts-retains-uk-talent/).",
    businessOutcomes: [
      "A fair assessment process that works for applicants from different education systems",
      "A shared programme structure with local timing and entry routes",
      "A repeatable early-talent pipeline in each market"
    ],
    whatItIncludes: [
      "Programme design, including entry routes and rotations across countries",
      "Assessment design that compares candidates fairly across education systems",
      "Attraction and screening for early-careers candidates in each market",
      "Onboarding and early development planning"
    ],
    whenNeeded: [
      "Launching a graduate programme in a new country",
      "Running separate early-careers schemes that no longer match",
      "Building a regional or international rotation programme"
    ],
    whoWeSupport: "Employers building or improving graduate and early-careers programmes in one or more countries.",
    deliveryApproach: [
      "Define programme goals, countries and role profiles",
      "Design fair, structured assessment for each market",
      "Support attraction, screening and selection",
      "Plan onboarding, rotations and early development"
    ],
    engagementOptions: ["Full programme design and delivery", "Programme design only, delivered in-house"],
    whyApex: "Programmes are designed for recruitment and long-term development together, so an intake in one country can grow into roles across the business.",
    relatedServiceSlugs: ["permanent-recruitment-firm", "recruitment-process-outsourcing-rpo-firm", "learning-strategy-and-capability-development-firm"],
    relatedSectorSlugs: ["hr-company-for-professional-services", "hr-company-for-financial-services", "hr-company-for-engineers"],
    faqs: [
      {
        "id": "size",
        "question": "Can a small employer run an early-careers programme in more than one country?",
        "answer": "Yes. Programmes are scaled to the employer, from a small structured intake in one market to a larger multi-country scheme."
      }
    ],
    outOfScope: [
      "A guarantee of graduate hiring volumes, access to particular universities, or specific diversity outcomes",
      "Filling a single, individual permanent vacancy (see Permanent Recruitment)",
    ],
    differentiationNote:
      "This service is about designing and running a structured, repeatable early-careers programme (assessment, onboarding and development built for candidates with less work history) rather than filling one individual permanent vacancy.",
    additionalFaqs: [
      {
        "id": "universities",
        "question": "Do you have partnerships with universities in each country?",
        "answer": "No such partnerships are claimed. Programme design is built around your organisation's needs and sourcing channels in each market, without claimed university partnerships or guaranteed candidate volumes."
      },
      {
        "id": "graduate-vs-apprenticeship",
        "question": "Should every country offer the same entry route?",
        "answer": "Not necessarily. Some markets have strong apprenticeship, internship or national service schemes, while others rely on graduate hiring. Many employers keep one career path with different entry routes by country."
      },
      {
        "id": "assessment-centre",
        "question": "Can graduate assessment centres run online across countries?",
        "answer": "Yes. Virtual assessment centres can bring together candidates from several countries for a case study, group exercise, presentation and structured interview, each scored by trained assessors against the same criteria. Timing needs to suit each time zone."
      },
      {
        "id": "recruitment-timeline",
        "question": "When should graduate recruitment start in each market?",
        "answer": "It depends on the academic calendar and graduation dates, which differ between countries and hemispheres. Plan backwards from each start date, allowing time for attraction, assessment, offers and keeping in touch before joining."
      },
      {
        "id": "graduate-retention",
        "question": "How do international programmes keep their graduates?",
        "answer": "Through real work from the start, visible development such as rotations or international assignments, regular feedback, supportive managers and a clear role at the end of the programme. Staying in touch between offer and start reduces late withdrawals."
      }
    ],
    guide: {
      kicker: "Graduate and early careers recruitment explained",
      heading: "How to build a graduate scheme that attracts and keeps early-career talent",
      intro:
        "A graduate scheme is a planned route into the organisation, not a single recruitment campaign. The [CIPD's 2026 resourcing survey](https://www.cipd.org/en/about/press-releases/rtp-2026/) found that 43% of employers offer graduate programmes and 52% offer apprenticeships. The schemes that work well design attraction, assessment, onboarding and development as one joined-up programme.",
      sections: [
        {
          heading: "Start with workforce needs, not intake numbers",
          paragraphs: [
            "Begin with the roles and capabilities the organisation will need in three to five years, then decide how many early-career hires that implies and which entry routes fit: graduate programmes, apprenticeships, internships or school-leaver roles. Our comparison of [graduate schemes vs apprenticeships](https://www.apexhrllc.co.uk/graduate-schemes-vs-apprenticeships/) sets out the trade-offs.",
          ],
        },
        {
          heading: "Employer branding and graduate attraction",
          paragraphs: [
            "Early-career candidates compare employers on development, culture, flexibility and how they are treated during the process. A credible [employer brand and employee value proposition](/services/employer-branding-and-employee-value-proposition-evp-firm/), honest content from current graduates and a mix of university, social and job-board channels reach a broader pool than relying on a few campuses.",
          ],
        },
        {
          heading: "Fair, scalable assessment",
          paragraphs: [
            "Graduate roles attract high volumes: the [Institute of Student Employers](https://ise.org.uk/knowledge/insights/492/apprenticeships_rise_as_graduate_vacancies_drop_8) reported an average of 140 applications per graduate vacancy in each of its last two annual surveys. Screening and assessment therefore need to be efficient and fair, using criteria based on potential and skills rather than narrow proxies, situational or work-sample exercises and assessment centres scored consistently by trained assessors.",
          ],
        },
        {
          heading: "Onboarding from offer to first day",
          paragraphs: [
            "Months can pass between offer and start date. Regular contact, early access to the future team and practical pre-start information reduce late withdrawals. A structured induction then explains how the organisation works and what is expected in the first months.",
          ],
        },
        {
          heading: "Graduate development and retention",
          paragraphs: [
            "Rotations, real responsibility, mentoring and, where relevant, professional qualifications keep graduates engaged and build the capability the scheme was created for. Linking the programme to the organisation's [learning strategy and capability development](/services/learning-strategy-and-capability-development-firm/) makes development consistent beyond the first year.",
          ],
        },
        {
          heading: "Building a sustainable early-careers pipeline",
          paragraphs: [
            "Track application quality, diversity of the intake, offer-acceptance, completion of the programme and retention at two to three years, then refine each cycle. Larger or recurring intakes can be run through [recruitment process outsourcing (RPO)](/services/recruitment-process-outsourcing-rpo-firm/); individual entry-level vacancies outside a programme suit [permanent recruitment](/services/permanent-recruitment-firm/). See how early careers fits into the wider [recruitment and talent acquisition](/services/recruitment-and-talent-acquisition-firm/) lifecycle.",
          ],
        },
      ],
    },
    relatedInsights: [
      { title: "How to design a graduate scheme that attracts UK talent", path: "/design-graduate-scheme-attracts-retains-uk-talent/" },
      { title: "Graduate schemes vs apprenticeships: which is better?", path: "/graduate-schemes-vs-apprenticeships/" },
    ],
    legalReviewRequired: false,
  },

  // ---- Employment Law & Employee Relations ----
  {
    slug: "redundancy-and-restructuring-support-firm",
    categorySlug: "employment-law-and-employee-relations-firm",
    metaDescription: "Apex HR is a redundancy and restructuring firm helping multinational employers plan fair, well-documented processes that respect each country's rules.",
    primaryKeyword: "redundancy and restructuring support",
    heroSummary: "HR support for restructuring across several countries, planning one fair process while respecting each market's consultation and notice rules.",
    employerChallenge: "A restructuring that touches several countries runs into different rules on consultation, notice, severance and the role of works councils or unions. Announcing the same plan everywhere on the same day can breach local requirements and damage trust with the people who stay.",
    furtherReading: "For how the process runs in one country, see our UK guide to [the redundancy process step by step](https://www.apexhrllc.co.uk/redundancy-process-in-the-uk-an-employers-step-by-step-hr-guide/); other countries set their own rules.",
    businessOutcomes: [
      "A group-wide plan with a country-by-country timeline",
      "Better-documented processes in each affected market",
      "Clearer, more humane communication with affected employees everywhere"
    ],
    whatItIncludes: [
      "Restructuring planning across affected countries",
      "Guidance on consultation steps, including works councils and employee representatives",
      "Drafting support for communications and letters, adapted by country",
      "Briefing and support for local managers through the process"
    ],
    whenNeeded: [
      "A restructuring affects employees in more than one country",
      "Integrating teams after a cross-border merger or acquisition",
      "Closing or downsizing an overseas office"
    ],
    whoWeSupport: "Employers planning or managing redundancies or restructuring that affect people in one or more countries.",
    deliveryApproach: [
      "Understand the business case and which countries are affected",
      "Plan a fair process and a timeline that fits each market",
      "Support consultation and communication, locally and centrally",
      "Support managers through delivery, with local counsel where needed"
    ],
    engagementOptions: ["Full process support", "Documentation and planning only", "Manager coaching through an existing process"],
    whyApex: "This is HR process support, not legal advice. Apex HR recommends qualified legal review in each affected country for complex, large-scale or contested situations.",
    relatedServiceSlugs: ["tupe-advisory-firm", "outplacement-and-career-transition-services-firm", "employment-tribunal-hr-support-firm"],
    relatedSectorSlugs: ["hr-company-for-manufacturers", "hr-company-for-construction", "hr-company-for-distribution"],
    faqs: [
      {
        "id": "legal-advice",
        "question": "Does this replace legal advice in each country affected?",
        "answer": "No. This is practical HR process support. Redundancies, especially collective ones, should be reviewed by a qualified employment lawyer in each affected country."
      },
      {
        "id": "timeline",
        "question": "Why do restructuring timelines differ between countries?",
        "answer": "Consultation requirements, the involvement of works councils or unions, and notice rules vary by country and by the number of people affected, so timelines are planned market by market."
      }
    ],
    outOfScope: [
      "A determination of whether a specific redundancy or restructuring process is fair or lawful: this is a legal question for a qualified employment lawyer",
      "A guarantee that the process will avoid disputes, grievances or tribunal claims",
      "Setting or confirming statutory consultation thresholds or timescales: these differ by country and should be confirmed against current official guidance and in-country legal advice",
      "Ongoing support for departing employees after they leave (see Outplacement & Career Transition Services)",
    ],
    differentiationNote:
      "This service covers the HR process and people side of planning and running a redundancy or restructuring exercise: distinct from Outplacement & Career Transition Services, which supports employees after they leave, and from TUPE Advisory, which applies specifically to business transfers rather than headcount reduction. Management remains responsible for the underlying business decision and any legal sign-off; Apex HR does not determine whether a process is fair or lawful.",
    additionalFaqs: [
      {
        "id": "management-responsibility",
        "question": "Who is responsible for the restructuring decision in each country?",
        "answer": "The employer is responsible for the business decision and for making sure the process is lawful in each country, informed by qualified legal advice. Apex HR provides HR process and documentation support, not a legal determination of fairness."
      }
    ],
    legalReviewRequired: true,
  },
  {
    slug: "tupe-advisory-firm",
    categorySlug: "employment-law-and-employee-relations-firm",
    metaDescription: "Apex HR is a TUPE and business transfer advisory firm helping employers manage employee transfers across countries, with clear process and communication.",
    primaryKeyword: "TUPE advisory",
    heroSummary: "HR support for business transfers in any country, including UK TUPE (Transfer of Undertakings (Protection of Employment)) transfers and transfers under the EU Acquired Rights Directive or similar local rules, covering process, communication and integration.",
    employerChallenge: "Cross-border deals and outsourcing contracts can move employees between employers in several countries at once. Whether staff transfer automatically, on what terms and with what consultation depends on local law, so one transaction can involve several different transfer regimes.",
    furtherReading: "Our UK article gives a [TUPE transfer checklist for before, during and after a business transfer](https://www.apexhrllc.co.uk/tupe-transfer-checklist-hr-steps-before-during-and-after-a-business-transfer-in-uk/).",
    businessOutcomes: [
      "A transfer plan that shows what applies in each country",
      "Less uncertainty for employees moving to a new employer",
      "Smoother integration of transferred teams into your organisation"
    ],
    whatItIncludes: [
      "Transfer planning and documentation support by country",
      "Employee communication and consultation support",
      "Post-transfer integration and harmonisation planning"
    ],
    whenNeeded: [
      "Buying or selling a business with employees in more than one country",
      "Winning or losing an outsourced service contract",
      "Integrating transferred employees into existing teams"
    ],
    whoWeSupport: "Employers in a business transfer or service change where TUPE, the EU Acquired Rights Directive or other employee-transfer rules may apply.",
    deliveryApproach: [
      "Understand the transaction and the countries involved",
      "Plan communication and consultation for each affected group",
      "Support the transfer process and documentation",
      "Support integration after the transfer"
    ],
    engagementOptions: ["Full transfer support", "Communication and integration support only"],
    whyApex: "This is HR process and communication support alongside your legal advisers. Whether and how transfer rules apply must be confirmed with a qualified employment lawyer in each country.",
    relatedServiceSlugs: ["redundancy-and-restructuring-support-firm", "organisation-design-firm", "ma-people-due-diligence-and-post-merger-integration-firm"],
    relatedSectorSlugs: ["hr-company-for-care-homes", "hr-company-for-construction", "hr-company-for-distribution"],
    faqs: [
      {
        "id": "legal",
        "question": "Does Apex HR decide whether transfer rules apply?",
        "answer": "No. Apex HR provides HR process and communication support. Whether TUPE or another country's transfer rules apply should be assessed by a qualified employment lawyer in that jurisdiction."
      }
    ],
    outOfScope: [
      "The legal determination of whether TUPE applies to a specific transaction: this is a legal question for a qualified employment lawyer",
      "Drafting or advising on the legal transfer agreement itself",
      "A guarantee of a smooth or dispute-free transfer",
    ],
    differentiationNote:
      "TUPE Advisory applies specifically to business, contract or service transfers where TUPE may be relevant: distinct from Redundancy & Restructuring Support, which applies to headcount reduction rather than a change of employer, though the two are sometimes relevant to the same wider transaction.",
    additionalFaqs: [
      {
        "id": "applies-always",
        "question": "Do employees transfer automatically in every country?",
        "answer": "Not necessarily. Rules differ between countries and depend on the facts of the transaction. Apex HR supports the HR process around a transfer; the legal position should be confirmed with a qualified employment lawyer."
      }
    ],
    legalReviewRequired: true,
  },
  {
    slug: "workplace-investigations-firm",
    categorySlug: "employment-law-and-employee-relations-firm",
    metaDescription: "Apex HR is a workplace investigations firm examining grievance and misconduct concerns for employers in any country, outside internal reporting lines.",
    primaryKeyword: "workplace investigations",
    heroSummary: "Workplace investigations run by someone outside your reporting lines, including concerns in overseas offices that head office cannot investigate impartially.",
    employerChallenge: "When a concern is raised in a distant office, local managers may be too close to the people involved and head office too far away to understand the context. Language, culture and differing local procedures add to the risk of an investigation that is unfair or poorly recorded.",
    businessOutcomes: [
      "A structured, well-documented investigation wherever the concern arose",
      "A fairer process, run outside the local reporting line",
      "A clearer factual basis for the decision that follows"
    ],
    whatItIncludes: [
      "Scoping and terms of reference, with local procedure in mind",
      "Interviews and evidence gathering, in person or remotely",
      "A clear, factual written report"
    ],
    whenNeeded: [
      "A grievance or conduct concern has been raised in an overseas team",
      "Local managers are too close to those involved",
      "The concern involves a country manager or other senior person"
    ],
    whoWeSupport: "Employers in any country who need a structured investigation carried out by someone outside their internal reporting lines.",
    deliveryApproach: [
      "Agree scope, terms of reference and any local procedural steps",
      "Interview witnesses and gather evidence consistently, across time zones if needed",
      "Produce a clear, factual report",
      "Hand findings back for your decision"
    ],
    engagementOptions: ["Full investigation support", "Investigation support alongside internal HR"],
    whyApex: "The investigator's role is to establish the facts fairly and consistently, wherever the concern arose. The decision that follows remains yours, informed by the findings and appropriate advice.",
    relatedServiceSlugs: ["workplace-mediation-and-conflict-resolution-firm", "employment-tribunal-hr-support-firm", "hr-compliance-audit-firm"],
    relatedSectorSlugs: ["hr-company-for-professional-services", "hr-company-for-care-homes", "hr-company-for-education"],
    faqs: [
      {
        "id": "outcome",
        "question": "Who decides the outcome of an investigation in our overseas office?",
        "answer": "You do. An investigation establishes the facts. Any disciplinary or other decision remains the employer's, informed by the findings and advice in the relevant country."
      }
    ],
    outOfScope: [
      "A guarantee of complete confidentiality: information may need to be shared as part of a fair process, and this is explained at the outset",
      "A guarantee of legal privilege over the investigation or its findings",
      "The disciplinary or other management decision: this remains the employer's",
      "Any criminal investigation or law-enforcement authority",
      "A guarantee of a particular finding or outcome",
    ],
    differentiationNote:
      "An investigation is fact-finding (establishing what happened in relation to a specific concern), distinct from Workplace Mediation & Conflict Resolution, which is a facilitated conversation aimed at resolving a relationship rather than establishing facts. The two are sometimes used in sequence, but serve different purposes.",
    additionalFaqs: [
      {
        "id": "confidentiality",
        "question": "How is confidentiality handled during an investigation?",
        "answer": "Information is handled sensitively and shared only with those who need it, but complete confidentiality cannot be guaranteed: a fair process may require sharing relevant information with the people involved, and this is explained before the investigation begins."
      },
      {
        "id": "privilege",
        "question": "Is an investigation report protected by legal privilege?",
        "answer": "Not automatically. Legal privilege depends on how and by whom an investigation is commissioned, and the rules differ between countries, so confirm it with a qualified employment lawyer if it matters."
      }
    ],
    legalReviewRequired: true,
  },
  {
    slug: "workplace-mediation-and-conflict-resolution-firm",
    categorySlug: "employment-law-and-employee-relations-firm",
    metaDescription: "Apex HR is a workplace mediation firm helping employers resolve conflict between employees or teams, including in distributed and cross-cultural teams.",
    primaryKeyword: "workplace mediation",
    heroSummary: "Facilitated mediation for conflict between colleagues or teams, including disputes in remote and cross-cultural teams, led by someone outside your reporting lines.",
    employerChallenge: "In international teams, conflict is often fed by distance, time zones and different expectations about directness and hierarchy. Left alone, it affects performance and retention long before anyone raises a formal complaint.",
    furtherReading: "Our UK article on [what employee relations means in HR](https://www.apexhrllc.co.uk/what-is-employee-relations-in-hr-a-guide-for-uk-employers/) explains where mediation fits.",
    businessOutcomes: [
      "A structured route to discussing conflict and working towards resolution",
      "A chance to settle disputes before they turn into formal grievances",
      "Better working relationships across locations and cultures"
    ],
    whatItIncludes: [
      "Facilitated mediation sessions, in person or by video",
      "Preparation with each party before the joint session",
      "Support agreeing a way forward, where the parties reach one"
    ],
    whenNeeded: [
      "Ongoing conflict between colleagues in different offices or countries",
      "A working relationship has broken down and is affecting a team",
      "Before a dispute moves into a formal grievance procedure"
    ],
    whoWeSupport: "Employers looking for a structured way to address workplace conflict, including in remote, multi-site and international teams.",
    deliveryApproach: [
      "Hear the situation from each party",
      "Prepare each party for mediation",
      "Facilitate the session, in person or remotely",
      "Support next steps where the parties agree them"
    ],
    engagementOptions: ["Single mediation session", "Ongoing conflict-resolution support for a team"],
    whyApex: "The mediator sits outside the reporting lines involved and is used to working across cultures, which can make it easier for both parties to speak openly.",
    relatedServiceSlugs: ["workplace-investigations-firm", "employee-experience-strategy-firm", "leadership-and-management-training-firm"],
    relatedSectorSlugs: ["hr-company-for-professional-services", "hr-company-for-healthcare", "hr-company-for-education"],
    faqs: [
      {
        "id": "voluntary",
        "question": "Do both parties have to agree to mediation?",
        "answer": "Mediation works best when everyone takes part voluntarily and in good faith. This is discussed and agreed with each party before a session is arranged."
      }
    ],
    outOfScope: [
      "A guarantee that mediation will resolve the conflict or that parties will reach agreement",
      "A determination of who is right or wrong: mediation is not an investigation or a disciplinary process",
      "Legal advice on any underlying employment-law question raised during a session",
      "Suitability for every workplace dispute: mediation is not always the appropriate route, and this is assessed before proceeding",
    ],
    differentiationNote:
      "Mediation is a facilitated conversation aimed at helping parties find their own way forward: distinct from Workplace Investigations, which establishes facts about a specific concern, and from formal legal advice. Not every workplace dispute is suitable for mediation; suitability is assessed as part of scoping.",
    additionalFaqs: [
      {
        "id": "guaranteed-resolution",
        "question": "Will mediation resolve the dispute?",
        "answer": "Not always. Mediation gives the parties a structured opportunity to work towards a resolution, but the outcome depends on them and cannot be guaranteed."
      },
      {
        "id": "suitable-for-all",
        "question": "When is mediation the wrong approach?",
        "answer": "Mediation is not appropriate for every dispute, for example where a serious allegation needs to be investigated. Suitability is assessed before going ahead."
      }
    ],
    legalReviewRequired: true,
  },
  {
    slug: "employment-tribunal-hr-support-firm",
    categorySlug: "employment-law-and-employee-relations-firm",
    metaDescription: "Apex HR is an employment dispute HR support firm organising evidence for tribunal and labour court claims, with appointed legal advisers where applicable.",
    primaryKeyword: "employment tribunal HR support",
    heroSummary: "HR evidence and process support for employers facing an employment tribunal, labour court or other employment claim in any country, working alongside your lawyers.",
    employerChallenge: "Employment claims are heard by different bodies in different countries, from tribunals and labour courts to conciliation services. When a claim arrives in an overseas office, the HR records needed to respond may be scattered, incomplete or in another language.",
    furtherReading: "Our UK article covers [how HR teams can reduce tribunal risk before a dispute escalates](https://www.apexhrllc.co.uk/how-hr-teams-can-reduce-employment-tribunal-risk-before-a-dispute-escalates-in-uk/).",
    businessOutcomes: [
      "An organised HR record to support your legal team",
      "Less pressure on local managers during proceedings",
      "Clearer coordination between HR, head office and local counsel"
    ],
    whatItIncludes: [
      "Gathering and organising HR documents from the relevant country",
      "Preparing timelines and helping witnesses set out their accounts",
      "Coordinating with your local legal representation"
    ],
    whenNeeded: [
      "A claim has been filed against one of your entities",
      "Preparing HR evidence before a hearing, conciliation or settlement discussion"
    ],
    whoWeSupport: "Employers responding to an employment claim in any country who need HR-side coordination and evidence support.",
    deliveryApproach: [
      "Understand the claim, the forum and the evidence held",
      "Gather and organise relevant HR records",
      "Support timeline and witness preparation",
      "Coordinate with your legal representation throughout"
    ],
    engagementOptions: ["Full tribunal support", "Documentation and evidence preparation only"],
    whyApex: "This service supports your lawyers with HR process and evidence. It is not legal representation before any tribunal, court or conciliation body.",
    relatedServiceSlugs: ["workplace-investigations-firm", "redundancy-and-restructuring-support-firm", "hr-compliance-audit-firm"],
    relatedSectorSlugs: ["hr-company-for-professional-services", "hr-company-for-manufacturers", "hr-company-for-care-homes"],
    faqs: [
      {
        "id": "represent",
        "question": "Does Apex HR represent us before a tribunal or labour court?",
        "answer": "No. Apex HR provides HR-side support and evidence preparation. Representation should come from a qualified lawyer in the relevant country."
      }
    ],
    outOfScope: [
      "Legal strategy or advice on the merits of the claim",
      "Legal representation at a tribunal or labour court: this should come from a qualified lawyer in the relevant country",
      "Drafting tribunal pleadings or other formal legal filings",
      "Predicting or guaranteeing the outcome of a tribunal claim",
      "Any claim of legal privilege over materials Apex HR prepares",
    ],
    differentiationNote:
      "This service supports the HR and evidence-organisation side of a tribunal claim, working alongside your appointed legal representation: distinct from Workplace Investigations (fact-finding before a claim arises) and from the legal representation itself, which remains your solicitor or barrister's responsibility.",
    additionalFaqs: [
      {
        "id": "privilege",
        "question": "Are documents Apex HR prepares covered by legal privilege?",
        "answer": "Not automatically. Legal privilege depends on how materials are prepared and by whom, and the rules vary by country, so confirm it with your legal representation."
      }
    ],
    legalReviewRequired: true,
  },
  {
    slug: "outplacement-and-career-transition-services-firm",
    categorySlug: "employment-law-and-employee-relations-firm",
    metaDescription: "Apex HR is an outplacement firm supporting departing employees in any country into their next career step after redundancy or restructuring.",
    primaryKeyword: "outplacement support",
    heroSummary: "Career transition support for people leaving after a restructuring, in the countries and job markets where they will look for their next role.",
    employerChallenge: "When a restructuring reaches several countries, departing employees face very different job markets, and a single generic package rarely fits. How people are treated on the way out is watched closely by the colleagues who stay and by candidates you will want to hire later.",
    businessOutcomes: [
      "A respectful exit experience in every affected country",
      "Greater trust among the employees who remain",
      "A stronger employer reputation during workforce change"
    ],
    whatItIncludes: [
      "One-to-one career transition support, in person or remotely",
      "CV, interview and job-search guidance for the person's local market",
      "Practical help planning the next step, including career change"
    ],
    whenNeeded: [
      "Running a redundancy or restructuring in one or more countries",
      "Closing an overseas office or team"
    ],
    whoWeSupport: "Employers who want to support people leaving through redundancy or restructuring, wherever they are based.",
    deliveryApproach: [
      "Understand who is leaving, where and what they need",
      "Provide one-to-one career transition support",
      "Support practical job-search activity in each local market",
      "Check in during the transition period"
    ],
    engagementOptions: ["Individual outplacement support", "Group outplacement programme for larger exercises"],
    whyApex: "Support is personal and matched to the job market each person is returning to, not a generic careers pack handed over at the exit meeting.",
    relatedServiceSlugs: ["redundancy-and-restructuring-support-firm", "employee-experience-strategy-firm", "permanent-recruitment-firm"],
    relatedSectorSlugs: ["hr-company-for-manufacturers", "hr-company-for-financial-services", "hr-company-for-distribution"],
    faqs: [
      {
        "id": "who-pays",
        "question": "Is outplacement paid for by the employer?",
        "answer": "Usually, yes. Employers fund outplacement as part of supporting people through a redundancy or restructuring."
      }
    ],
    outOfScope: [
      "A guarantee of interviews, job offers or placement into a new role",
      "A specific guaranteed timescale for finding new employment",
      "Access to a particular set of employers or vacancies",
      "Automatic entry into Apex HR's candidate or talent-pool database: participants are never added without their own informed agreement",
    ],
    differentiationNote:
      "This service supports employees during their transition to new employment after a decision has been made, distinct from Redundancy & Restructuring Support, which covers the HR process of planning and running the redundancy or restructuring itself. Any move for a participant into Apex HR's own candidate pathways happens only with the participant's informed, separate agreement, never automatically.",
    additionalFaqs: [
      {
        "id": "database",
        "question": "Will departing employees be added to Apex HR's candidate database?",
        "answer": "No. Participants are never added to Apex HR's talent pool or candidate database without their own informed, separate agreement."
      },
      {
        "id": "guarantee",
        "question": "Can outplacement promise a new job?",
        "answer": "No. Outplacement provides practical career transition support. It cannot guarantee interviews, offers, placement or a timescale for finding new work."
      }
    ],
    legalReviewRequired: false,
  },
  {
    slug: "industrial-relations-and-trade-union-negotiations-firm",
    categorySlug: "employment-law-and-employee-relations-firm",
    metaDescription: "Apex HR is an industrial relations firm helping employers prepare for union negotiations and works council consultation across different countries.",
    primaryKeyword: "industrial relations support",
    heroSummary: "Support preparing for negotiations with trade unions, works councils and other employee representatives, in countries with very different industrial relations systems.",
    employerChallenge: "Industrial relations work differently from one country to the next: sector-wide bargaining in some, works councils with consultation rights in others, and company-level union recognition elsewhere. Employers entering a new market often discover these obligations only when a change is already planned.",
    furtherReading: "For background, read our UK guide to [what industrial relations means in HR](https://www.apexhrllc.co.uk/what-is-industrial-relations-in-hr-a-guide-for-uk-employers/).",
    businessOutcomes: [
      "Better-prepared negotiation and consultation positions",
      "More consistent engagement with representatives across countries",
      "A structured approach that may help reduce avoidable disputes"
    ],
    whatItIncludes: [
      "Negotiation preparation and briefing support",
      "Guidance on consultation with unions, works councils and employee representatives",
      "Support during ongoing engagement with representatives"
    ],
    whenNeeded: [
      "Preparing for a pay or terms negotiation",
      "Planning a change that needs consultation with a works council or union",
      "Entering a country with collective bargaining arrangements you have not handled before"
    ],
    whoWeSupport: "Employers dealing with trade unions, works councils or other employee representatives in one or more countries.",
    deliveryApproach: [
      "Understand the industrial relations context in each country",
      "Prepare negotiation positions and briefing materials",
      "Support the negotiation or consultation process",
      "Review outcomes and next steps"
    ],
    engagementOptions: ["Negotiation preparation support", "Ongoing industrial relations advisory"],
    whyApex: "This is HR support for your preparation and process. Collective bargaining and consultation obligations differ by country and should be confirmed with a qualified employment lawyer.",
    relatedServiceSlugs: ["redundancy-and-restructuring-support-firm", "employee-engagement-surveys-and-action-planning-firm", "reward-strategy-firm"],
    relatedSectorSlugs: ["hr-company-for-manufacturers", "hr-company-for-distribution", "hr-company-for-construction"],
    faqs: [
      {
        "id": "recognised",
        "question": "Is this only for employers with a recognised union?",
        "answer": "No. It also helps employers dealing with works councils or other employee representatives, and those preparing for representation in a new country."
      }
    ],
    outOfScope: [
      "Acting as legal counsel, or as the trade union itself",
      "A guarantee of reaching agreement or avoiding industrial action",
      "A guarantee of improved union relations",
      "A guarantee of confidentiality in every circumstance",
      "A guarantee of a specific negotiation result",
    ],
    differentiationNote:
      "This service covers employer-side preparation and process support for engaging with a recognised trade union or works council on collective matters: distinct from Workplace Mediation & Conflict Resolution, which addresses individual or team-level conflict, and from Redundancy & Restructuring Support, which covers organisational change rather than ongoing collective engagement.",
    additionalFaqs: [
      {
        "id": "not-legal-counsel",
        "question": "Does Apex HR negotiate on our behalf as legal counsel?",
        "answer": "No. Apex HR supports your own preparation and process as the employer. It does not act as your legal counsel or for the trade union, and questions about collective bargaining obligations should be confirmed with a qualified employment lawyer in the relevant country."
      }
    ],
    legalReviewRequired: true,
  },
  {
    slug: "skilled-worker-sponsorship-hr-support-firm",
    categorySlug: "employment-law-and-employee-relations-firm",
    metaDescription: "Apex HR is a work visa and sponsorship HR firm supporting employers in any country with sponsored international hires, alongside qualified immigration advisers.",
    primaryKeyword: "work visa sponsorship HR support",
    heroSummary: "HR process support for employers moving international hires into a new country on a work visa or permit, working alongside qualified immigration advisers.",
    employerChallenge: "Every country runs its own work-permit system, whether that is the UK Skilled Worker route, a US employment visa, a Gulf work permit tied to the employer or an EU skilled-worker permit. Each brings employer duties on records, reporting and onboarding that sit alongside the immigration application itself.",
    businessOutcomes: [
      "Clearer internal processes for sponsored hires in each country",
      "Better-organised right-to-work and sponsorship records",
      "Smoother relocation and onboarding for international hires"
    ],
    whatItIncludes: [
      "Guidance on internal HR processes for sponsored employees",
      "Right-to-work and record-keeping support",
      "Relocation and onboarding support for international hires"
    ],
    whenNeeded: [
      "Moving an international hire into a new country for the first time",
      "Scaling international hiring across several countries",
      "Reviewing how sponsorship records are kept"
    ],
    whoWeSupport: "Employers who sponsor, or plan to sponsor, work visas or permits for people moving between countries.",
    deliveryApproach: [
      "Understand current and planned international moves",
      "Review internal HR processes and record-keeping",
      "Support relocation and onboarding for sponsored employees",
      "Refer immigration questions to qualified advisers"
    ],
    engagementOptions: ["HR process review", "Ongoing sponsorship HR support"],
    whyApex: "This is HR process support only. Visa applications, immigration compliance and status questions must be handled by a qualified immigration adviser or lawyer in the relevant country.",
    relatedServiceSlugs: ["hr-compliance-audit-firm", "employee-handbooks-and-hr-policies-firm", "permanent-recruitment-firm"],
    relatedSectorSlugs: ["hr-company-for-it", "hr-company-for-healthcare", "hr-company-for-life-sciences"],
    faqs: [
      {
        "id": "immigration-advice",
        "question": "Can Apex HR advise on visa eligibility?",
        "answer": "No. This is HR process support alongside your qualified immigration adviser. Apex HR does not give immigration or visa legal advice in any country."
      }
    ],
    outOfScope: [
      "Determining whether a specific individual qualifies for a work visa or permit: this is an immigration-law question",
      "Guaranteeing a sponsor licence, visa approval or any immigration outcome",
      "Current salary thresholds, quotas, fees or processing times: these change and should be confirmed against current official government guidance in each country",
      "Acting as an immigration adviser or government body",
    ],
    differentiationNote:
      "Employer sponsorship and an individual's work visa are related but distinct: sponsorship obligations sit with the employer, while eligibility for the visa itself is determined by the relevant immigration authority (for example the UK Home Office, US Citizenship and Immigration Services or a Gulf ministry of labour) for each individual. This service supports the employer's HR processes around sponsorship, not the individual immigration application or determination.",
    additionalFaqs: [
      {
        "id": "visa-vs-sponsorship",
        "question": "What is the difference between sponsorship and a work visa?",
        "answer": "Sponsorship describes the employer's duties and processes when supporting a worker's application; the visa or permit is the individual's immigration status, decided by the relevant authority. Apex HR supports the employer's HR side, not visa decisions."
      }
    ],
    legalReviewRequired: true,
  },

  // ---- Organisation Development & Change Management ----
  {
    slug: "organisation-design-firm",
    categorySlug: "organisation-development-and-change-management-firm",
    metaDescription: "Apex HR is an organisation design firm helping international employers decide how to structure teams across countries, regions and head office.",
    primaryKeyword: "organisation design",
    heroSummary: "Organisation design for businesses working across countries: what sits at head office, what sits in each region or market, and who decides what.",
    employerChallenge: "As a business adds countries, structures tend to grow by accident. Country managers report to different people, functions are duplicated in each market, and nobody is sure whether a decision belongs to head office, the region or the local team.",
    businessOutcomes: [
      "A structure that fits how you operate across countries",
      "Clear reporting lines between head office, regions and local teams",
      "Less duplication of roles and functions between markets"
    ],
    whatItIncludes: [
      "Analysis of the current structure in each country and at the centre",
      "Options for global, regional and local operating models",
      "Role definitions and decision rights for the target structure",
      "Planning for the move to the new structure"
    ],
    whenNeeded: [
      "Growth into new countries has outpaced the current structure",
      "Head office and local teams disagree about who decides what",
      "Planning a regional hub or shared service centre"
    ],
    whoWeSupport: "Employers whose structure needs to change as they grow across countries, regions or business lines.",
    deliveryApproach: [
      "Understand strategy, markets and the current structure",
      "Develop options for the global, regional and local split",
      "Agree the preferred design, roles and decision rights",
      "Plan the transition and its communication in each country"
    ],
    engagementOptions: ["Structure review and design", "Design plus transition support"],
    whyApex: "Design work starts from your strategy and how work actually flows between countries, not from a generic multinational org chart.",
    relatedServiceSlugs: ["change-management-firm", "strategic-workforce-planning-firm", "competency-frameworks-firm"],
    relatedSectorSlugs: ["hr-company-for-professional-services", "hr-company-for-it", "hr-company-for-financial-services"],
    faqs: [
      {
        "id": "redundancy",
        "question": "Does redesigning an international structure mean redundancies?",
        "answer": "Not necessarily. Many designs change reporting lines and roles without reducing headcount. Where redundancies are involved, they are planned separately and carefully, in line with each country's rules."
      }
    ],
    outOfScope: [
      "Legal advice on changing employment terms or contracts: this should be obtained from a qualified employment lawyer alongside any structural change.",
      "An assumption that redesign automatically requires redundancies: many structural changes involve no headcount reduction.",
      "Final decisions on organisational structure: these remain with your leadership team, with Apex HR providing analysis, options and design support.",
      "Guaranteed efficiency, productivity or cost savings from a new structure.",
    ],
    differentiationNote:
      "Organisation Design focuses on the structure itself: roles, reporting lines, accountability and decision rights. Change Management, a related service, focuses on how people move through a transition once a new structure or way of working has been agreed.",
    additionalFaqs: [
      {
        "id": "decision-rights",
        "question": "Why do decision rights matter in a multi-country structure?",
        "answer": "Decision rights set out who decides what: head office, a regional lead or the local team. Agreeing them alongside reporting lines reduces duplicated effort and slow decisions between countries."
      },
      {
        "id": "final-say",
        "question": "Who makes the final decision on the new structure?",
        "answer": "Your leadership team. Apex HR provides analysis and design options; final decisions on organisational structure remain with you."
      }
    ],
    legalReviewRequired: false,
  },
  {
    slug: "change-management-firm",
    categorySlug: "organisation-development-and-change-management-firm",
    metaDescription: "Apex HR is a change management firm helping employers plan the people side of change across countries through communication, engagement and adoption planning.",
    primaryKeyword: "change management",
    heroSummary: "Change management for organisations rolling out change across countries, planning communication, engagement and adoption so each market comes with you.",
    employerChallenge: "A change designed at head office often lands differently in each country. Language, local consultation requirements, works councils and different working cultures all affect how people respond, and a single global announcement rarely works everywhere.",
    businessOutcomes: [
      "A change plan that works for each country as well as the centre",
      "Stronger employee engagement through the transition",
      "Local managers equipped to lead the change in their teams"
    ],
    whatItIncludes: [
      "Change impact assessment by country and team",
      "Communication and engagement planning, adapted for local audiences",
      "Coaching and support for local managers through delivery"
    ],
    whenNeeded: [
      "Rolling out a new system, policy or way of working in several countries",
      "A previous global change met resistance in some markets",
      "Managing change alongside a restructure or acquisition"
    ],
    whoWeSupport: "Employers planning or delivering significant change across teams, sites or countries.",
    deliveryApproach: [
      "Assess the scope and impact of the change in each market",
      "Plan communication and engagement for each audience",
      "Support local managers through delivery",
      "Track adoption by country and adjust"
    ],
    engagementOptions: ["Change planning support", "Full change delivery support"],
    whyApex: "Change management here focuses on the people side of change in each country, alongside the project plan rather than in place of it.",
    relatedServiceSlugs: ["organisation-design-firm", "culture-transformation-firm", "employee-experience-strategy-firm"],
    relatedSectorSlugs: ["hr-company-for-professional-services", "hr-company-for-manufacturers", "hr-company-for-it"],
    faqs: [
      {
        "id": "size",
        "question": "Is change management only for large global programmes?",
        "answer": "No. The same principles apply to smaller changes in one or two countries, scaled to fit."
      }
    ],
    outOfScope: [
      "Guaranteed employee acceptance, adoption rates or elimination of resistance to change.",
      "Project management of the underlying business change itself, such as IT delivery, systems implementation or construction: this sits with your project or programme management function.",
      "Guaranteed delivery timescales for the wider change initiative.",
      "Guaranteed project success: outcomes depend on many factors beyond the people-change workstream.",
    ],
    differentiationNote:
      "Change Management here covers the people side of change: communication, engagement, readiness and adoption support. It is not project management of the underlying change itself, and it is distinct from Organisation Design, which focuses on the target structure rather than how people move through the transition to it.",
    additionalFaqs: [
      {
        "id": "project-management",
        "question": "Does change management replace our project managers?",
        "answer": "No. Apex HR's change management support focuses on the people side, such as communication, engagement and manager support. It works alongside, not in place of, project or programme management for the change itself."
      },
      {
        "id": "resistance",
        "question": "Can you make sure every country accepts the change?",
        "answer": "No. Apex HR cannot guarantee acceptance, adoption rates or the elimination of resistance. The aim is a structured, well-communicated process that gives the change the best practical chance in each market."
      }
    ],
    legalReviewRequired: false,
  },
  {
    slug: "culture-transformation-firm",
    categorySlug: "organisation-development-and-change-management-firm",
    metaDescription: "Apex HR is a culture transformation firm helping international employers build a shared culture across countries while respecting local ways of working.",
    primaryKeyword: "culture transformation",
    heroSummary: "Culture work for organisations spread across countries, building a shared way of working that still respects local norms.",
    employerChallenge: "Global values statements often read well at head office and mean little in a distant office. Each country develops its own habits, and after acquisitions or rapid expansion a business can end up with several cultures under one name.",
    businessOutcomes: [
      "An honest picture of how culture differs between countries and teams",
      "A small set of shared behaviours that make sense in every market",
      "Closer alignment between stated values and daily experience"
    ],
    whatItIncludes: [
      "Culture diagnosis with input from employees in each country",
      "Definition of shared behaviours, with room for local expression",
      "Practical initiatives led by local and global leaders"
    ],
    whenNeeded: [
      "Values mean different things in different countries",
      "After an acquisition brings in teams with their own culture",
      "Engagement results vary sharply between markets"
    ],
    whoWeSupport: "Employers with teams in several countries who want a shared culture without ignoring local ways of working.",
    deliveryApproach: [
      "Diagnose culture in each country, with employee input",
      "Agree the shared behaviours that matter most",
      "Design practical initiatives for leaders to own",
      "Review progress across markets over time"
    ],
    engagementOptions: ["Culture diagnosis", "Diagnosis plus ongoing transformation support"],
    whyApex: "Work starts with an honest look at how culture differs across your countries, rather than assuming head office's view is the whole picture.",
    relatedServiceSlugs: ["change-management-firm", "employee-experience-strategy-firm", "leadership-and-management-training-firm"],
    relatedSectorSlugs: ["hr-company-for-it", "hr-company-for-startups-and-scale-ups", "hr-company-for-professional-services"],
    faqs: [
      {
        "id": "quick-fix",
        "question": "How long does it take to build a shared culture across countries?",
        "answer": "Real culture change takes sustained effort, and longer when teams are spread across countries. Apex HR does not promise a quick fix and focuses on practical, visible initiatives."
      }
    ],
    outOfScope: [
      "Guaranteed improvements to engagement, retention or productivity.",
      "Psychological diagnosis or assessment of individual employees.",
      "Culture change delivered independently of leadership behaviour: genuine culture change depends on visible leadership commitment, not an external initiative alone.",
      "A single workshop, away-day or values document, presented on its own as complete culture transformation.",
    ],
    differentiationNote:
      "Culture Transformation focuses on how the organisation actually behaves day to day: leadership signals, working practices and lived experience. It is distinct from Employee Experience & Engagement, which focuses more specifically on structured listening and the end-to-end employee journey.",
    additionalFaqs: [
      {
        "id": "leadership-role",
        "question": "Who leads culture change in an international business?",
        "answer": "Leaders at every level, from the executive team to country managers. Culture is shaped by leadership behaviour more than any initiative, so the work supports leaders rather than imposing culture independently of them."
      },
      {
        "id": "psychological",
        "question": "Will individual employees be psychologically assessed?",
        "answer": "No. The work looks at organisational culture, systems and behaviours as a whole, not psychological assessment of individual employees."
      }
    ],
    legalReviewRequired: false,
  },
  {
    slug: "ma-people-due-diligence-and-post-merger-integration-firm",
    categorySlug: "organisation-development-and-change-management-firm",
    metaDescription: "Apex HR is an M&A people due diligence firm assessing workforce risk in cross-border deals and planning integration across countries afterwards.",
    primaryKeyword: "M&A people due diligence",
    heroSummary: "People due diligence and integration support for Mergers and Acquisitions (M&A), including cross-border deals where the target employs people in several countries.",
    employerChallenge: "In a cross-border deal, workforce risk sits in different employment laws, contracts, benefit plans and union or works council arrangements in each country. It is often under-assessed before signing and then surfaces as culture clashes, duplicated roles and key people leaving after completion.",
    furtherReading: "Our UK article gives an [HR due diligence checklist for mergers and acquisitions](https://www.apexhrllc.co.uk/hr-due-diligence-checklist-for-mergers-and-acquisitions-in-uk/).",
    businessOutcomes: [
      "A country-by-country view of people risk before the deal",
      "An integration plan that covers each country involved",
      "Better retention of key people through integration"
    ],
    whatItIncludes: [
      "People due diligence across the target's countries",
      "Review of contracts, benefits, representation and key-person risk",
      "Integration planning across structure, culture and HR processes",
      "Support through the integration period"
    ],
    whenNeeded: [
      "Buying or merging with a business that employs people abroad",
      "Planning integration of teams in several countries"
    ],
    whoWeSupport: "Organisations doing deals, especially cross-border ones, that need people-focused due diligence and integration support.",
    deliveryApproach: [
      "Review the target's people risk in each country",
      "Report findings to inform the transaction",
      "Plan integration across structure, culture and process",
      "Support delivery through the integration period"
    ],
    engagementOptions: ["Due diligence review only", "Due diligence plus integration support"],
    whyApex: "This is HR and organisational due diligence alongside your legal and financial advisers in each jurisdiction, not a substitute for them.",
    relatedServiceSlugs: ["organisation-design-firm", "change-management-firm", "tupe-advisory-firm"],
    relatedSectorSlugs: ["hr-company-for-professional-services", "hr-company-for-financial-services", "hr-company-for-it"],
    faqs: [
      {
        "id": "scope",
        "question": "How does people due diligence fit with the other deal workstreams?",
        "answer": "It covers people and organisational risk and runs alongside financial, legal and tax due diligence, feeding findings into the same deal process."
      }
    ],
    outOfScope: [
      "Financial, legal, tax or investment due diligence: these should be provided by your qualified financial, legal and tax advisers.",
      "Valuation of the business or certification of transaction risk.",
      "Guarantees of deal completion or successful integration outcomes.",
      "Legal conclusions about employee transfers or liabilities, including TUPE: these require advice from a qualified employment lawyer.",
    ],
    differentiationNote:
      "This service covers people-related due diligence and post-merger integration specifically: workforce information, organisational structure, culture and leadership considerations. It works alongside, and does not replace, financial, legal, tax and transaction-professional advice, and is distinct from Change Management, which supports the people side of change more generally rather than the specific context of a merger or acquisition.",
    additionalFaqs: [
      {
        "id": "pre-vs-post",
        "question": "What happens before and after completion?",
        "answer": "Before completion, due diligence reviews people risk to inform the deal. After completion, integration brings structures, culture and processes together across the countries involved."
      },
      {
        "id": "legal-transfers",
        "question": "Does this cover the legal position on employee transfers in each country?",
        "answer": "No. Apex HR does not give legal conclusions on employee transfers or liabilities. Where TUPE, the EU Acquired Rights Directive or similar rules apply, a qualified employment lawyer in that country should be involved; see also TUPE Advisory."
      },
      {
        "id": "financial-diligence",
        "question": "Do we still need financial and legal due diligence?",
        "answer": "Yes. This service focuses on people and organisational due diligence and works alongside your financial, legal and tax advisers rather than replacing them."
      }
    ],
    legalReviewRequired: true,
  },

  // ---- Compensation, Reward & Benefits ----
  {
    slug: "salary-benchmarking-firm",
    categorySlug: "compensation-reward-and-benefits-firm",
    metaDescription: "Apex HR is a salary benchmarking firm comparing pay for roles in each country you hire in, using local market data rather than currency conversion.",
    primaryKeyword: "salary benchmarking",
    heroSummary: "Country-by-country salary benchmarking, so you know what a role pays in each market before you set an offer or a budget.",
    employerChallenge: "The same job can pay very differently from one country to the next, and converting a home-market salary at today's exchange rate tells you little. Without local data, employers either lose candidates to better offers or pay well above the market in countries where they have no reference point.",
    businessOutcomes: [
      "Pay ranges grounded in local market data for each country",
      "Clearer hiring budgets before you enter a new market",
      "A consistent method for comparing pay across your locations"
    ],
    whatItIncludes: [
      "Role-by-role benchmarking in each country in scope",
      "Comparison with your current pay in every location",
      "Notes on local pay practice, such as allowances or extra monthly payments",
      "Recommendations for closing gaps"
    ],
    whenNeeded: [
      "Setting pay for a first hire in a new country",
      "Losing candidates or staff over pay in one market",
      "Pay across your countries has never been compared"
    ],
    whoWeSupport: "Employers hiring in several countries who want pay decisions based on relevant local market data.",
    deliveryApproach: [
      "Agree the roles, countries and comparison markets",
      "Gather and analyse local market data",
      "Compare findings with your pay in each location",
      "Recommend next steps"
    ],
    engagementOptions: ["One-off benchmarking exercise", "Annual benchmarking review"],
    whyApex: "Benchmarking is tied back to your pay structure and Apex HR's hiring experience in each market, not handed over as a spreadsheet of numbers.",
    relatedServiceSlugs: ["job-evaluation-and-pay-structures-firm", "reward-strategy-firm", "pay-equity-and-pay-gap-reporting-firm"],
    relatedSectorSlugs: ["hr-company-for-it", "hr-company-for-financial-services", "hr-company-for-professional-services"],
    faqs: [
      {
        "id": "data-source",
        "question": "Where does international benchmarking data come from?",
        "answer": "From the market data sources available for each country, role and sector. Coverage varies between countries, and the sources used are made clear."
      }
    ],
    outOfScope: [
      "Proprietary or exclusive salary data: recommendations draw on relevant available external market sources, not a private Apex HR dataset.",
      "Real-time or fully exhaustive market coverage: data reflects the sources available at the time of the exercise, not every role and employer in the market.",
      "Guaranteed recruitment or retention outcomes from adopting benchmarked pay levels.",
      "A determination of legally correct or fair pay: benchmarking informs pay decisions; it does not itself establish legal compliance, such as equal pay obligations.",
      "A specific salary figure for your organisation without current, relevant market data to support it.",
    ],
    differentiationNote:
      "Salary Benchmarking compares roles and pay against relevant external market data. It is distinct from Job Evaluation & Pay Structures, which assesses role value and consistency inside your own organisation; the two are often used together but answer different questions: where a role sits in the market, versus how it compares to other roles within your business.",
    additionalFaqs: [
      {
        "id": "vs-job-evaluation",
        "question": "Is benchmarking the same as job evaluation across countries?",
        "answer": "No. Salary benchmarking compares a role's pay with the external market in each country. Job evaluation compares roles with each other inside your organisation. The two work together but answer different questions."
      },
      {
        "id": "data-quality",
        "question": "Is benchmarking data equally reliable in every country?",
        "answer": "No. Results depend on the quality, coverage and date of the data available, which is thinner in some markets and for some roles. Sources and their limits are made clear as part of the exercise."
      },
      {
        "id": "decision",
        "question": "Does the benchmark set our pay in each market?",
        "answer": "No. Market data informs pay decisions rather than dictating them. Final decisions stay with your organisation, weighing the benchmark against budget, strategy and internal equity."
      }
    ],
    legalReviewRequired: false,
  },
  {
    slug: "job-evaluation-and-pay-structures-firm",
    categorySlug: "compensation-reward-and-benefits-firm",
    metaDescription: "Apex HR is a job evaluation firm building global grading frameworks and local pay ranges, so roles are valued consistently in every country you operate in.",
    primaryKeyword: "job evaluation and pay structures",
    heroSummary: "Global job evaluation and grading, with pay ranges set for each country, so similar roles are valued the same way wherever they sit.",
    employerChallenge: "When each country grades and pays roles in its own way, nobody can say whether a manager in one market is equivalent to a manager in another. That makes international moves, promotions and pay transparency requests hard to answer.",
    businessOutcomes: [
      "One grading framework for roles across every country",
      "Local pay ranges that sit within a shared structure",
      "Clearer answers for internal moves and pay questions"
    ],
    whatItIncludes: [
      "Job evaluation of key roles using one method across countries",
      "Design of a global grading framework",
      "Local pay ranges for each grade in each country",
      "Guidance on placing individual roles into the structure"
    ],
    whenNeeded: [
      "Each country uses its own job titles and grades",
      "Preparing for pay transparency rules in one of your markets",
      "International moves and promotions are hard to compare"
    ],
    whoWeSupport: "Employers with people in several countries who want roles valued and paid on a consistent basis.",
    deliveryApproach: [
      "Evaluate key roles with one consistent method",
      "Design the global grading framework",
      "Set local pay ranges and map current roles",
      "Support rollout and ongoing use"
    ],
    engagementOptions: ["Job evaluation only", "Evaluation plus full pay-structure design"],
    whyApex: "The framework is built so local managers can use it day to day, not left as a head-office document that countries work around.",
    relatedServiceSlugs: ["salary-benchmarking-firm", "reward-strategy-firm", "pay-equity-and-pay-gap-reporting-firm"],
    relatedSectorSlugs: ["hr-company-for-manufacturers", "hr-company-for-care-homes", "hr-company-for-distribution"],
    faqs: [
      {
        "id": "maintain",
        "question": "How do we keep a global grading framework up to date?",
        "answer": "Guidance is provided so your team can grade new roles and refresh local ranges, with further support available if needed."
      }
    ],
    outOfScope: [
      "Guaranteed equal pay compliance: a consistent evaluation approach can support a defensible position, but does not itself certify legal compliance.",
      "Legal defensibility as a certified or guaranteed outcome: where legal assurance is required, this should be obtained from a qualified employment lawyer.",
      "Guaranteed employee acceptance of grading outcomes.",
      "Elimination of pay disputes.",
      "A guaranteed grading outcome for any specific role, decided in advance of the evaluation.",
      "Assessment of an individual employee's personal performance: job evaluation assesses the role, not the person currently in it.",
    ],
    differentiationNote:
      "Job Evaluation & Pay Structures assesses the value of roles and builds internal consistency, distinct from Salary Benchmarking (which compares pay to the external market) and Pay Equity & Pay Gap Reporting (which analyses pay outcomes for equity and reporting purposes). It also does not assess individual employee performance: that sits with performance management.",
    additionalFaqs: [
      {
        "id": "vs-performance",
        "question": "Does grading a role assess the performance of the person in it?",
        "answer": "No. Job evaluation assesses the role, its responsibilities and its value to the organisation, not how well the current holder performs. Performance is assessed separately."
      },
      {
        "id": "vs-benchmarking",
        "question": "How does a grading framework relate to local salary data?",
        "answer": "The grading framework compares roles with each other inside your organisation. Salary benchmarking then shows what each grade pays in each country's market. Together they produce local pay ranges."
      },
      {
        "id": "final-decision",
        "question": "Who decides individual pay within the ranges?",
        "answer": "Your managers. The framework informs pay decisions, but decisions on individual pay remain with your organisation's management."
      }
    ],
    legalReviewRequired: true,
  },
  {
    slug: "reward-strategy-firm",
    categorySlug: "compensation-reward-and-benefits-firm",
    metaDescription: "Apex HR is a reward strategy firm helping international employers decide how far to standardise pay, benefits and recognition across their countries.",
    primaryKeyword: "reward strategy",
    heroSummary: "A reward strategy for employers working across countries: what should be global, what should follow local practice, and how it all supports the business.",
    employerChallenge: "International reward often grows country by country, with each market adding its own allowances, bonuses and benefits. The result is hard to explain, hard to budget and hard to reconcile with one company culture.",
    furtherReading: "Our article explains [what reward strategy is and why it matters](https://www.apexhrllc.co.uk/what-is-reward-strategy-in-hrm-and-why-does-it-matter-in-uk/).",
    businessOutcomes: [
      "A clear position on which reward elements are global and which are local",
      "Reward that supports hiring and retention in each market",
      "Simpler, better-informed reward decisions across countries"
    ],
    whatItIncludes: [
      "Review of reward practice and spend in each country",
      "A reward philosophy for the group, with local flexibility defined",
      "Recommendations across pay, incentives, benefits and recognition"
    ],
    whenNeeded: [
      "Reward differs between countries for no clear reason",
      "Entering new markets and deciding how to pay there",
      "Reviewing the return on reward spend across the group"
    ],
    whoWeSupport: "Employers with people in several countries who want a deliberate approach to reward rather than a patchwork of local decisions.",
    deliveryApproach: [
      "Review reward in each country and at group level",
      "Understand business goals and workforce priorities by market",
      "Design the reward strategy and its local rules",
      "Support implementation"
    ],
    engagementOptions: ["Reward strategy review", "Strategy plus implementation support"],
    whyApex: "Recommendations reflect your business priorities, budget and the markets you operate in, not a single best-practice model applied everywhere.",
    relatedServiceSlugs: ["salary-benchmarking-firm", "employee-benefits-consulting-firm", "executive-compensation-and-share-schemes-firm"],
    relatedSectorSlugs: ["hr-company-for-it", "hr-company-for-startups-and-scale-ups", "hr-company-for-professional-services"],
    faqs: [
      {
        "id": "budget",
        "question": "Will a global reward strategy increase our costs?",
        "answer": "Not necessarily. Much of the work is about using existing spend more effectively across countries, and identifying where extra investment would matter most."
      }
    ],
    outOfScope: [
      "Guaranteed improvements to retention, engagement or performance from a new reward strategy.",
      "Guaranteed cost savings.",
      "Guaranteed employee acceptance of reward changes.",
      "Tax efficiency advice or guaranteed tax outcomes: this requires a qualified tax adviser or accountant.",
      "Legal, tax, accounting, financial or other regulated advice: this sits with qualified, appropriately regulated professionals.",
      "Administration of individual employee benefits: this is a strategic, organisation-wide service, not day-to-day benefits administration.",
      "Guaranteed outcomes from any particular incentive scheme.",
    ],
    differentiationNote:
      "Reward Strategy sets an organisation-wide approach connecting pay, benefits, incentives and recognition to your business and people goals. It is distinct from Employee Benefits Consulting, which focuses on the design and administration of specific benefits, and from Executive Compensation & Share Schemes, which focuses specifically on senior executive and share-based reward.",
    additionalFaqs: [
      {
        "id": "vs-benefits",
        "question": "Where does benefits consulting fit within a reward strategy?",
        "answer": "Reward Strategy sets the overall approach to pay, benefits, incentives and recognition. Employee Benefits Consulting then looks in detail at the benefits element, country by country."
      },
      {
        "id": "vs-executive",
        "question": "Does a reward strategy cover executive pay?",
        "answer": "Not specifically. Executive pay and share-based reward are covered by Executive Compensation & Share Schemes, which sits within the organisation-wide approach a reward strategy sets."
      },
      {
        "id": "tax",
        "question": "Can Apex HR advise on the tax treatment of reward in each country?",
        "answer": "No. Tax, accounting and other regulated financial advice is outside Apex HR's scope. Qualified tax or financial advisers in the relevant countries should be involved wherever reward decisions have tax implications."
      }
    ],
    legalReviewRequired: false,
  },
  {
    slug: "pay-equity-and-pay-gap-reporting-firm",
    categorySlug: "compensation-reward-and-benefits-firm",
    metaDescription: "Apex HR is a pay equity firm helping employers analyse pay gaps across countries and prepare for reporting and pay transparency rules in their markets.",
    primaryKeyword: "pay equity and pay gap reporting",
    heroSummary: "Pay equity analysis across your countries, helping you understand pay gaps and prepare for reporting and pay transparency rules in the markets you operate in.",
    employerChallenge: "Pay gap reporting and pay transparency rules are spreading, from national gender pay gap reporting to the EU Pay Transparency Directive and state pay transparency laws in the US. Each has its own scope and definitions, and employers often lack consistent pay data across countries to answer them.",
    businessOutcomes: [
      "A clearer, evidence-based view of pay gaps in each country",
      "Pay data organised for the reporting rules that apply to you",
      "A considered narrative and action plan"
    ],
    whatItIncludes: [
      "Pay equity analysis by country and across the group",
      "Process support for reporting and pay transparency requirements",
      "Recommendations for addressing gaps identified"
    ],
    whenNeeded: [
      "Preparing for pay gap reporting in one of your countries",
      "Getting ready for pay transparency rules",
      "Responding to a pay equity concern raised internally"
    ],
    whoWeSupport: "Employers who want an evidence-based understanding of pay equity across their countries and workforce groups.",
    deliveryApproach: [
      "Gather and clean pay data from each country",
      "Identify and explain disparities",
      "Support reporting where it applies",
      "Recommend a considered action plan"
    ],
    engagementOptions: ["Pay equity analysis", "Analysis plus reporting support"],
    whyApex: "Analysis and reporting are approached carefully and factually, without overstating findings or committing to figures the data does not support.",
    relatedServiceSlugs: ["job-evaluation-and-pay-structures-firm", "reward-strategy-firm", "diversity-equity-and-inclusion-dei-consulting-firm"],
    relatedSectorSlugs: ["hr-company-for-financial-services", "hr-company-for-professional-services", "hr-company-for-education"],
    faqs: [
      {
        "id": "statutory",
        "question": "Which pay reporting rules apply to us?",
        "answer": "That depends on the countries and, sometimes, the states where you employ people, and on your size. Support is at a process and analysis level; confirm your obligations with a qualified adviser in each jurisdiction, since requirements and thresholds change."
      }
    ],
    outOfScope: [
      "Certification of equal pay compliance.",
      "A legal determination of whether unlawful pay discrimination has occurred: this requires qualified legal advice.",
      "A guarantee that identified pay gaps will close or narrow by any particular amount.",
      "A guarantee of statutory reporting compliance: employers remain responsible for confirming their own statutory reporting obligations.",
      "Legal representation in connection with a pay equity or discrimination claim.",
      "Statutory reporting thresholds, deadlines or calculation rules: these differ by country and should be confirmed against current official guidance, as they can change.",
    ],
    differentiationNote:
      "Pay Equity & Pay Gap Reporting analyses pay outcomes across groups and supports reporting and action planning. It is distinct from Salary Benchmarking (external market comparison), Job Evaluation & Pay Structures (internal role-value consistency) and Reward Strategy (the broader, organisation-wide reward approach), though findings from this analysis often inform work in those areas.",
    additionalFaqs: [
      {
        "id": "vs-benchmarking-evaluation",
        "question": "How is pay equity analysis different from benchmarking and job evaluation?",
        "answer": "Salary benchmarking compares pay with the external market and job evaluation compares roles inside your organisation. Pay equity analysis asks whether pay differs between groups of employees in ways that need explaining, which is a separate question."
      },
      {
        "id": "discrimination",
        "question": "Does the analysis decide whether pay discrimination has happened?",
        "answer": "No. The analysis identifies patterns and questions that may need further investigation. A legal determination of unlawful discrimination needs qualified legal advice in the relevant country."
      },
      {
        "id": "close-gap",
        "question": "Will working with Apex HR close our pay gaps?",
        "answer": "Not on its own. Apex HR can support analysis, reporting and action planning, but closing a gap depends on decisions your organisation takes over time, and no outcome can be promised."
      }
    ],
    legalReviewRequired: true,
  },
  {
    slug: "employee-benefits-consulting-firm",
    categorySlug: "compensation-reward-and-benefits-firm",
    metaDescription: "Apex HR is an employee benefits consulting firm helping employers design benefits that fit each country, from statutory requirements to local market norms.",
    primaryKeyword: "employee benefits consulting",
    heroSummary: "Benefits design for employers in several countries, balancing a shared offer with what is required and expected in each local market.",
    employerChallenge: "What counts as a good benefits package changes from country to country. Health cover, pensions, end-of-service payments, transport and housing allowances are required in some markets, expected in others and unusual elsewhere, so a single global package rarely fits.",
    businessOutcomes: [
      "Benefits that match what employees in each country value",
      "A clearer view of benefits spend across countries",
      "A benefits story that works for candidates in every market"
    ],
    whatItIncludes: [
      "Review of current benefits and employee feedback in each country",
      "Comparison with local market practice",
      "A global benefits principle with local variations",
      "Recommendations for the package in each market"
    ],
    whenNeeded: [
      "Offering benefits in a new country for the first time",
      "Benefits differ between countries for no clear reason",
      "Reviewing benefits ahead of renewals"
    ],
    whoWeSupport: "Employers designing or reviewing benefits for people in more than one country.",
    deliveryApproach: [
      "Review current benefits and gather employee input by country",
      "Compare with local market practice",
      "Recommend a global approach and local packages",
      "Support communication to employees"
    ],
    engagementOptions: ["Benefits review", "Review plus implementation support"],
    whyApex: "Recommendations reflect what people in each of your countries value, not a benefits list copied from your home market.",
    relatedServiceSlugs: ["reward-strategy-firm", "workplace-wellbeing-and-mental-health-firm", "salary-benchmarking-firm"],
    relatedSectorSlugs: ["hr-company-for-it", "hr-company-for-professional-services", "hr-company-for-startups-and-scale-ups"],
    faqs: [
      {
        "id": "provider",
        "question": "Does Apex HR arrange benefits providers in each country?",
        "answer": "No. Apex HR is not an insurance broker, financial adviser or pension adviser, and does not arrange, select or endorse specific benefits providers in any country. This service reviews your benefits and helps design your approach; provider decisions and any regulated advice remain with your organisation and appropriately regulated advisers."
      }
    ],
    outOfScope: [
      "Regulated financial advice, investment advice or insurance broking: Apex HR is not authorised to provide these and does not act as your insurance broker.",
      "Pension advice: this requires a qualified, regulated pension adviser.",
      "Tax or legal advice on benefits arrangements.",
      "Guaranteed savings from switching or renegotiating a benefits provider.",
      "Guaranteed employee uptake or satisfaction with any benefits offering.",
      "Endorsement or recommendation of a specific benefits provider.",
    ],
    differentiationNote:
      "Employee Benefits Consulting focuses on reviewing and designing the specific benefits an organisation offers. It is distinct from Reward Strategy, which sets the organisation-wide approach connecting pay, benefits, incentives and recognition to broader business goals: Reward Strategy is the umbrella, and Employee Benefits Consulting works within it on the benefits component specifically.",
    additionalFaqs: [
      {
        "id": "vs-reward-strategy",
        "question": "How do benefits fit within a wider reward strategy?",
        "answer": "Reward Strategy sets the overall approach to pay, benefits, incentives and recognition. Employee Benefits Consulting looks specifically at the benefits element, including how it varies between countries."
      },
      {
        "id": "regulated-advice",
        "question": "Can Apex HR give pension, insurance or tax advice on benefits?",
        "answer": "No. These are regulated activities that need a qualified, authorised adviser in the relevant country. Apex HR reviews and designs your benefits approach from an HR and workforce perspective, alongside your regulated advisers."
      },
      {
        "id": "provider-savings",
        "question": "Will reviewing benefits save us money?",
        "answer": "Possibly, but it cannot be promised. Any savings depend on your current arrangements, local markets and your decisions. Apex HR does not guarantee provider savings, uptake or employee satisfaction."
      }
    ],
    legalReviewRequired: false,
  },
  {
    slug: "executive-compensation-and-share-schemes-firm",
    categorySlug: "compensation-reward-and-benefits-firm",
    metaDescription: "Apex HR is an executive compensation firm helping boards design leadership reward and share schemes for executives based in different countries.",
    primaryKeyword: "executive compensation and share schemes",
    heroSummary: "Executive reward and share scheme design for leadership teams spread across countries, aligning incentives with the business wherever executives are based.",
    employerChallenge: "Executive teams in international businesses often sit in different countries, each with its own pay norms, tax treatment of equity and expectations of disclosure. A share scheme designed for one country can work poorly, or not at all, for executives elsewhere.",
    businessOutcomes: [
      "Executive reward aligned to business strategy",
      "Incentives that work for leaders in each country",
      "Clearer governance around senior reward decisions"
    ],
    whatItIncludes: [
      "Review of executive reward across countries",
      "Market context for executive pay in relevant markets",
      "Recommendations on incentive and share scheme design"
    ],
    whenNeeded: [
      "Setting reward for a senior hire based in another country",
      "Extending a share scheme to executives outside the home market",
      "Reviewing executive pay across the leadership team"
    ],
    whoWeSupport: "Boards and leadership teams designing or reviewing reward for executives in one or more countries.",
    deliveryApproach: [
      "Understand strategy and governance context",
      "Review current and comparable executive reward",
      "Recommend a structure aligned to your goals",
      "Support implementation alongside legal and tax advisers in each country"
    ],
    engagementOptions: ["Executive reward review", "Design plus implementation support"],
    whyApex: "This is reward design and market context. Share scheme legal and tax structuring must be confirmed with qualified legal and tax advisers in each relevant country.",
    relatedServiceSlugs: ["reward-strategy-firm", "fractional-hr-director-chief-people-officer-firm", "salary-benchmarking-firm"],
    relatedSectorSlugs: ["hr-company-for-financial-services", "hr-company-for-it", "hr-company-for-professional-services"],
    faqs: [
      {
        "id": "tax",
        "question": "Can Apex HR advise on how share schemes are taxed in each country?",
        "answer": "No. Share scheme structuring should always involve qualified legal and tax advisers in each relevant country. Apex HR advises on reward design and market context."
      }
    ],
    outOfScope: [
      "Legal, tax, accounting, investment or securities advice: share scheme structuring and any securities-law considerations must be confirmed with qualified legal, tax and, where relevant, regulated advisers.",
      "Valuation of the company or its shares.",
      "Drafting share-scheme legal documentation or scheme rules.",
      "Regulatory approval or clearance of any scheme.",
      "Shareholder approval of any scheme or arrangement: this is a decision for your shareholders and governing body.",
      "Guaranteed tax efficiency of any structure.",
      "Guaranteed performance outcomes from an incentive design.",
      "Fiduciary or remuneration-committee decision-making authority: final decisions remain with your board or remuneration committee.",
    ],
    differentiationNote:
      "Executive Compensation & Share Schemes focuses specifically on senior executive and share-based reward, including governance and market-context considerations. It is distinct from Reward Strategy, which covers organisation-wide reward for the whole workforce, and from Employee Benefits Consulting, which focuses on broader employee benefits rather than executive-level share and incentive arrangements. This service does not extend into Mergers and Acquisitions (M&A) advisory; where a transaction is involved, see M&A People Due Diligence & Post-Merger Integration for people-related M&A support.",
    additionalFaqs: [
      {
        "id": "vs-reward-strategy",
        "question": "Where does executive pay sit within an organisation-wide reward strategy?",
        "answer": "Reward Strategy covers pay, benefits, incentives and recognition across the organisation. Executive Compensation & Share Schemes focuses on senior and share-based reward and the governance that comes with it."
      },
      {
        "id": "share-scheme-legal",
        "question": "Will Apex HR draft our share scheme documents?",
        "answer": "No. Share scheme documentation, tax structuring and securities-law questions must be handled by qualified legal, tax and, where relevant, regulated advisers in each country. Apex HR supports reward design and market context."
      },
      {
        "id": "committee-authority",
        "question": "Who decides executive reward?",
        "answer": "Your board or remuneration committee. Apex HR provides advisory support and market context to inform that decision."
      }
    ],
    legalReviewRequired: true,
  },

  // ---- Learning & Leadership Development ----
  {
    slug: "leadership-and-management-training-firm",
    categorySlug: "learning-and-leadership-development-firm",
    metaDescription: "Apex HR is a leadership and management training firm developing managers who lead teams across countries, cultures and time zones, in person or online.",
    primaryKeyword: "leadership and management training",
    heroSummary: "Practical training for managers who lead teams spread across countries, cultures and time zones, delivered in person or online.",
    employerChallenge: "Managing a team in one office is hard enough; managing people in several countries adds distance, language and different expectations of feedback and authority. Many managers in international businesses are promoted into these roles with no preparation for managing across borders.",
    businessOutcomes: [
      "Managers more confident managing remote and international teams",
      "More consistent management practice across countries",
      "Stronger engagement and retention in distributed teams"
    ],
    whatItIncludes: [
      "Core management skills for first-time and established managers",
      "Managing remote, hybrid and cross-cultural teams",
      "Practical tools for feedback, delegation and difficult conversations",
      "Optional follow-up sessions to reinforce learning"
    ],
    whenNeeded: [
      "New managers are responsible for people in other countries",
      "Management practice varies widely between offices",
      "Engagement results point to management issues in distributed teams"
    ],
    whoWeSupport: "Employers with managers running teams across sites, countries or time zones.",
    deliveryApproach: [
      "Understand management capability and gaps in each location",
      "Design training around your managers' real situations",
      "Deliver in person, live online or blended, scheduled across time zones",
      "Support reinforcement after the sessions"
    ],
    engagementOptions: ["Single training workshop", "Structured management development programme"],
    whyApex: "Training is built around the situations your managers face across your countries, not delivered as a single off-the-shelf course.",
    relatedServiceSlugs: ["executive-coaching-and-360-feedback-firm", "learning-strategy-and-capability-development-firm", "performance-management-firm"],
    relatedSectorSlugs: ["hr-company-for-care-homes", "hr-company-for-hospitality", "hr-company-for-manufacturers"],
    faqs: [
      {
        "id": "format",
        "question": "Can training run for managers in several countries at once?",
        "answer": "Yes. Sessions can be delivered live online across time zones, in person in a particular location, or as a blend, agreed around your teams."
      }
    ],
    outOfScope: [
      "Accredited or externally certified qualifications: unless a specific accreditation is confirmed and verified for your programme, training is not presented as leading to a formal qualification.",
      "Guaranteed changes in manager behaviour, team productivity or performance as a direct result of training.",
      "Guaranteed promotion or career progression for participants.",
      "An assumption that the same training format or content suits every organisation or every manager.",
      "A specific training outcome or completion time promised in advance of understanding your management context.",
    ],
    differentiationNote:
      "Leadership & Management Training delivers structured training for managers and leadership groups. It is distinct from Executive Coaching & 360 Feedback, which is individual, one-to-one development work, and from Learning Strategy & Capability Development, which sets the organisation-wide learning approach that training programmes like this one sit within.",
    additionalFaqs: [
      {
        "id": "vs-coaching",
        "question": "When is group training better than one-to-one coaching?",
        "answer": "Leadership & Management Training builds shared skills across a group of managers. Executive Coaching & 360 Feedback is individual development work, usually for senior leaders."
      },
      {
        "id": "vs-strategy",
        "question": "Where does management training fit in a learning strategy?",
        "answer": "Learning Strategy & Capability Development sets the organisation-wide approach. Leadership & Management Training is one form of delivery that can sit within it."
      },
      {
        "id": "accreditation",
        "question": "Is the training accredited in any country?",
        "answer": "Not by default. Training is designed around your management context rather than a fixed accredited course. Where an accreditation is relevant and available, this is confirmed separately."
      }
    ],
    legalReviewRequired: false,
  },
  {
    slug: "executive-coaching-and-360-feedback-firm",
    categorySlug: "learning-and-leadership-development-firm",
    metaDescription: "Apex HR is an executive coaching firm supporting senior leaders in international roles through one-to-one coaching and structured 360-degree feedback.",
    primaryKeyword: "executive coaching",
    heroSummary: "One-to-one coaching and structured 360-degree feedback for senior leaders, including those stepping into regional or international roles.",
    employerChallenge: "Senior leaders who move into international roles take on teams, peers and stakeholders across cultures they may not know well. They often get the least honest feedback at the point their decisions matter most.",
    businessOutcomes: [
      "Leaders more aware of how they are seen across countries and teams",
      "Structured, actionable feedback for development",
      "Leadership behaviour better matched to an international role"
    ],
    whatItIncludes: [
      "One-to-one executive coaching, in person or by video",
      "A structured 360-degree feedback process across locations",
      "A development plan based on feedback themes"
    ],
    whenNeeded: [
      "A leader is taking on a regional or global role",
      "A leader is relocating to run a business in another country",
      "Feedback for senior leaders is limited or informal"
    ],
    whoWeSupport: "Senior leaders, including those in regional and international roles, and the organisations investing in them.",
    deliveryApproach: [
      "Agree coaching goals and the scope of any 360 feedback",
      "Gather structured feedback from colleagues across locations",
      "Hold regular one-to-one coaching sessions",
      "Review progress against development goals"
    ],
    engagementOptions: ["Coaching only", "360 feedback only", "Combined coaching and 360 programme"],
    whyApex: "Coaching draws on structured feedback and an understanding of the leader's organisation and markets, not on generic leadership theory alone.",
    relatedServiceSlugs: ["leadership-and-management-training-firm", "succession-planning-and-talent-mapping-firm", "fractional-hr-director-chief-people-officer-firm"],
    relatedSectorSlugs: ["hr-company-for-financial-services", "hr-company-for-professional-services", "hr-company-for-it"],
    faqs: [
      {
        "id": "confidential",
        "question": "What do sponsors hear from a coaching programme?",
        "answer": "Coaching conversations stay between coach and leader. Sponsors receive agreed themes, not what was said, as set out at the start."
      }
    ],
    outOfScope: [
      "Psychological diagnosis, treatment or therapy: coaching is a development conversation, not a clinical or medical service. Where a participant may benefit from therapeutic or medical support, this sits outside coaching and should be sought separately.",
      "A guarantee of confidentiality in every circumstance: there are limited situations, such as safeguarding or legal obligations, where confidentiality may need to be limited; this is explained as part of any coaching arrangement.",
      "Guaranteed leadership improvement, promotion or performance outcomes from coaching or 360 feedback.",
      "Certified or accredited coaching credentials: unless a specific coach's accreditation is confirmed and verified, none is claimed.",
      "360-degree feedback presented as an objective clinical or psychological assessment: it reflects the perceptions of colleagues who provide feedback, not a validated diagnostic instrument.",
    ],
    differentiationNote:
      "Executive Coaching & 360 Feedback is individual development work for senior leaders, distinct from Leadership & Management Training (group-delivered training), from performance management (which assesses job performance against objectives, owned by the organisation) and from therapy or counselling (which addresses clinical or personal wellbeing needs, not organisational leadership development).",
    additionalFaqs: [
      {
        "id": "vs-training",
        "question": "Why choose coaching instead of a leadership course?",
        "answer": "Executive Coaching & 360 Feedback is one-to-one work tailored to a specific leader and role. Leadership & Management Training is delivered to groups of managers around shared topics."
      },
      {
        "id": "vs-therapy",
        "question": "Is executive coaching a form of counselling?",
        "answer": "No. Coaching is a development conversation about leadership and organisational goals, not a clinical or medical service. Where therapeutic support may help, it sits outside coaching and should be sought separately."
      },
      {
        "id": "confidentiality-limits",
        "question": "Are there limits to coaching confidentiality?",
        "answer": "Yes, a few. Conversations are confidential between coach and leader, with agreed themes shared with sponsors, but safeguarding concerns or legal obligations may require confidentiality to be limited. This is explained at the start."
      },
      {
        "id": "vs-performance-management",
        "question": "Does 360 feedback replace performance reviews?",
        "answer": "No. 360-degree feedback gathers colleagues' perceptions to support development and is not a validated clinical or psychological assessment. Performance review is a separate process owned by your organisation; see Performance Management."
      }
    ],
    legalReviewRequired: false,
  },
  {
    slug: "learning-strategy-and-capability-development-firm",
    categorySlug: "learning-and-leadership-development-firm",
    metaDescription: "Apex HR is a learning strategy firm helping international employers build one approach to developing capability across countries, languages and teams.",
    primaryKeyword: "learning strategy",
    heroSummary: "A learning strategy for organisations working across countries, so development spend builds the capabilities the business needs everywhere it operates.",
    employerChallenge: "In international businesses, learning is often bought locally: each country picks its own courses, platforms and providers. Spend is hard to see, quality varies and the capabilities the group needs are not built consistently.",
    businessOutcomes: [
      "A learning approach linked to the capabilities the business needs",
      "Better use of learning budgets across countries",
      "A clearer view of capability gaps in each market"
    ],
    whatItIncludes: [
      "Review of learning activity, platforms and spend by country",
      "A learning strategy linked to business priorities",
      "Guidance on what to deliver globally and what to source locally",
      "A prioritised roadmap"
    ],
    whenNeeded: [
      "Each country runs its own training with no shared direction",
      "Reviewing learning platforms and providers across the group",
      "Building capability for expansion into new markets"
    ],
    whoWeSupport: "Employers who want a connected approach to learning and development across countries and teams.",
    deliveryApproach: [
      "Review learning activity and capability gaps by market",
      "Understand business priorities and future capability needs",
      "Design the strategy and a prioritised roadmap",
      "Support implementation planning"
    ],
    engagementOptions: ["Learning strategy review", "Strategy plus implementation support"],
    whyApex: "The strategy starts from the capabilities your business needs next in each market, not from a generic learning framework.",
    relatedServiceSlugs: ["leadership-and-management-training-firm", "competency-frameworks-firm", "hr-software-selection-firm"],
    relatedSectorSlugs: ["hr-company-for-it", "hr-company-for-professional-services", "hr-company-for-engineers"],
    faqs: [
      {
        "id": "content",
        "question": "Will Apex HR build the training content?",
        "answer": "The focus is strategy and roadmap. Specific content or course delivery can be discussed as part of the engagement."
      }
    ],
    outOfScope: [
      "A guarantee of closing every identified skills gap.",
      "Guaranteed employee participation in learning activity.",
      "Guaranteed adoption of new skills or ways of working following training.",
      "Guaranteed productivity improvement or return on investment from learning spend.",
      "A guarantee that the organisation will be ready for future workforce needs.",
    ],
    differentiationNote:
      "Learning Strategy & Capability Development sets the organisation-wide approach to learning, prioritisation and governance. It is distinct from Leadership & Management Training, which delivers specific training programmes, and from Strategic Workforce Planning, which focuses on future workforce numbers and structure rather than learning content and capability-building activity.",
    additionalFaqs: [
      {
        "id": "vs-training",
        "question": "How does a learning strategy relate to management training?",
        "answer": "Learning Strategy & Capability Development sets the organisation-wide approach and priorities. Leadership & Management Training is one programme that can sit within it."
      },
      {
        "id": "vs-workforce-planning",
        "question": "Is a learning strategy the same as workforce planning?",
        "answer": "No. Strategic Workforce Planning looks at future workforce numbers, structure and roles. Learning Strategy & Capability Development looks at how to build the capabilities that workforce needs."
      },
      {
        "id": "roi",
        "question": "Can you guarantee a return on learning investment?",
        "answer": "No. Measurement can be built into the strategy, but return depends on many factors, including how the strategy is implemented and adopted in each country."
      }
    ],
    legalReviewRequired: false,
  },

  // ---- Performance & Talent Management ----
  {
    slug: "performance-management-firm",
    categorySlug: "performance-and-talent-management-firm",
    metaDescription: "Apex HR is a performance management firm designing one performance process for employers in several countries, adapted to local practice and rules.",
    primaryKeyword: "performance management design",
    heroSummary: "A performance process that works across your countries, with shared principles and room for local practice, consultation and language.",
    employerChallenge: "Performance management often looks different in every country: one office rates people, another does not, and a third has to consult a works council before changing anything. Head office cannot compare performance or link it to pay and development with confidence.",
    furtherReading: "For practical advice on one part of the cycle, read [how to run an effective end-of-year performance review](https://www.apexhrllc.co.uk/how-to-run-an-effective-end-of-year-performance-review/).",
    businessOutcomes: [
      "One performance approach used across countries",
      "More consistent performance decisions between markets",
      "A clearer link between performance and development"
    ],
    whatItIncludes: [
      "Review of performance practice in each country",
      "Design of a shared process with defined local variations",
      "Guidance and training for managers across locations"
    ],
    whenNeeded: [
      "Each country runs its own performance process",
      "Introducing performance management in a new market",
      "Performance decisions vary sharply between offices"
    ],
    whoWeSupport: "Employers who want a performance process people use in every country they operate in.",
    deliveryApproach: [
      "Review current practice and gather feedback from each country",
      "Design the shared process and local variations",
      "Train managers in using it",
      "Review adoption and refine"
    ],
    engagementOptions: ["Process design", "Design plus manager training"],
    whyApex: "The design starts from what managers and employees in each market find useful, and checks where local rules or consultation affect the process.",
    relatedServiceSlugs: ["succession-planning-and-talent-mapping-firm", "competency-frameworks-firm", "leadership-and-management-training-firm"],
    relatedSectorSlugs: ["hr-company-for-professional-services", "hr-company-for-it", "hr-company-for-manufacturers"],
    faqs: [
      {
        "id": "annual",
        "question": "Does a global performance process need an annual review?",
        "answer": "Not necessarily. Many organisations use more frequent, lighter check-ins. The right rhythm is designed around your context and countries."
      }
    ],
    outOfScope: [
      "Guaranteed performance improvement as a direct result of a new process.",
      "Guaranteed employee engagement.",
      "Legal compliance or legal defensibility of your performance process: this should be confirmed with a qualified employment lawyer, particularly where the process feeds into formal decisions.",
      "Elimination of bias or the elimination of performance-related disputes.",
      "Disciplinary, dismissal, promotion or pay decisions: these remain decisions for your organisation's management, informed by the process but not made by Apex HR.",
      "An assumption that a performance rating is automatically objective: ratings reflect structured judgement, not an automatically neutral measurement.",
    ],
    differentiationNote:
      "Performance Management designs the ongoing process for setting expectations, giving feedback and reviewing performance: distinct from Executive Coaching & 360 Feedback, which is individual development work for a specific leader, and from Competency Frameworks, which defines the skills, knowledge and behaviours a performance process can then be assessed against.",
    additionalFaqs: [
      {
        "id": "vs-annual-appraisal",
        "question": "Is this simply an annual appraisal rolled out everywhere?",
        "answer": "Not necessarily. The design can be an ongoing performance process with regular feedback, an annual appraisal or a combination, depending on what fits your organisation and markets."
      },
      {
        "id": "vs-coaching",
        "question": "How does performance management differ from coaching?",
        "answer": "Performance Management designs the organisation-wide process for setting expectations and reviewing performance. Executive Coaching & 360 Feedback is one-to-one development work for a specific leader."
      },
      {
        "id": "decisions",
        "question": "Does Apex HR make pay or promotion decisions?",
        "answer": "No. Apex HR designs the process and supports managers in using it. Decisions on pay, promotion, disciplinary action or dismissal remain with your organisation's management."
      }
    ],
    legalReviewRequired: true,
  },
  {
    slug: "succession-planning-and-talent-mapping-firm",
    categorySlug: "performance-and-talent-management-firm",
    metaDescription: "Apex HR is a succession planning firm helping employers map successors for key roles across countries, including country heads and regional leaders.",
    primaryKeyword: "succession planning",
    heroSummary: "Succession planning and talent mapping across your countries, so you know who could step into a key role, including country and regional leadership.",
    employerChallenge: "In international businesses, a country manager or regional head often holds local relationships and knowledge nobody else has. When that person leaves, head office may have no view of who could step in, whether locally or from another market.",
    businessOutcomes: [
      "A clearer view of succession risk in key roles in each country",
      "Development plans for potential successors, local and international",
      "Less disruption when a key person leaves"
    ],
    whatItIncludes: [
      "Identification of business-critical roles in each market",
      "Talent mapping across countries for those roles",
      "Development recommendations, including international moves"
    ],
    whenNeeded: [
      "No successor identified for a country or regional leader",
      "Key knowledge in one market sits with one person",
      "Planning leadership changes as the business expands"
    ],
    whoWeSupport: "Employers who want to reduce the risk of losing key people in any of their markets without a plan.",
    deliveryApproach: [
      "Identify critical roles and risk by country",
      "Map potential successors across the business",
      "Recommend development to close readiness gaps",
      "Review the plan regularly"
    ],
    engagementOptions: ["Succession risk review", "Full talent mapping and development planning"],
    whyApex: "The focus is practical readiness across countries: real development plans, not a list of names on an org chart.",
    relatedServiceSlugs: ["performance-management-firm", "competency-frameworks-firm", "executive-coaching-and-360-feedback-firm"],
    relatedSectorSlugs: ["hr-company-for-professional-services", "hr-company-for-manufacturers", "hr-company-for-financial-services"],
    faqs: [
      {
        "id": "small-business",
        "question": "Do smaller international businesses need succession planning?",
        "answer": "Yes. Even a small business with one manager in each country benefits from knowing who could cover those roles."
      }
    ],
    outOfScope: [
      "A guarantee of succession readiness: readiness is assessed and developed, not guaranteed in advance.",
      "A promise of promotion or appointment to any individual: identification as a potential successor is not a commitment of a future role.",
      "A description of any employee as objectively 'high potential' without explaining that this depends on defined evidence and judgement, not a fixed, universal measure.",
      "A guarantee of confidentiality in every circumstance.",
      "A claim that bias has been eliminated from succession or talent-mapping judgements.",
      "Selection criteria that exclude or disadvantage people based on protected characteristics: succession and talent decisions must be made on fair, job-relevant criteria.",
      "Automated tools making final talent or succession decisions: any tools used inform, but do not replace, management judgement.",
    ],
    differentiationNote:
      "Succession Planning & Talent Mapping identifies critical roles and internal talent considerations, distinct from Strategic Workforce Planning (broader future workforce numbers and structure across the organisation), from external recruitment (which looks outside the organisation), and from a promise of promotion: identification as a potential successor is not a guaranteed future appointment.",
    additionalFaqs: [
      {
        "id": "promotion-guarantee",
        "question": "Does being named as a successor mean promotion?",
        "answer": "No. Being identified is not a commitment to a future role. Appointment decisions are made when a role becomes available, based on the circumstances then."
      },
      {
        "id": "vs-workforce-planning",
        "question": "How is succession planning different from workforce planning?",
        "answer": "Strategic Workforce Planning looks at future workforce numbers, structure and roles. Succession Planning & Talent Mapping focuses on critical roles and the internal people who could step into them."
      },
      {
        "id": "vs-recruitment",
        "question": "When should we look outside for a successor?",
        "answer": "Talent mapping looks at people already in your organisation, in any country. External recruitment looks outside. The two are often combined where internal readiness gaps exist."
      },
      {
        "id": "data-handling",
        "question": "How is employee information handled in talent mapping across countries?",
        "answer": "Talent mapping uses identifiable information about individuals, often shared across borders. It should be handled on a need-to-know basis, in line with the data protection rules that apply in each country."
      }
    ],
    legalReviewRequired: false,
  },
  {
    slug: "competency-frameworks-firm",
    categorySlug: "performance-and-talent-management-firm",
    metaDescription: "Apex HR is a competency framework firm giving international employers one shared basis for hiring, development and performance across countries.",
    primaryKeyword: "competency frameworks",
    heroSummary: "A competency framework that gives every country one shared language for hiring, development and performance decisions.",
    employerChallenge: "When each country defines what good looks like in its own way, hiring standards, promotions and performance ratings cannot be compared. International moves become harder and the organisation struggles to build a common culture.",
    businessOutcomes: [
      "One shared basis for hiring and performance decisions in every country",
      "Clearer expectations at each level of the organisation",
      "Development planning that works across markets"
    ],
    whatItIncludes: [
      "Core and role-family competencies for the whole organisation",
      "Behavioural indicators written to work across cultures",
      "Guidance on applying the framework in each HR process and country"
    ],
    whenNeeded: [
      "Countries use different criteria for hiring and promotion",
      "Building a shared culture after expansion or acquisition",
      "Preparing for international moves and global talent reviews"
    ],
    whoWeSupport: "Employers who want one framework underpinning their HR processes across countries.",
    deliveryApproach: [
      "Identify core and role-family competencies",
      "Write behavioural indicators that translate across cultures",
      "Embed the framework in HR processes in each country"
    ],
    engagementOptions: ["Framework design", "Design plus embedding support"],
    whyApex: "Frameworks are written to be used by managers in every country, in hiring, performance and development, not filed away after launch.",
    relatedServiceSlugs: ["performance-management-firm", "succession-planning-and-talent-mapping-firm", "job-evaluation-and-pay-structures-firm"],
    relatedSectorSlugs: ["hr-company-for-professional-services", "hr-company-for-financial-services", "hr-company-for-it"],
    faqs: [
      {
        "id": "roles",
        "question": "Does every role in every country need its own framework?",
        "answer": "No. Frameworks usually set core organisation-wide competencies plus role-family ones, used across countries rather than written for each individual role."
      }
    ],
    outOfScope: [
      "Scientific or psychological validation of the framework: competency frameworks are structured HR tools, not clinically validated instruments.",
      "Guaranteed objectivity: a framework reduces inconsistency but reflects structured judgement, not an automatically neutral measurement.",
      "Legal compliance guaranteed simply by using the framework.",
      "Elimination of bias in recruitment, performance or development decisions that use the framework.",
      "Guaranteed performance improvement from adopting a framework.",
      "A determination of an employee's personal worth or suitability: the framework assesses observable skills, knowledge and behaviours relevant to a role, not a person's inherent worth.",
    ],
    differentiationNote:
      "Competency Frameworks define the skills, knowledge and behaviours expected at a role or level, providing a shared reference point that Job Evaluation, Performance Management and other HR processes can draw on. It is distinct from Job Evaluation & Pay Structures (which assesses a role's relative value for pay purposes) and from Performance Management (which uses a framework, among other inputs, to assess actual performance), and it is not a psychometric or personality assessment of any individual.",
    additionalFaqs: [
      {
        "id": "vs-job-evaluation",
        "question": "How does a competency framework relate to grading?",
        "answer": "Job evaluation assesses a role's relative value for pay. A competency framework sets out the skills, knowledge and behaviours expected at a role or level, and works alongside grading, performance and recruitment."
      },
      {
        "id": "vs-performance-management",
        "question": "Can the framework be used in performance reviews?",
        "answer": "Yes. It can provide one of the reference points a performance process uses. Performance Management covers the wider process design."
      },
      {
        "id": "psychometric",
        "question": "Does a competency framework assess personality?",
        "answer": "No. It defines observable skills, knowledge and behaviours for a role. It is not a clinical, personality or psychometric assessment of an individual."
      }
    ],
    legalReviewRequired: false,
  },

  // ---- Employee Experience & Engagement ----
  {
    slug: "employee-experience-strategy-firm",
    categorySlug: "employee-experience-and-engagement-firm",
    metaDescription: "Apex HR is an employee experience firm helping international employers design one employee journey that works in every country, from hiring to exit.",
    primaryKeyword: "employee experience strategy",
    heroSummary: "An employee experience strategy for organisations in several countries, so joining, working and leaving feel consistent wherever people are based.",
    employerChallenge: "In international businesses, the employee journey often depends on which country someone joins in. Onboarding, tools, communication and career conversations vary by office, and remote employees far from head office can feel like an afterthought.",
    businessOutcomes: [
      "A consistent employee journey across countries, with local touches",
      "Experience investments prioritised by where they matter most",
      "Better engagement and retention among remote and overseas staff"
    ],
    whatItIncludes: [
      "Employee journey mapping across countries and work patterns",
      "Identification of the moments that matter most in each market",
      "A strategy and roadmap for improvement"
    ],
    whenNeeded: [
      "The employee experience varies sharply between offices",
      "Remote or overseas employees feel disconnected from the business",
      "Building an employee experience strategy for the first time"
    ],
    whoWeSupport: "Employers with people in several countries, or many remote staff, who want a consistent and deliberate employee experience.",
    deliveryApproach: [
      "Map the current journey in each country",
      "Identify the moments that matter most",
      "Design a strategy and prioritised roadmap",
      "Support implementation of priority initiatives"
    ],
    engagementOptions: ["Journey mapping and strategy", "Strategy plus implementation support"],
    whyApex: "The starting point is your employees' real journey in each country and your own data, not a generic experience framework.",
    relatedServiceSlugs: ["employee-engagement-surveys-and-action-planning-firm", "culture-transformation-firm", "workplace-wellbeing-and-mental-health-firm"],
    relatedSectorSlugs: ["hr-company-for-it", "hr-company-for-hospitality", "hr-company-for-professional-services"],
    faqs: [
      {
        "id": "size",
        "question": "Is employee experience strategy only for large multinationals?",
        "answer": "No. Journey mapping and prioritisation scale to the size of the organisation, including small teams spread across a few countries."
      }
    ],
    outOfScope: [
      "Guaranteed engagement, retention, productivity or cultural change from an experience strategy.",
      "A survey alone: employee experience strategy considers the wider journey, not only a single engagement survey (see Employee Engagement Surveys & Action Planning for that specific service).",
      "Final decisions on experience priorities or implementation: these remain with your leadership and management team; employee feedback informs decisions but does not transfer decision-making authority to Apex HR.",
      "An objective measurement of every aspect of employee experience, or a diagnosis of individual employee psychology.",
    ],
    differentiationNote:
      "Employee Experience Strategy looks at the wider employee journey (the moments and touchpoints that shape how people experience working for you) and is distinct from Employee Engagement Surveys & Action Planning, which is a specific listening exercise that can inform this wider strategy, and from Culture Transformation, which focuses more directly on organisational behaviours and ways of working rather than the end-to-end journey.",
    additionalFaqs: [
      {
        "id": "vs-survey",
        "question": "Is an engagement survey enough to understand employee experience?",
        "answer": "No. A survey is one way of listening and can inform this work, but Employee Experience Strategy looks at the whole journey across countries. See Employee Engagement Surveys & Action Planning for that specific service."
      },
      {
        "id": "vs-culture",
        "question": "How does employee experience relate to culture?",
        "answer": "Employee Experience Strategy focuses on the journey and touchpoints employees move through. Culture Transformation focuses on behaviours and ways of working. They are connected but answer different questions."
      },
      {
        "id": "decisions",
        "question": "Do employee views decide what changes?",
        "answer": "No. Feedback informs the strategy and priorities, but decisions remain with your leadership team. Feedback does not transfer decision-making authority to Apex HR."
      }
    ],
    legalReviewRequired: false,
  },
  {
    slug: "employee-engagement-surveys-and-action-planning-firm",
    categorySlug: "employee-experience-and-engagement-firm",
    metaDescription: "Apex HR is an employee engagement firm running surveys across countries and languages, then helping local leaders turn the results into visible action.",
    primaryKeyword: "employee engagement survey",
    heroSummary: "Engagement surveys that run across countries and languages, followed by action planning with local leaders so results lead to visible change.",
    employerChallenge: "A global engagement survey can hide as much as it shows: translation changes what questions mean, response styles differ between cultures, and small country teams are hard to report on safely. When results are not followed by local action, people stop answering.",
    businessOutcomes: [
      "Engagement results that can be compared sensibly across countries",
      "Action plans owned by local leaders and managers",
      "Greater trust that feedback leads to change"
    ],
    whatItIncludes: [
      "Survey design, translation and distribution across countries",
      "Analysis by country, team and theme, with care over small groups",
      "Facilitated action planning with global and local leaders"
    ],
    whenNeeded: [
      "No engagement data exists for some of your countries",
      "Previous global surveys did not lead to visible local action",
      "Understanding engagement before a change or integration"
    ],
    whoWeSupport: "Employers who want engagement data from every country they operate in, and action that follows from it.",
    deliveryApproach: [
      "Design, translate and distribute the survey",
      "Analyse results by country, team and theme",
      "Facilitate action planning with leaders",
      "Support follow-through and communication"
    ],
    engagementOptions: ["Survey and analysis only", "Survey plus facilitated action planning"],
    whyApex: "As much attention goes to what each country does after the survey as to the survey itself.",
    relatedServiceSlugs: ["employee-experience-strategy-firm", "leadership-and-management-training-firm", "workplace-wellbeing-and-mental-health-firm"],
    relatedSectorSlugs: ["hr-company-for-professional-services", "hr-company-for-manufacturers", "hr-company-for-care-homes"],
    faqs: [
      {
        "id": "anonymous",
        "question": "How are responses protected in small country teams?",
        "answer": "Anonymity or confidentiality settings, including minimum reporting group sizes, are agreed upfront and explained to employees before the survey opens."
      }
    ],
    outOfScope: [
      "A guarantee that individual respondents cannot be identified: this is harder to assure in small teams or through detailed free-text comments, and should be considered when agreeing the survey approach.",
      "Guaranteed participation, response rates or candid answers.",
      "Guaranteed engagement improvement or successful implementation of the resulting action plan.",
      "Scientific, psychometric or clinical validation of the survey instrument.",
      "Survey results presented as objective truth: results are one input that informs, rather than replaces, management judgement.",
      "A named survey platform, benchmark database or proprietary scoring system: the specific tools and data sources used are agreed as part of the engagement.",
      "Data access, reporting thresholds, free-text handling, retention and employee communications assumed by default: these are agreed and confirmed as part of setting up the engagement.",
    ],
    differentiationNote:
      "Employee Engagement Surveys & Action Planning is a specific listening exercise: designing, running and acting on a survey. It is distinct from Employee Experience Strategy, which looks at the wider employee journey beyond any one survey; from Culture Transformation, which focuses on organisational behaviours rather than survey data specifically; from Workplace Wellbeing & Mental Health, which addresses wellbeing specifically rather than engagement broadly; and from general performance-management processes, which assess individual performance rather than aggregate employee sentiment.",
    additionalFaqs: [
      {
        "id": "anonymous-vs-confidential",
        "question": "What is the difference between an anonymous and a confidential engagement survey?",
        "answer": "An anonymous survey is designed so responses cannot be traced to an individual. A confidential survey handles identifiable responses carefully and shares them only in a controlled way. Which approach is used, and its limits in small teams or with free-text answers, is agreed and explained before launch, along with how data protection rules in each country apply."
      },
      {
        "id": "small-groups",
        "question": "Could someone in a small overseas team be identified?",
        "answer": "It is possible, especially in small teams or through detailed comments, even where a survey is meant to be anonymous or confidential. Reporting thresholds and comment handling are agreed to manage this risk, but it cannot be removed entirely."
      },
      {
        "id": "objective-truth",
        "question": "Should results from different countries be compared directly?",
        "answer": "With care. Response styles differ between cultures, so results are one useful input alongside local managers' knowledge, not an objective, standalone truth or a substitute for management judgement."
      }
    ],
    legalReviewRequired: false,
  },
  {
    slug: "employer-branding-and-employee-value-proposition-evp-firm",
    categorySlug: "employee-experience-and-engagement-firm",
    metaDescription: "Apex HR is an employer branding firm defining a global Employee Value Proposition (EVP) that is adapted to resonate with candidates in each market.",
    primaryKeyword: "employer branding and EVP",
    heroSummary: "A global employer brand and value proposition, adapted so it is credible to candidates in each country you hire in.",
    employerChallenge: "A single Employee Value Proposition (EVP), what it is really like to work for you, rarely lands the same way in every market. What attracts candidates in one country may matter little in another, and a brand known at home may be unknown where you are now hiring.",
    businessOutcomes: [
      "One honest EVP with messages adapted for each market",
      "Recruitment marketing in each country that matches the real experience",
      "Stronger attraction in markets where your brand is not yet known"
    ],
    whatItIncludes: [
      "Research with employees and candidates in each country",
      "A global EVP and local message variations",
      "Guidance on applying it across local recruitment channels"
    ],
    whenNeeded: [
      "Entering a market where candidates do not know your name",
      "One employer brand is used everywhere and lands unevenly",
      "Your brand and the real employee experience have drifted apart"
    ],
    whoWeSupport: "Employers hiring in several countries who want an employer brand that is credible in each of them.",
    deliveryApproach: [
      "Research experience and perception in each country",
      "Define the global EVP and local variations",
      "Develop messaging and guidance",
      "Support rollout across recruitment channels"
    ],
    engagementOptions: ["EVP research and definition", "EVP plus rollout support"],
    whyApex: "The EVP is built from what employees and candidates in each market actually say, not written at head office in isolation.",
    relatedServiceSlugs: ["employee-experience-strategy-firm", "permanent-recruitment-firm", "graduate-schemes-and-early-careers-design-firm"],
    relatedSectorSlugs: ["hr-company-for-it", "hr-company-for-startups-and-scale-ups", "hr-company-for-hospitality"],
    faqs: [
      {
        "id": "marketing",
        "question": "Will Apex HR produce the creative for each country?",
        "answer": "The service defines the EVP and messaging framework; creative execution can be coordinated with your marketing team or agency in each market."
      }
    ],
    outOfScope: [
      "Guaranteed applicant numbers, quality of hire, candidate acceptance, retention or reputation improvement.",
      "Exclusive access to candidates or recruitment channels, or a proprietary applicant database.",
      "Guaranteed reach, search ranking, engagement or recruitment outcomes from EVP or employer-brand messaging.",
      "Endorsement of your employer brand by employees: messaging reflects genuine research, not a claimed formal endorsement.",
      "Ownership, management or guaranteed influence over third-party employer review platforms.",
      "Delivery of recruitment campaigns or recruitment marketing execution: this service defines the EVP and messaging framework; creative and campaign delivery sits with your marketing function, agency, or Apex HR's recruitment services separately.",
    ],
    differentiationNote:
      "Employer Branding & Employee Value Proposition (EVP) work defines and communicates what it is genuinely like to work for you. It is distinct from Apex HR's recruitment delivery services, such as Permanent Recruitment, which fill specific vacancies, from recruitment marketing campaign execution, and from Employee Experience Strategy, which addresses the wider employee journey rather than how that experience is defined and communicated externally.",
    additionalFaqs: [
      {
        "id": "vs-recruitment",
        "question": "Is EVP work the same as running recruitment campaigns?",
        "answer": "No. This service defines the Employee Value Proposition (EVP) and messaging framework. Campaigns and vacancy delivery are separate and can be coordinated with your marketing team, agency or Apex HR's recruitment services."
      },
      {
        "id": "employee-endorsement",
        "question": "Does the EVP claim to speak for every employee?",
        "answer": "No. Messaging is grounded in research into what employees value, but it is not presented as an endorsement by every employee, and employee statements are never fabricated or attributed without basis."
      },
      {
        "id": "guarantees",
        "question": "Will a new EVP increase applications in every market?",
        "answer": "That cannot be promised. A credible EVP can support attraction and retention, but Apex HR cannot guarantee applicant numbers, quality of hire, acceptance rates, retention or reputation outcomes."
      }
    ],
    legalReviewRequired: false,
  },
  {
    slug: "workplace-wellbeing-and-mental-health-firm",
    categorySlug: "employee-experience-and-engagement-firm",
    metaDescription: "Apex HR is a workplace wellbeing firm helping employers support wellbeing across countries, cultures and remote teams with a practical, sustained approach.",
    primaryKeyword: "workplace wellbeing and mental health",
    heroSummary: "A workplace wellbeing approach for teams across countries and cultures, built into how work is organised rather than a single awareness day.",
    employerChallenge: "Attitudes to mental health, the support available and the language people use differ widely between countries. A wellbeing programme designed for one market may go unused in another, while remote staff in different time zones face pressures head office never sees.",
    businessOutcomes: [
      "A wellbeing approach that makes sense in each country",
      "Managers more confident having supportive conversations across cultures",
      "Less avoidable absence linked to workload and working patterns"
    ],
    whatItIncludes: [
      "Review of wellbeing practice and risk areas in each country",
      "A wellbeing strategy with practical, culturally appropriate initiatives",
      "Guidance for managers on supportive conversations"
    ],
    whenNeeded: [
      "Wellbeing support is strong in some countries and absent in others",
      "Remote or overseas teams show signs of strain",
      "Building a wellbeing strategy for the first time"
    ],
    whoWeSupport: "Employers who want a sustained approach to wellbeing across their countries and working patterns.",
    deliveryApproach: [
      "Review wellbeing practice and risk areas by country",
      "Design a strategy and practical initiatives",
      "Support managers with training on wellbeing conversations",
      "Review impact over time"
    ],
    engagementOptions: ["Wellbeing strategy review", "Strategy plus manager training"],
    whyApex: "This is HR strategy and manager capability support. It is not a substitute for clinical or occupational health advice, which is signposted where appropriate.",
    relatedServiceSlugs: ["employee-experience-strategy-firm", "culture-transformation-firm", "employee-engagement-surveys-and-action-planning-firm"],
    relatedSectorSlugs: ["hr-company-for-care-homes", "hr-company-for-healthcare", "hr-company-for-education"],
    faqs: [
      {
        "id": "clinical",
        "question": "Does Apex HR provide mental health treatment or counselling?",
        "answer": "No. This is HR strategy and manager capability support. Employees who need clinical support should be signposted to appropriate occupational health or medical services in their country."
      }
    ],
    outOfScope: [
      "Medical care, diagnosis, treatment, therapy, counselling or occupational-health provision: this is workplace and HR support, not a clinical service.",
      "A decision on whether an individual employee is medically fit for work: this is a clinical or occupational-health judgement, not an HR one.",
      "Diagnostic, treatment or emergency guidance for any individual: complex or urgent individual health questions require appropriately qualified professional input, sought separately.",
      "Guaranteed improved health, reduced absence, reduced stress, productivity, engagement or legal compliance.",
      "A guarantee of confidentiality where employer processes, safeguarding duties or information-sharing requirements may apply.",
      "An assumption that any policy, workshop or wellbeing programme can prevent every workplace or health problem.",
      "A suggestion that employee wellbeing is solely the individual employee's responsibility: organisational and management factors are part of this work.",
    ],
    differentiationNote:
      "Workplace Wellbeing & Mental Health is HR-led organisational support (reviewing working conditions, building manager capability and designing a wellbeing approach), distinct from occupational health (clinical assessment and fitness-for-work judgements), employee assistance programmes (individual, confidential support services), and clinical or therapeutic services (diagnosis and treatment). It also differs from Employee Engagement Surveys & Action Planning, which addresses engagement broadly rather than wellbeing specifically, and from general Culture Transformation work, which addresses organisational behaviours more widely.",
    additionalFaqs: [
      {
        "id": "fit-for-work",
        "question": "Can Apex HR decide whether someone is fit to work?",
        "answer": "No. Fitness-for-work decisions are a clinical or occupational health judgement and are not part of Apex HR's support."
      },
      {
        "id": "vs-eap",
        "question": "Does an employee assistance programme cover the same ground?",
        "answer": "No. An employee assistance programme gives individual, confidential support to employees, and availability differs by country. This service is HR-led organisational and manager support; the two complement each other."
      },
      {
        "id": "confidentiality-limits",
        "question": "Is everything shared during wellbeing work kept confidential?",
        "answer": "Not in every circumstance. Safeguarding duties and information-sharing requirements can mean some information must be shared or acted on, and health information is treated as sensitive data in many countries. This is explained at the start."
      }
    ],
    legalReviewRequired: false,
  },
  {
    slug: "diversity-equity-and-inclusion-dei-consulting-firm",
    categorySlug: "employee-experience-and-engagement-firm",
    metaDescription: "Apex HR is a Diversity, Equity & Inclusion (DEI) consulting firm helping employers build inclusion across countries with different laws and expectations.",
    primaryKeyword: "DEI consulting",
    heroSummary: "Diversity, Equity & Inclusion (DEI) consulting for organisations working across countries, where the law, the language and the priorities all differ.",
    employerChallenge: "Inclusion means different things in different places. Some countries set employment equity targets, others restrict the data employers may collect, and the terms people find credible vary. A programme written for one market can fall flat, or create risk, in another.",
    businessOutcomes: [
      "A clear starting point for inclusion in each country",
      "Global priorities with locally appropriate actions",
      "Greater trust that commitments lead to action"
    ],
    whatItIncludes: [
      "Review of inclusion practice, data and context in each country",
      "Global priorities and local focus areas",
      "Guidance on building inclusion into hiring, reward and development"
    ],
    whenNeeded: [
      "One DEI programme is used everywhere and lands unevenly",
      "Entering a country with its own equity or reporting requirements",
      "Moving from a statement to practical action"
    ],
    whoWeSupport: "Employers who want a practical approach to inclusion that respects each country's law and context.",
    deliveryApproach: [
      "Review current position, data rules and employee feedback by country",
      "Agree global priorities and local focus areas",
      "Design practical initiatives",
      "Support embedding inclusion in everyday HR processes"
    ],
    engagementOptions: ["DEI review and priority-setting", "Review plus implementation support"],
    whyApex: "The work starts from your data and each country's context, rather than applying one market's DEI model everywhere.",
    relatedServiceSlugs: ["pay-equity-and-pay-gap-reporting-firm", "culture-transformation-firm", "employee-experience-strategy-firm"],
    relatedSectorSlugs: ["hr-company-for-professional-services", "hr-company-for-education", "hr-company-for-charity"],
    faqs: [
      {
        "id": "legal",
        "question": "Does this cover equality and employment equity law in each country?",
        "answer": "This is a practical HR and strategy service. Equality, anti-discrimination and employment equity obligations differ by country and should be confirmed with a qualified employment lawyer in each jurisdiction."
      }
    ],
    outOfScope: [
      "Guaranteed representation, hiring, promotion, retention, belonging, inclusion or cultural outcomes.",
      "A claim that any process, policy or training eliminates bias or discrimination.",
      "Legal compliance, certification or regulatory approval: equality-law compliance should be confirmed with a qualified employment lawyer.",
      "Employment decisions made by Apex HR: hiring, promotion, retention and other employment decisions remain with your organisation.",
      "Invented workforce demographics, pay gaps, protected-characteristic findings or benchmark data: any data used is your organisation's own, agreed as part of the engagement.",
      "A description of any process as automatically fair, unbiased or objective.",
      "Automated decision-making or profiling based on protected characteristics.",
      "Treating employees as interchangeable representatives of a demographic group.",
    ],
    differentiationNote:
      "Diversity, Equity & Inclusion (DEI) Consulting supports organisational strategy, policy and practice. It is distinct from Culture Transformation (broader organisational behaviours), Employee Experience Strategy (the wider employee journey), Employee Engagement Surveys & Action Planning (a specific listening exercise), Pay Equity & Pay Gap Reporting (pay-specific analysis and reporting), and general recruitment services (filling specific vacancies), though DEI considerations can connect to all of these.",
    additionalFaqs: [
      {
        "id": "vs-pay-equity",
        "question": "Does DEI consulting include pay gap analysis?",
        "answer": "Not on its own. Pay Equity & Pay Gap Reporting analyses pay patterns. DEI Consulting covers wider strategy, policy and practice; the two are often connected but are separate services."
      },
      {
        "id": "bias-elimination",
        "question": "Can bias be removed from our processes completely?",
        "answer": "No. Practical initiatives can reduce identified risks and improve practice over time, but no process, policy or training can eliminate bias or discrimination entirely."
      },
      {
        "id": "data",
        "question": "Can you analyse workforce demographic data in every country?",
        "answer": "Only where it is lawful and agreed. What can be collected differs by country, so data sources, access, purpose and reporting are agreed as part of the engagement. No workforce demographics, pay gaps or protected-characteristic findings are assumed or invented."
      },
      {
        "id": "employment-decisions",
        "question": "Does Apex HR take part in hiring or promotion decisions?",
        "answer": "No. Apex HR supports strategy, policy and practice. Hiring, promotion, retention and other employment decisions remain with your organisation."
      }
    ],
    legalReviewRequired: true,
  },

  // ---- HR Technology & People Analytics ----
  {
    slug: "hris-implementation-firm",
    categorySlug: "hr-technology-and-people-analytics-firm",
    metaDescription: "Apex HR is an HRIS implementation firm helping employers roll out one HR system across several countries, with local data, language and privacy needs covered.",
    primaryKeyword: "HRIS implementation",
    heroSummary: "Support implementing an HRIS across several countries, so one system handles each market's data, language and local HR rules.",
    employerChallenge: "A Human Resources Information System (HRIS) rolled out across countries has to cope with different leave rules, payroll interfaces, languages, data protection laws and ways of working. Projects that configure for head office first often stall when they reach the other markets.",
    furtherReading: "Our guide walks through [the HRIS implementation process step by step](https://www.apexhrllc.co.uk/hris-implementation-process-a-step-by-step-guide-for-uk-hr-teams/).",
    businessOutcomes: [
      "A better-planned rollout across countries",
      "Group HR processes reviewed, with local variations defined",
      "Consistent workforce data across every market"
    ],
    whatItIncludes: [
      "Requirements and process review in each country",
      "Implementation planning, including the order of country rollouts",
      "Support with data migration, local configuration and go-live"
    ],
    whenNeeded: [
      "Moving several countries onto one HR system",
      "Each country keeps employee records in its own spreadsheets or tools",
      "A previous rollout worked at head office but not in other markets"
    ],
    whoWeSupport: "Employers implementing an HR information system for people in more than one country.",
    deliveryApproach: [
      "Review processes and requirements by country",
      "Support configuration decisions for global and local needs",
      "Plan the rollout and manage stakeholders in each market",
      "Support go-live and early adoption"
    ],
    engagementOptions: ["Requirements and planning support", "Full implementation project support"],
    whyApex: "Implementation starts with how HR works in each of your countries, so the system supports local practice instead of copying head-office spreadsheets.",
    relatedServiceSlugs: ["hr-software-selection-firm", "people-analytics-and-hr-dashboards-firm", "digital-hr-transformation-firm"],
    relatedSectorSlugs: ["hr-company-for-professional-services", "hr-company-for-it", "hr-company-for-manufacturers"],
    faqs: [
      {
        "id": "vendor",
        "question": "Is Apex HR tied to a particular HR system?",
        "answer": "No. Apex HR is not a software vendor or reseller. Implementation support focuses on your processes, countries and data, not on selling any particular system."
      }
    ],
    outOfScope: [
      "Error-free data migration: data quality is reviewed and planned for, but migration risk cannot be guaranteed away entirely.",
      "Guaranteed system compatibility, uninterrupted operation, or guaranteed data accuracy after migration.",
      "Security or privacy compliance certification: this should be confirmed with the software vendor and, where needed, a qualified data-protection or information-security professional.",
      "Guaranteed user adoption, fixed delivery dates, or guaranteed financial savings from the implementation.",
      "Acting as the software vendor, hosting provider, cybersecurity assessor or data controller for the system: these roles sit with the vendor and your organisation as data controller.",
    ],
    differentiationNote:
      "HRIS Implementation supports planning and delivering the implementation of a specific HR system once selected. It is distinct from HR Software Selection, which supports choosing which system to implement, and from Digital HR Transformation, which is a wider organisational change effort that can extend well beyond any single system implementation.",
    additionalFaqs: [
      {
        "id": "vs-selection",
        "question": "Do we need to choose a system before implementation support starts?",
        "answer": "Usually, yes. HR Software Selection helps choose the system. HRIS Implementation plans and delivers the rollout once a system is chosen."
      },
      {
        "id": "vs-transformation",
        "question": "Is an HRIS rollout the same as digital HR transformation?",
        "answer": "No. Digital HR Transformation is a wider change across processes, data and ways of working, often involving several systems. HRIS Implementation focuses on rolling out one HR information system."
      },
      {
        "id": "data-controller",
        "question": "Who is responsible for employee data in the new system?",
        "answer": "Your organisation remains the data controller. Apex HR supports the implementation project, not hosting, security or the data controller role, and cross-border data transfers should be checked with your data protection adviser."
      }
    ],
    legalReviewRequired: false,
  },
  {
    slug: "hr-software-selection-firm",
    categorySlug: "hr-technology-and-people-analytics-firm",
    metaDescription: "Apex HR is an HR software selection firm helping employers choose a system that supports every country they employ in, based on their own requirements.",
    primaryKeyword: "HR software selection",
    heroSummary: "Requirements-led help choosing HR software that supports all the countries you employ in, not just the one where head office sits.",
    employerChallenge: "Many HR systems look strong in their home market and weaker elsewhere: local payroll links, statutory leave types, languages and data residency can all be gaps. Choosing on a demo built around one country can mean years of workarounds in the others.",
    businessOutcomes: [
      "A system matched to the countries and requirements you have",
      "A structured, well-documented selection decision",
      "Less risk of re-selecting when you enter new markets"
    ],
    whatItIncludes: [
      "Requirements gathering across HR, finance and each country",
      "Market review and shortlist with country coverage in mind",
      "Support through demos, reference checks and the decision"
    ],
    whenNeeded: [
      "Choosing HR software for a multi-country workforce",
      "Your current system does not support some of your countries",
      "You want a view from outside any vendor before committing"
    ],
    whoWeSupport: "Employers choosing HR software for people in more than one country.",
    deliveryApproach: [
      "Gather requirements from HR, stakeholders and country teams",
      "Review the market and shortlist suitable systems",
      "Run structured demos and evaluation",
      "Hand over to implementation planning"
    ],
    engagementOptions: ["Requirements and shortlist support", "Full selection process support"],
    whyApex: "Apex HR is not a software vendor or reseller and receives no vendor commission, so the shortlist is based on how well each system fits your countries and requirements.",
    relatedServiceSlugs: ["hris-implementation-firm", "people-analytics-and-hr-dashboards-firm", "digital-hr-transformation-firm"],
    relatedSectorSlugs: ["hr-company-for-professional-services", "hr-company-for-it", "hr-company-for-financial-services"],
    faqs: [
      {
        "id": "independent",
        "question": "Does Apex HR earn commission from HR software vendors?",
        "answer": "No. Apex HR is not a software vendor or reseller, is not affiliated with any vendor and receives no commission. Recommendations follow your requirements."
      }
    ],
    outOfScope: [
      "A guarantee of best fit, price, compatibility, security or compliance for any recommended system.",
      "A guarantee of implementation success or return on investment: this service covers selection, not implementation delivery, which is a separate activity (see HRIS Implementation).",
      "The purchasing decision itself: requirements and evaluation support inform the decision, but the client makes the final purchasing decision.",
      "Vendor partnerships, private vendor data, or product certifications: Apex HR is not a reseller and does not claim exclusive or private vendor relationships.",
    ],
    differentiationNote:
      "HR Software Selection helps define requirements and assess suitable systems, distinct from HRIS Implementation, which delivers the implementation once a system is chosen. The client makes the final purchasing decision; this service informs that decision rather than making it.",
    additionalFaqs: [
      {
        "id": "decision-owner",
        "question": "Who chooses the system in the end?",
        "answer": "You do. This service supports requirements, market review and evaluation, but the purchasing decision stays with your organisation."
      },
      {
        "id": "vs-implementation",
        "question": "Will you also implement the system we choose?",
        "answer": "That is a separate service. See HRIS Implementation for support once a system has been selected."
      },
      {
        "id": "roi",
        "question": "Will the chosen system pay for itself?",
        "answer": "That cannot be guaranteed. Good requirements work improves the odds, but return depends on many factors beyond selection, including implementation and adoption in each country."
      }
    ],
    legalReviewRequired: false,
  },
  {
    slug: "people-analytics-and-hr-dashboards-firm",
    categorySlug: "hr-technology-and-people-analytics-firm",
    metaDescription: "Apex HR is a people analytics firm bringing HR data from different countries and systems together into dashboards leaders can use and compare.",
    primaryKeyword: "people analytics and HR dashboards",
    heroSummary: "People analytics that bring workforce data from every country into one view, with dashboards leaders can trust and compare.",
    employerChallenge: "International employers often hold HR data in different systems, formats and definitions in each country. Headcount, turnover and absence are counted differently, so group figures are slow to produce and hard to compare.",
    furtherReading: "Our article explains [what people analytics is and how HR can use it](https://www.apexhrllc.co.uk/what-is-people-analytics-and-how-can-hr-use-it-in-uk/).",
    businessOutcomes: [
      "Workforce figures defined the same way in every country",
      "Dashboards leaders and country managers use",
      "Better-informed people decisions across markets"
    ],
    whatItIncludes: [
      "Review of HR data sources and reporting in each country",
      "Common metric definitions across the group",
      "Dashboard design for group and country views",
      "Guidance on using insight in decisions"
    ],
    whenNeeded: [
      "Group HR reporting is assembled by hand from each country",
      "Countries define turnover or headcount differently",
      "Leaders want a reliable view of the global workforce"
    ],
    whoWeSupport: "Employers with workforce data spread across countries and systems who want one reliable view.",
    deliveryApproach: [
      "Review data sources and current reporting",
      "Agree common definitions and the metrics that matter",
      "Design group and country dashboards",
      "Support adoption by leaders and managers"
    ],
    engagementOptions: ["Metrics and dashboard design", "Design plus ongoing analytics support"],
    whyApex: "The focus is on agreeing what each number means across your countries, then building the few measures that inform decisions.",
    relatedServiceSlugs: ["hris-implementation-firm", "digital-hr-transformation-firm", "strategic-workforce-planning-firm"],
    relatedSectorSlugs: ["hr-company-for-it", "hr-company-for-financial-services", "hr-company-for-professional-services"],
    faqs: [
      {
        "id": "system",
        "question": "Do all our countries need to be on one HR system first?",
        "answer": "Not always. Analytics can often be built from existing sources if definitions are agreed. A single system makes it easier but is not essential to start."
      }
    ],
    outOfScope: [
      "Predictive certainty: analytics can highlight patterns and inform decisions, not predict outcomes with certainty.",
      "Causation drawn from dashboard correlations: a correlation shown on a dashboard does not by itself prove one factor causes another.",
      "Complete or error-free data: analysis and dashboards are only as reliable as the underlying data provided.",
      "Automatic anonymity or guaranteed confidentiality of underlying employee data: data handling, access and reporting thresholds are agreed as part of the engagement.",
      "A claim that dashboards or metrics are objective or bias-free: metric design and interpretation involve judgement.",
      "Identification of individual employee intentions, such as an intention to resign.",
      "Automated final employment decisions based on dashboard data: decisions remain with your organisation's management, informed by, not determined by, the data.",
      "A proprietary algorithm or benchmark dataset: metrics and dashboards are built around your own data and agreed definitions.",
    ],
    differentiationNote:
      "People Analytics & HR Dashboards defines workforce measures and presents HR reporting to inform decisions on an ongoing basis. It differs from reporting delivered as part of a specific, one-off analysis in other services, such as Pay Equity & Pay Gap Reporting's pay-specific analysis, by focusing on broader, ongoing workforce metrics and dashboards.",
    additionalFaqs: [
      {
        "id": "predictive",
        "question": "Can analytics predict which employees will resign?",
        "answer": "No. Analytics can highlight patterns worth investigating, such as trends linked to turnover in a country or team, but cannot identify individual intentions or predict outcomes with certainty."
      },
      {
        "id": "data-quality",
        "question": "How much can we rely on figures combined from several countries?",
        "answer": "It depends on the quality and consistency of each country's data. Limitations are made clear as part of the work rather than presented as complete or error-free."
      },
      {
        "id": "decisions",
        "question": "Will dashboards make decisions about individual employees?",
        "answer": "No. Dashboards inform decisions; employment decisions remain with your managers, applying judgement alongside the data."
      }
    ],
    legalReviewRequired: false,
  },
  {
    slug: "digital-hr-transformation-firm",
    categorySlug: "hr-technology-and-people-analytics-firm",
    metaDescription: "Apex HR is a digital HR transformation firm helping international employers modernise HR processes, systems and service delivery across their countries.",
    primaryKeyword: "digital HR transformation",
    heroSummary: "Digital HR transformation for organisations across several countries, modernising processes, systems and HR service delivery at a pace each market can sustain.",
    employerChallenge: "International HR often runs on a mix of local systems, email and paper, with each country solving the same problems differently. Transformation programmes that try to change everything at once tend to stall in the markets furthest from head office.",
    furtherReading: "Our article compares [digital and traditional HR and what changes during a transformation](https://www.apexhrllc.co.uk/digital-hr-vs-traditional-hr-in-uk-what-changes-during-hr-transformation/).",
    businessOutcomes: [
      "Less manual HR administration across countries",
      "Technology and processes adopted in every market",
      "An HR operating model that can scale into new countries"
    ],
    whatItIncludes: [
      "Review of HR processes and technology in each country",
      "A transformation roadmap, including sequencing by market",
      "Support with delivery and adoption"
    ],
    whenNeeded: [
      "HR processes differ and remain manual from country to country",
      "Planning shared HR services or a global HR operating model",
      "A previous transformation stalled outside head office"
    ],
    whoWeSupport: "Employers modernising HR technology, processes and service delivery across several countries.",
    deliveryApproach: [
      "Review processes and technology by country",
      "Design a realistic roadmap and rollout sequence",
      "Support delivery of priority initiatives",
      "Support adoption by HR teams in each market"
    ],
    engagementOptions: ["Transformation roadmap", "Roadmap plus delivery support"],
    whyApex: "The roadmap is sized for what your HR teams in each country can absorb, not an unlimited technology wish-list.",
    relatedServiceSlugs: ["hris-implementation-firm", "hr-software-selection-firm", "people-analytics-and-hr-dashboards-firm"],
    relatedSectorSlugs: ["hr-company-for-professional-services", "hr-company-for-manufacturers", "hr-company-for-financial-services"],
    faqs: [
      {
        "id": "scope",
        "question": "Does digital HR transformation mean replacing every local system?",
        "answer": "Not necessarily. It can include process redesign, shared services and better use of existing systems as well as new technology."
      }
    ],
    outOfScope: [
      "Guaranteed adoption, productivity gains or financial savings from a transformation programme.",
      "A guaranteed completion date or disruption-free delivery.",
      "A guarantee that transformation succeeds: success depends on factors including leadership commitment and change adoption, not the roadmap alone.",
      "Purchasing or installing a single system as a complete transformation: this is broader organisational change spanning processes, data, technology and ways of working.",
    ],
    differentiationNote:
      "Digital HR Transformation is a wider organisational change effort spanning HR processes, data, technology and ways of working, broader than implementing one system (HRIS Implementation) or selecting software (HR Software Selection), and distinct from general Change Management, which supports the people side of change more generally rather than HR-technology-led transformation specifically.",
    additionalFaqs: [
      {
        "id": "vs-single-system",
        "question": "How is transformation different from rolling out one HR system?",
        "answer": "Rolling out a single system is covered by HRIS Implementation. Digital HR Transformation is broader, often spanning several processes, data sources and systems across countries."
      },
      {
        "id": "vs-change-management",
        "question": "Where does change management fit into HR transformation?",
        "answer": "Change Management supports the people side of change generally. Digital HR Transformation is about modernising HR technology, data and processes, and can draw on change management during delivery."
      },
      {
        "id": "timescale",
        "question": "Can you commit to a completion date for the transformation?",
        "answer": "No. Timescales depend on scope, resourcing and how each country adopts change. A realistic roadmap is built together, but a fixed completion date cannot be guaranteed."
      }
    ],
    legalReviewRequired: false,
  },
  {
    slug: "ai-workplace-policy-and-hr-integration-firm",
    categorySlug: "hr-technology-and-people-analytics-firm",
    metaDescription: "Apex HR is an AI workplace policy firm helping international employers set one policy for workplace AI use, with attention to differing rules by country.",
    primaryKeyword: "AI workplace policy",
    heroSummary: "A workplace policy for how artificial intelligence (AI) tools are used across your organisation, written with the different rules in your countries in mind.",
    employerChallenge: "Employees everywhere are using AI tools, but the rules differ by country. The EU AI Act treats many uses of AI in recruitment and employment as high-risk, some US jurisdictions regulate automated hiring tools, and data protection laws restrict what can be shared. Few employers have one policy that works across their markets.",
    businessOutcomes: [
      "One clear policy on AI use across your countries",
      "Lower risk around confidential and personal data",
      "Consistent expectations for managers and employees everywhere"
    ],
    whatItIncludes: [
      "Review of AI tool use and risk areas by country",
      "A group AI workplace policy with local notes where rules differ",
      "Guidance for managers and employees on using the policy"
    ],
    whenNeeded: [
      "No policy on AI use exists, or it covers only one country",
      "Employees are already using AI tools informally",
      "Considering AI in recruitment or HR processes"
    ],
    whoWeSupport: "Employers with people in one or more countries who want clear guidance on AI use at work.",
    deliveryApproach: [
      "Review AI tool use and risk areas",
      "Draft the policy, flagging where local rules differ",
      "Support communication and manager guidance",
      "Review the policy as regulation and practice change"
    ],
    engagementOptions: ["AI policy drafting", "Policy plus wider HR-process AI advisory"],
    whyApex: "This is HR policy and process guidance, not legal or data protection advice. Legal questions in each country should be confirmed with a qualified adviser.",
    relatedServiceSlugs: ["employee-handbooks-and-hr-policies-firm", "digital-hr-transformation-firm", "hr-compliance-audit-firm"],
    relatedSectorSlugs: ["hr-company-for-it", "hr-company-for-professional-services", "hr-company-for-financial-services"],
    faqs: [
      {
        "id": "data-protection",
        "question": "Does the policy cover data protection rules in each country?",
        "answer": "General HR policy guidance is provided. Data protection questions, including cross-border data transfers, should be confirmed with a qualified data protection or legal adviser in the relevant jurisdiction."
      }
    ],
    outOfScope: [
      "A claim of legal or regulatory compliance, cybersecurity assurance, or formal data-protection compliance certification.",
      "Formal auditing or certification of AI systems or tools.",
      "A claim that AI is accurate, safe, explainable or unbiased: this depends on the specific tool and its use, not something Apex HR certifies.",
      "A claim that a policy alone eliminates misuse, discrimination or other risk from AI tools.",
      "Automated employment decisions made by Apex HR, or a claim that automated decisions are compliant without human oversight: meaningful human responsibility is expected to remain in employment decisions.",
      "Certainty about future AI regulation: the regulatory landscape is still developing and specific requirements should be confirmed against current authoritative guidance.",
      "Software development, technical AI implementation or system security work: this is workplace HR policy and process guidance, not technical AI build or security assessment.",
    ],
    differentiationNote:
      "AI Workplace Policy & HR Integration covers workplace policy, governance and HR-process considerations for how AI tools are used by people at work. It is distinct from software development, technical AI implementation and system security work, which are specialist technical disciplines, not part of this HR policy service.",
    additionalFaqs: [
      {
        "id": "compliance",
        "question": "Does an AI policy make us compliant with AI regulation?",
        "answer": "No. This is HR policy and process guidance. Legal, regulatory, cybersecurity or data protection questions should be confirmed with qualified specialist advisers, particularly as AI regulation develops differently across countries."
      },
      {
        "id": "human-oversight",
        "question": "Will Apex HR use AI to make employment decisions for us?",
        "answer": "No. Apex HR does not make employment decisions using AI, automated or otherwise. Meaningful human responsibility is expected to remain in employment decisions, and the policy reflects that."
      },
      {
        "id": "vs-technical",
        "question": "Does this cover building or securing AI systems?",
        "answer": "No. It covers workplace HR policy and governance. Software development, technical AI implementation and system security are separate specialist disciplines."
      }
    ],
    legalReviewRequired: true,
  },

  // ---- Strategic HR & Workforce Advisory ----
  {
    slug: "people-strategy-firm",
    categorySlug: "strategic-hr-and-workforce-advisory-firm",
    metaDescription: "Apex HR is a people strategy firm helping international employers connect HR priorities in every country to where the business is heading next.",
    primaryKeyword: "people strategy",
    heroSummary: "A people strategy that links HR priorities in each of your countries to the business plan, including the markets you plan to enter.",
    employerChallenge: "In international businesses, HR priorities are often set country by country, shaped by local issues rather than the group's direction. Leadership then finds that the people plan does not support expansion, integration or the next stage of growth.",
    businessOutcomes: [
      "HR priorities aligned with the group's strategy",
      "A roadmap that covers current and planned markets",
      "A stronger voice for people issues at leadership level"
    ],
    whatItIncludes: [
      "Review of business strategy and HR activity by country",
      "Group people priorities and the local priorities that support them",
      "A practical roadmap for delivery"
    ],
    whenNeeded: [
      "Each country sets its own HR priorities",
      "Planning expansion into new markets",
      "No people strategy exists at group level"
    ],
    whoWeSupport: "Leadership teams in international businesses who want HR to support the strategy in every market.",
    deliveryApproach: [
      "Understand strategy, markets and priorities",
      "Review HR activity and capability in each country",
      "Define group and local priorities and a roadmap",
      "Support delivery and review"
    ],
    engagementOptions: ["Strategy definition", "Strategy plus ongoing delivery support"],
    whyApex: "Strategy work starts from your business goals and the markets you operate in, not a generic HR framework.",
    relatedServiceSlugs: ["strategic-workforce-planning-firm", "fractional-hr-director-chief-people-officer-firm", "organisation-design-firm"],
    relatedSectorSlugs: ["hr-company-for-it", "hr-company-for-professional-services", "hr-company-for-startups-and-scale-ups"],
    faqs: [
      {
        "id": "size",
        "question": "Does a business with a few countries need a people strategy?",
        "answer": "Yes. Even a small leadership team benefits from a deliberate people strategy, especially before entering new markets."
      }
    ],
    outOfScope: [
      "Guaranteed growth, engagement, retention, productivity, workforce performance or financial results.",
      "Corporate or commercial strategy decisions: this is people strategy aligned to business goals, not a substitute for your organisation's overall corporate strategy, which remains a leadership responsibility.",
      "Final decisions on organisational direction: leadership retains responsibility for organisational decisions; this service informs and supports, not replaces, that responsibility.",
    ],
    differentiationNote:
      "People Strategy connects HR priorities to organisational needs at a strategic level. It is distinct from Strategic Workforce Planning, which focuses specifically on future headcount, capability and skills modelling; from Organisation Design, which focuses on structure; from Fractional HR Director/Chief People Officer support, which provides ongoing senior HR leadership capacity; and from ongoing outsourced HR, which delivers day-to-day HR operational support.",
    additionalFaqs: [
      {
        "id": "vs-workforce-planning",
        "question": "Is a people strategy the same as a workforce plan?",
        "answer": "No. Strategic Workforce Planning focuses on future headcount, capability and skills. People Strategy is broader, linking all HR priorities to business goals."
      },
      {
        "id": "vs-fractional",
        "question": "Should we hire a fractional HR director or commission a people strategy?",
        "answer": "A Fractional HR Director/Chief People Officer provides ongoing, part-time senior HR leadership. People Strategy is a defined piece of strategic work. They are often used together but are separate services."
      },
      {
        "id": "corporate-strategy",
        "question": "Will Apex HR set our business strategy?",
        "answer": "No. The work links people priorities to your existing business goals. Corporate strategy remains a leadership responsibility."
      }
    ],
    legalReviewRequired: false,
  },
  {
    slug: "strategic-workforce-planning-firm",
    categorySlug: "strategic-hr-and-workforce-advisory-firm",
    metaDescription: "Apex HR is a strategic workforce planning firm helping employers decide where, and in which countries, to build the workforce their plans need.",
    primaryKeyword: "strategic workforce planning",
    heroSummary: "Workforce planning for international businesses: how many people you need, with which skills, and in which countries to build them.",
    employerChallenge: "For international employers, workforce planning is also a location decision. Skills availability, labour costs, work-permit rules and workforce nationalisation requirements in markets such as Saudi Arabia and the UAE all shape where roles can realistically be filled.",
    furtherReading: "For a worked approach, see our UK guide to [building a workforce plan](https://www.apexhrllc.co.uk/how-to-build-a-workforce-plan-in-the-uk/).",
    businessOutcomes: [
      "A clearer view of future workforce needs by country",
      "Better-informed decisions on where to locate roles and teams",
      "Fewer capability gaps during expansion"
    ],
    whatItIncludes: [
      "Review of business plans and the current workforce in each country",
      "Modelling of future headcount and skills by location",
      "Location factors such as talent supply, cost and local hiring requirements",
      "A workforce plan to guide hiring and development"
    ],
    whenNeeded: [
      "Planning expansion into new countries",
      "Deciding where to place a new team or hub",
      "Preparing workforce plans for investors or the board"
    ],
    whoWeSupport: "Employers planning their future workforce across countries rather than reacting to vacancies.",
    deliveryApproach: [
      "Understand business plans and growth drivers",
      "Review the workforce and capability in each location",
      "Model future needs and location options",
      "Produce a practical workforce plan"
    ],
    engagementOptions: ["Workforce planning exercise", "Ongoing workforce planning support"],
    whyApex: "Planning draws on your business plans and Apex HR's recruitment experience in different markets, not on generic workforce modelling.",
    relatedServiceSlugs: ["people-strategy-firm", "permanent-recruitment-firm", "recruitment-process-outsourcing-rpo-firm"],
    relatedSectorSlugs: ["hr-company-for-it", "hr-company-for-manufacturers", "hr-company-for-financial-services"],
    faqs: [
      {
        "id": "accuracy",
        "question": "How reliable is a multi-country workforce plan?",
        "answer": "It is a planning tool based on reasonable assumptions, reviewed as markets and plans change, not a guarantee of future headcount in any country."
      }
    ],
    outOfScope: [
      "Guaranteed headcount forecasts: scenarios and forecasts are planning tools based on reasonable assumptions, not certain predictions.",
      "Guaranteed hiring success or guaranteed cost savings.",
      "Guaranteed workforce performance.",
      "Bias-free modelling: modelling reflects the data and assumptions used, which involve judgement and should be reviewed critically, not treated as neutral by default.",
      "Automated decisions about individual employees based on workforce modelling: modelling informs organisation-level planning, not individual employment decisions.",
    ],
    differentiationNote:
      "Strategic Workforce Planning considers future workforce demand, supply, capability and skills at an organisation-wide level. It is distinct from People Strategy, which is broader HR strategic alignment; from Organisation Design, which focuses on structure rather than future headcount; from Succession Planning & Talent Mapping, which focuses on specific critical roles and internal successors; and from recruitment services, which fill identified vacancies rather than plan future workforce needs.",
    additionalFaqs: [
      {
        "id": "certainty",
        "question": "Are workforce scenarios predictions?",
        "answer": "No. Scenarios and forecasts are planning tools based on the assumptions available at the time, reviewed and adjusted as circumstances change."
      },
      {
        "id": "vs-succession",
        "question": "How does workforce planning relate to succession planning?",
        "answer": "Succession Planning & Talent Mapping focuses on critical roles and the internal people who could step into them. Strategic Workforce Planning looks more broadly at future numbers, capability and skills across the organisation."
      },
      {
        "id": "vs-people-strategy",
        "question": "Where does workforce planning sit within a people strategy?",
        "answer": "People Strategy links overall HR priorities to business goals. Strategic Workforce Planning focuses on future workforce demand, supply, capability and location."
      }
    ],
    legalReviewRequired: false,
  },
  {
    slug: "global-mobility-and-expatriate-hr-management-firm",
    categorySlug: "strategic-hr-and-workforce-advisory-firm",
    metaDescription: "Apex HR is a global mobility HR firm coordinating international assignments, relocations and expatriate HR, alongside immigration, tax and legal advisers.",
    primaryKeyword: "global mobility HR management",
    heroSummary: "HR coordination for international assignments and relocations, from assignment policy to the move home, working alongside your immigration, tax and legal advisers.",
    employerChallenge: "Moving people between countries touches immigration, tax, social security, payroll and local employment law at the same time. When nobody coordinates these workstreams, assignments start late, costs grow and the employee and their family carry the stress.",
    businessOutcomes: [
      "Better-coordinated international assignments and relocations",
      "A clear, repeatable mobility process",
      "A better experience for assignees and their families"
    ],
    whatItIncludes: [
      "Assignment and relocation planning",
      "Mobility policy design, covering allowances and support",
      "Coordination with immigration, tax, payroll and legal advisers",
      "Support for the assignee through the move and the return"
    ],
    whenNeeded: [
      "Sending an employee on an international assignment",
      "Moves are handled one by one with no policy",
      "Building a global mobility function"
    ],
    whoWeSupport: "Employers moving people between countries, from occasional relocations to a regular assignment programme.",
    deliveryApproach: [
      "Understand the move and its business purpose",
      "Plan the HR process and adviser coordination",
      "Support the assignee through the process",
      "Review and refine your mobility approach"
    ],
    engagementOptions: ["Single assignment support", "Global mobility process design"],
    whyApex: "This is HR process and coordination support. Immigration, tax and local employment law advice must come from qualified specialists in each relevant jurisdiction.",
    relatedServiceSlugs: ["skilled-worker-sponsorship-hr-support-firm", "strategic-workforce-planning-firm", "people-strategy-firm"],
    relatedSectorSlugs: ["hr-company-for-financial-services", "hr-company-for-it", "hr-company-for-life-sciences"],
    faqs: [
      {
        "id": "tax-legal",
        "question": "Who handles tax and immigration for an assignment?",
        "answer": "Qualified specialists in the relevant countries. Apex HR coordinates the HR process around their advice, not tax, immigration or local legal work itself."
      }
    ],
    outOfScope: [
      "Visa or sponsorship eligibility decisions: these are made by the relevant immigration authority, not Apex HR.",
      "Guaranteed visas, permissions or immigration outcomes.",
      "Cross-border legal or tax compliance guaranteed by Apex HR: this requires qualified legal, tax and immigration advisers in each relevant jurisdiction.",
      "Complete knowledge of every jurisdiction's immigration, tax or employment-law requirements: specialist local advisers are required for each relevant country.",
      "Regulated immigration-adviser status or government authority: Apex HR is not a government body or a regulated immigration adviser.",
      "Fixed processing times for visas, permits or relocations.",
      "Guaranteed assignment or relocation outcomes.",
    ],
    differentiationNote:
      "Global Mobility & Expatriate HR Management coordinates the HR side of employees working across borders (assignment planning, process and employee experience), working alongside, and clearly distinct from, specialist immigration advice, legal advice, tax advice, payroll advice and relocation services, each of which must come from qualified specialists in the relevant jurisdiction.",
    additionalFaqs: [
      {
        "id": "immigration-decision",
        "question": "Can Apex HR confirm whether an assignee will get a visa?",
        "answer": "No. Visa and sponsorship decisions are made by the relevant immigration authority. Apex HR coordinates the HR side of the assignment alongside your qualified immigration adviser."
      },
      {
        "id": "jurisdictions",
        "question": "Does Apex HR advise on the rules in every destination country?",
        "answer": "No. Immigration, tax and employment law vary by country and change over time. Specialist local advisers are needed for each relevant country; Apex HR coordinates the HR process around their input."
      },
      {
        "id": "processing-times",
        "question": "How long does an international relocation take?",
        "answer": "It varies by destination, immigration authority and individual circumstances, so timelines cannot be guaranteed in advance."
      }
    ],
    legalReviewRequired: true,
  },
];
