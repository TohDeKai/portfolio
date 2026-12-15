import { LINKS } from "@/content/profile";
import { Section, TEXT_LINK } from "./ui";

const RECOGNITION = [
  {
    year: "2024",
    title: "NUS Venture Initiation Program",
    note: "Awarded SGD 10K",
  },
  { year: "2023", title: "JP Morgan Code for Good", note: "Top 4 finalist" },
  { year: "2022", title: "NCS Thinkathon", note: "Offered an internship" },
];

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="grid gap-12 md:grid-cols-[1fr_18rem] md:gap-16">
        <div className="max-w-prose space-y-4 text-base leading-relaxed text-fg-muted">
          <p>
            In 2020 a UX internship had me hand-code a landing page, and I liked
            it enough to switch to a Computing degree. Product, project
            management and design internships came before engineering, and
            they’re why I’m comfortable in a room with customers.
          </p>
          <p>
            Outside work I run. The goal is a sub-
            <s className="text-fg-subtle">5-hour marathon</s> 1:45 half marathon
            in <s className="text-fg-subtle">2025</s>{" "}
            <s className="text-fg-subtle">2026</s> 2027. I also do Hyrox, which
            is running with extra suffering in between.
          </p>
          <p>
            I write about what I’m learning at{" "}
            <a
              href={LINKS.blog}
              target="_blank"
              rel="noopener noreferrer"
              className={TEXT_LINK}
            >
              The Growing Engineer
            </a>
            .
            {/* TODO(placeholder): link 2–3 specific posts here, ideally applied-AI
                field notes ("what broke when I deployed X", eval write-ups). */}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-medium text-fg">Recognition</h3>
          <ul className="mt-3 divide-y divide-border border-y border-border">
            {RECOGNITION.map(({ year, title, note }) => (
              <li key={title} className="flex gap-4 py-3">
                <span className="font-mono text-xs leading-6 text-fg-subtle">
                  {year}
                </span>
                <span className="text-sm">
                  <span className="block font-medium text-fg">{title}</span>
                  <span className="text-fg-subtle">{note}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
