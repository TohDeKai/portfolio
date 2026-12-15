import { LuArrowUpRight } from "react-icons/lu";
import { CLIENT_PROJECTS } from "@/content/clientWork";
import { LINKS } from "@/content/profile";
import { CLIENT_ILLUSTRATIONS } from "./ClientIllustrations";
import { Section, TEXT_LINK } from "./ui";

export default function ClientWork() {
  return (
    <Section
      id="clients"
      title="Client work"
      description={
        <>
          On the side I automate workflows that eat people’s time: reports nobody has time to read,
          numbers copied by hand, inboxes that need triage. I scope it with you, build a working
          version, and hand it over with documentation.{" "}
          <a href={LINKS.email} className={TEXT_LINK}>
            Tell me about yours.
          </a>
        </>
      }
    >
      <ul className="grid gap-4 md:grid-cols-3">
        {CLIENT_PROJECTS.map((project) => {
          const Illustration = CLIENT_ILLUSTRATIONS[project.id];
          return (
            <li
              key={project.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-border"
            >
              {Illustration && (
                <div
                  aria-hidden="true"
                  className="flex h-48 items-center justify-center border-b border-dashed border-border px-4"
                >
                  <Illustration />
                </div>
              )}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-base font-semibold tracking-[-0.01em] text-fg">
                    {project.href ? (
                      <a
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:underline"
                      >
                        {project.title}
                        <LuArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      project.title
                    )}
                  </h3>
                  <span className="rounded-full bg-inset px-2 py-0.5 text-xs font-medium text-fg-subtle">
                    {project.kind}
                  </span>
                </div>

                <p
                  aria-label={`Flow: ${project.pipeline.join(", then ")}`}
                  className="mt-4 rounded-lg border border-border bg-inset px-3 py-2 font-mono text-[11px] text-fg-muted"
                >
                  {project.pipeline.join("  →  ")}
                </p>

                <dl className="mt-4 space-y-3 text-sm leading-relaxed">
                  <div>
                    <dt className="font-medium text-fg">Problem</dt>
                    <dd className="text-fg-muted">{project.problem}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-fg">What I built</dt>
                    <dd className="text-fg-muted">{project.solution}</dd>
                  </div>
                </dl>
                <p className="mt-auto pt-4 text-xs text-fg-subtle">{project.stack.join(" · ")}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
