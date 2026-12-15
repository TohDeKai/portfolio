import { CASE_STUDIES, type CaseStudy } from "@/content/work";
import { LuArrowUpRight } from "react-icons/lu";
import OrgLogo from "./OrgLogo";
import { Section } from "./ui";
import { ILLUSTRATIONS } from "./WorkIllustrations";

function StatusBadge({ status }: { status: CaseStudy["status"] }) {
  const isCurrent = status === "current";
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-0.5 text-xs font-medium text-fg-muted">
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${isCurrent ? "bg-signal" : "bg-fg-subtle"}`}
      />
      {isCurrent ? "Current" : "Shipped"}
    </span>
  );
}

function CaseStudyEntry({ study }: { study: CaseStudy }) {
  const Illustration = ILLUSTRATIONS[study.id];
  return (
    <article
      id={study.id}
      aria-labelledby={`${study.id}-title`}
      className="group grid scroll-mt-20 gap-6 border-t border-border py-12 first:border-t-0 first:pt-0 md:grid-cols-[17rem_1fr] md:gap-12"
    >
      <div className="space-y-2">
        <p className="flex items-center gap-2.5 text-sm font-medium text-fg">
          <OrgLogo org={study.org} slug={study.logo} />
          {study.org}
        </p>
        <p className="font-mono text-xs text-fg-subtle">{study.period}</p>
        <StatusBadge status={study.status} />
        {Illustration && (
          <div
            aria-hidden="true"
            className="!mt-6 hidden h-48 items-center justify-center rounded-xl border border-border bg-inset px-4 md:flex"
          >
            <Illustration />
          </div>
        )}
      </div>

      <div className="max-w-prose">
        <h3 id={`${study.id}-title`} className="text-xl font-semibold tracking-[-0.02em] text-fg">
          {study.title}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-fg-muted">{study.context}</p>

        <h4 className="mt-6 text-sm font-medium text-fg">What I built</h4>
        <ul className="mt-2 space-y-2">
          {study.built.map((item) => (
            <li key={item} className="flex gap-3 text-base leading-relaxed text-fg-muted">
              <span aria-hidden="true" className="mt-[0.7em] h-1 w-1 shrink-0 rounded-full bg-fg-subtle" />
              {item}
            </li>
          ))}
        </ul>

        {study.result && (
          <div className="mt-6 rounded-lg border border-border bg-inset px-4 py-3">
            <p className="text-sm font-medium text-fg">Result</p>
            <p className="mt-1 text-base leading-relaxed text-fg-muted">{study.result}</p>
          </div>
        )}

        <ul className="mt-6 flex flex-wrap gap-2">
          {study.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-border px-2 py-0.5 text-xs text-fg-subtle"
            >
              {tag}
            </li>
          ))}
        </ul>

        {study.href && (
          <a
            href={study.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-fg underline decoration-border-strong underline-offset-4 transition-colors hover:text-signal-ink"
          >
            {study.linkLabel ?? "Read more"}
            <LuArrowUpRight aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}

export default function CaseStudies() {
  return (
    <Section
      id="work"
      title="Selected work"
      description="A demo platform for foundation models, evaluation tooling for LLM features, and a checkout real customers pay through."
    >
      {CASE_STUDIES.map((study) => (
        <CaseStudyEntry key={study.id} study={study} />
      ))}
    </Section>
  );
}
