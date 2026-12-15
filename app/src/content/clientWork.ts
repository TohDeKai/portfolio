// Freelance and side projects. Written problem-first for prospective clients.
// `pipeline` is the project's data flow, shown as a one-line strip.

export type ClientProject = {
  /** Key of the card illustration in ClientIllustrations.tsx. */
  id: string;
  title: string;
  kind: "Client" | "Personal";
  problem: string;
  solution: string;
  pipeline: string[];
  stack: string[];
  href?: string;
};

export const CLIENT_PROJECTS: ClientProject[] = [
  {
    id: "report-digest",
    title: "Report digest bot",
    kind: "Client",
    problem:
      "The client needed the key points of PDF reports that arrived by email, without reading each one.",
    solution:
      "Filters Gmail, pulls the PDFs, summarises each one (Sumy plus BART-Large-CNN) and posts the summary to Telegram.",
    pipeline: ["Gmail", "PDF", "Summary", "Telegram"],
    stack: ["Python", "pdfplumber", "Hugging Face", "Telegram"],
    // TODO(placeholder): link the rebuilt LLM version with evals once it exists.
  },
  {
    id: "price-tracker",
    title: "Asset price tracker",
    kind: "Client",
    problem: "The client needed asset prices collected automatically and kept in a Google Sheet.",
    solution:
      "Scrapy crawlers on AWS Lambda, scheduled by CloudWatch, write prices straight into the client’s Google Sheet.",
    pipeline: ["Schedule", "Crawl", "Clean", "Sheet"],
    stack: ["Python", "Scrapy", "AWS Lambda"],
  },
  {
    id: "hdb-resale",
    title: "HDB resale explorer",
    kind: "Personal",
    problem: "Comparing public-housing resale prices meant wading through raw transaction data.",
    solution:
      "A Streamlit app to filter, compare and chart HDB transactions by town, flat type and date.",
    pipeline: ["Open data", "Filter", "Compare", "Chart"],
    stack: ["Python", "pandas", "Streamlit"],
    href: "https://github.com/TohDeKai/hdbdataviz",
  },
];

// TODO(placeholder): once you have 2–3 client quotes, add a `testimonial`
// field per project and render it under the solution.
// TODO(placeholder): add a real screenshot or short demo video per project.
