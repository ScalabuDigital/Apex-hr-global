import { locationPath, locations } from "@/config/locations";
import { routes } from "@/config/routes";
import type { FaqItem } from "@/content/home";

/**
 * Find Talent page copy. First draft under CLAUDE.md section 31: no
 * response-time promises, fees, placement figures or client claims.
 */
export interface FindTalentFormCopy {
  locationLabel: string;
  locationPlaceholder: string;
  salaryPlaceholder: string;
  contextPlaceholder: string;
}

export interface FindTalentContent {
  heading: string;
  headingAccent: string;
  lead: string;
  points: string[];
  form: FindTalentFormCopy;
  services: { heading: string; items: { title: string; detail: string; href: string }[] };
  steps: { heading: string; items: { title: string; detail: string }[] };
  places?: { heading: string; body: string; links: { label: string; href: string }[] };
  faqs: FaqItem[];
}

export const findTalentCandidateLink = { label: "See open roles on the Job Board", href: routes.jobs.path };

export const findTalentPageContent: FindTalentContent = {
  heading: "Tell us who you need to hire.",
  headingAccent: "We'll help you find them.",
  lead: "Share the role in four short steps. An Apex HR adviser will read your brief and reply to talk through the best way to fill it.",
  points: [
    "One vacancy, or a team across several countries",
    "Permanent, contract and executive roles",
    "Sending a brief doesn't commit you to anything",
  ],
  form: {
    locationLabel: "Which country and city is the role based in?",
    locationPlaceholder: "e.g. Lagos, Nigeria",
    salaryPlaceholder: "Include the currency, e.g. USD 60,000–75,000",
    contextPlaceholder: "e.g. whether you can offer relocation or visa sponsorship",
  },
  services: {
    heading: "The right way to hire depends on the role",
    items: [
      {
        title: "Permanent recruitment",
        detail: "For a lasting hire, from a single role to several across your business.",
        href: "/services/permanent-recruitment-firm/",
      },
      {
        title: "Executive search",
        detail: "For senior or confidential appointments where the best people may not be applying.",
        href: "/services/executive-search-firm/",
      },
      {
        title: "Contract staffing",
        detail: "For projects, cover and short-term gaps that can't wait for a permanent hire.",
        href: "/services/contract-staffing-firm/",
      },
      {
        title: "Recruitment process outsourcing",
        detail: "For ongoing hiring, when you want a partner to run some or all of the process.",
        href: "/services/recruitment-process-outsourcing-rpo-firm/",
      },
      {
        title: "Graduate and early careers",
        detail: "For building a structured route into your business for new talent.",
        href: "/services/graduate-schemes-and-early-careers-design-firm/",
      },
    ],
  },
  steps: {
    heading: "What happens after you send your brief",
    items: [
      { title: "We read your brief", detail: "An adviser looks at the role, the country it's in and your timeline." },
      {
        title: "We talk it through",
        detail: "We reply by email to arrange a call that suits your time zone, and fill in anything that's missing.",
      },
      { title: "We agree the approach", detail: "You see the recommended route and scope before any search begins." },
    ],
  },
  places: {
    heading: "Hiring in the countries we support",
    body: "Pay levels, notice periods, right-to-work checks and candidate expectations differ in each market, so we shape the search, assessment and offer around the country the role is based in.",
    links: locations.map((location) => ({ label: location.title, href: locationPath(location.slug) })),
  },
  faqs: [
    {
      id: "several-countries",
      question: "Can one brief cover several countries?",
      answer: "Yes. List every country in the first step. We will bring together the right advisers and give you one point of contact.",
    },
    {
      id: "single-hire",
      question: "Can you help if we only have one vacancy?",
      answer: "Yes. Apex HR supports single hires as well as ongoing recruitment programmes.",
    },
    {
      id: "not-finalised",
      question: "What if the job description isn't ready?",
      answer: "Send what you know. A job title and a country are enough to start, and we can help you shape the rest of the brief.",
    },
    {
      id: "salary",
      question: "Do I have to give a salary range?",
      answer: "No, it's optional. If you do have a range, it helps us tell you early on whether it suits the role.",
    },
    {
      id: "confidential",
      question: "Can we hire confidentially?",
      answer: "Yes. Tell us in the last step that the search is confidential and keep the details brief. We can discuss the rest privately.",
    },
    {
      id: "timeline",
      question: "How quickly will someone respond?",
      answer: "An adviser follows up as soon as practical after reading your brief. If it's urgent, message us on WhatsApp as well.",
    },
  ],
};
