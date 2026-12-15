// Featured work, written as short case studies: context, what was built,
// and how we knew it worked. Only résumé-confirmed facts appear here;
// anything unconfirmed is a TODO comment, never rendered.

export type CaseStudy = {
  id: string;
  org: string;
  /** File name (no extension) in public/static/logos/. */
  logo: string;
  period: string;
  title: string;
  context: string;
  built: string[];
  /** How it was measured or what changed. Omit when not yet confirmed. */
  result?: string;
  status: "current" | "shipped";
  tags: string[];
  /** Optional link to a longer write-up, demo or repo. */
  href?: string;
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "sap-ai-platform",
    org: "SAP",
    logo: "sap",
    period: "Jul 2026 – now",
    title: "Playground, a demo platform for SAP’s foundation models",
    context:
      "A foundation model is hard to judge from a description. Playground is the platform SAP uses to show what its foundation models can do.",
    // TODO(placeholder): name the parts of Playground you own (features, demos,
    // frontend or backend), who uses it, and link it via href if it is public.
    built: [
      "Development on Playground, the demo platform for SAP’s foundation models.",
      "Backend services for the Tabular Orchestrator and Tabular Context Selector.",
      "API integrations with SAP AI Core model-serving infrastructure.",
      "Reliability fixes through configuration and CI/CD changes.",
    ],
    // TODO(placeholder): add a result once you can share one publicly
    // (latency, error rate, deploy frequency, number of teams served).
    status: "current",
    tags: ["Foundation models", "Python", "AI Core", "Model serving", "CI/CD"],
  },
  {
    id: "llm-judge",
    org: "Shopee",
    logo: "shopee",
    // TODO(placeholder): replace with the exact months you worked on this.
    period: "2025 – 2026",
    title: "An LLM-as-a-Judge platform for AI skills",
    context:
      "Developers changing prompts and models for AI skills needed a repeatable way to tell whether a change made things better, and what it cost.",
    built: [
      "Designed and built an internal platform that scores AI skill outputs with an LLM judge.",
      "Side-by-side benchmarks of prompt and model iterations.",
      "Token consumption and inference cost tracked for every run.",
    ],
    // TODO(placeholder): add adoption or impact once confirmed, e.g.
    // "Used by N teams to evaluate M skills; caught X regressions before release."
    // TODO(placeholder): link a sanitised architecture diagram or write-up.
    status: "shipped",
    tags: ["LLM evaluation", "Prompt benchmarking", "Cost tracking"],
  },
  {
    id: "checkout",
    org: "Shopee",
    logo: "shopee",
    period: "Jul 2025 – Jul 2026",
    title: "Checkout on web, end to end",
    context:
      "Checkout is the last step before a purchase, across desktop and mobile web in several regions, at about 350K page views a day.",
    built: [
      "Owned technical design, implementation, release coordination and on-call for Checkout features.",
      "Client-side caching across checkout steps, removing redundant API calls and cutting page load time.",
      "Led the frontend revamp of an internal developer-operations platform.",
    ],
    result:
      "Developer satisfaction with the revamped ops platform rose from 5.8 to 8.7 (n≈300).",
    // TODO(placeholder): add the page-load improvement from caching if you can share it.
    status: "shipped",
    tags: ["React", "TypeScript", "Jotai", "Performance"],
  },

  // ---------------------------------------------------------------------
  // PLANNED CASE STUDIES — not rendered until built. Each one should follow
  // the same shape: context → what you built → how you knew it worked
  // (evals, cost, latency) → outcome, plus a 60–90s demo video.
  //
  // TODO(placeholder): "Report digest, rebuilt"
  //   Rebuild the freelance report-summary bot with an LLM pipeline:
  //   structured extraction, a labelled eval set, before/after quality,
  //   cost per report and latency against the original BART version.
  //
  // TODO(placeholder): "An open eval harness"
  //   A public repo plus a write-up comparing approaches on one real task,
  //   building on what you learned from the LLM-as-a-Judge platform.
  //
  // TODO(placeholder): "AI inside someone else's system"
  //   An FDE-shaped project: an AI feature wired into an existing tool
  //   with real data, auth and users (e.g. document extraction into a
  //   database, or an MCP server giving an agent safe access to an app).
  //   Shipped to real users if possible.
  // ---------------------------------------------------------------------
];
