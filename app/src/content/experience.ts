// Every role, newest first, one outcome line each.
// Roles before EARLIER_BEFORE_YEAR are shown compressed under "Earlier".

export const EARLIER_BEFORE_YEAR = 2024;

export type Role = {
  org: string;
  /** File name (no extension) in public/static/logos/. */
  logo: string;
  role: string;
  period: string;
  year: number;
  line: string;
  href: string;
  reference?: { label: string; href: string };
  current?: boolean;
};

const LINKEDIN_RECS =
  "https://www.linkedin.com/in/tohdekai/details/recommendations/";

export const ROLES: Role[] = [
  {
    org: "SAP",
    logo: "sap",
    role: "Associate Machine Learning Engineer",
    period: "Jul 2026 – now",
    year: 2026,
    line: "Developer on Playground, the demo platform for SAP’s foundation models, plus backend services and model-serving integrations.",
    href: "https://www.sap.com",
    current: true,
  },
  {
    org: "Shopee",
    logo: "shopee",
    role: "Software Engineer",
    period: "Jul 2025 – Jul 2026",
    year: 2025,
    line: "Checkout on web (~350K daily page views), an LLM-as-a-Judge eval platform, and a dev-ops tool revamp (satisfaction 5.8 → 8.7).",
    href: "https://shopee.sg",
  },
  {
    org: "Kovalee",
    logo: "kovalee",
    role: "Software Engineer Intern",
    period: "Feb – Jul 2024",
    year: 2024,
    line: "Built a partner dashboard on Snowflake data and moved APIs from a monolith to microservices.",
    href: "https://www.kovalee.app",
  },
  {
    org: "NUS Institute of Data Science",
    logo: "nus",
    role: "Frontend Developer",
    period: "Jun 2023 – Jan 2024",
    year: 2023,
    line: "Built responsive pages, fixed what was broken, and got the team onto Git and Trello.",
    href: "https://ids.nus.edu.sg",
    reference: { label: "Recommendation", href: LINKEDIN_RECS },
  },
  {
    org: "GovTech",
    logo: "govtech",
    role: "Software Engineer Intern",
    period: "May 2022 – Jan 2023",
    year: 2022,
    line: "A personalised newsletter system used by several agencies, fed by daily crawls and NLP cleaning across 20+ news sites.",
    href: "https://www.tech.gov.sg",
    reference: { label: "Testimonial", href: "/docs/GovTech-Testimonial.pdf" },
  },
  {
    org: "ZALORA",
    logo: "zalora",
    role: "Project Management Intern",
    period: "Sep – Dec 2021",
    year: 2021,
    line: "Ran user interviews to fix onboarding and moved team tracking from spreadsheets to Jira.",
    href: "https://corporate.zalora.com",
    reference: { label: "Recommendation", href: LINKEDIN_RECS },
  },
  {
    org: "Skilio",
    logo: "skilio",
    role: "Product Development Intern",
    period: "Apr – Jul 2021",
    year: 2021,
    line: "Redesigned the web app, built the landing page, and ran the usability tests behind both.",
    href: "https://skilio.co",
    reference: { label: "Testimonial", href: "/docs/Skilio-Testimonial.pdf" },
  },
  {
    org: "Lexly (formerly Calibrate)",
    logo: "lexly",
    role: "UX/UI Design Intern",
    period: "Aug 2020 – Feb 2021",
    year: 2020,
    line: "Prototyped the mobile app in Figma and hand-coded a landing page. That page is why I switched to Computing.",
    href: "https://lexlyhealth.webflow.io",
    reference: { label: "Testimonial", href: "/docs/Calibrate-Testimonial.pdf" },
  },
];

