// Single source for identity, contact links and site-wide copy.

export const PROFILE = {
  name: "Toh De Kai",
  role: "Machine Learning Engineer",
  employer: "SAP",
  location: "Singapore",
  pitch:
    "I build AI systems and the product around them, then get them in front of the people who use them.",
  summary:
    "Machine learning engineer on SAP’s AI platform. Before that: Shopee Checkout, GovTech, and a few years in design and user research.",
} as const;

export const LINKS = {
  resume: "/docs/Toh De Kai - Resume.pdf",
  // Swap for a dedicated contact address if you'd rather not publish this one.
  email: "mailto:tohdekai2000@gmail.com",
  linkedin: "https://www.linkedin.com/in/tohdekai/",
  github: "https://github.com/TohDeKai",
  blog: "https://substack.com/@dekaitoh",
  // TODO(placeholder): add a booking link (Cal.com / Calendly) for freelance intro calls.
  booking: null as string | null,
} as const;

export const SITE = {
  title: "Toh De Kai · Machine Learning Engineer",
  description:
    "Machine learning engineer at SAP building AI platform services. Previously Shopee Checkout and an LLM-as-a-Judge evaluation platform. Based in Singapore.",
} as const;
