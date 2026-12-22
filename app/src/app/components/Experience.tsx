import { LuFileText, LuLinkedin } from "react-icons/lu";
import { EARLIER_BEFORE_YEAR, ROLES, type Role } from "@/content/experience";
import OrgLogo from "./OrgLogo";
import { Section } from "./ui";

/** Pill link to a written reference: a PDF on this site, or LinkedIn. */
function ReferenceLink({ role, className = "" }: { role: Role; className?: string }) {
  if (!role.reference) return null;
  const { label, href } = role.reference;
  const Icon = href.endsWith(".pdf") ? LuFileText : LuLinkedin;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} from ${role.org}`}
      className={`group/ref inline-flex h-7 w-fit items-center gap-1.5 whitespace-nowrap rounded-full border border-border bg-inset px-2.5 text-xs font-medium text-fg-muted transition-colors duration-150 hover:border-border-strong hover:text-fg ${className}`}
    >
      <Icon
        aria-hidden="true"
        className="h-3.5 w-3.5 text-fg-subtle transition-colors duration-150 group-hover/ref:text-signal-ink"
      />
      {label}
    </a>
  );
}

export default function Experience() {
  const recentRoles = ROLES.filter((role) => role.year >= EARLIER_BEFORE_YEAR);
  const earlierRoles = ROLES.filter((role) => role.year < EARLIER_BEFORE_YEAR);

  return (
    <Section
      id="experience"
      title="Experience"
      description="I started in design, user research and project management before engineering, so I still begin with the people who'll use the thing."
    >
      <ol className="divide-y divide-border border-y border-border">
        {recentRoles.map((role) => (
          <li
            key={role.org}
            className="grid gap-1 py-5 md:grid-cols-[11rem_18rem_1fr] md:gap-8"
          >
            <p className="font-mono text-xs leading-6 text-fg-subtle">
              {role.period}
            </p>
            <div className="flex items-start gap-3">
              <OrgLogo org={role.org} slug={role.logo} />
              <div>
                <a
                  href={role.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base font-medium text-fg hover:underline"
                >
                  {role.org}
                </a>
                <p className="text-sm text-fg-subtle">{role.role}</p>
              </div>
            </div>
            <div className="mt-1 md:mt-0">
              <p className="text-base leading-relaxed text-fg-muted">{role.line}</p>
              <ReferenceLink role={role} className="mt-3" />
            </div>
          </li>
        ))}
      </ol>

      <h3 className="mt-12 text-sm font-medium text-fg">Earlier</h3>
      <ul className="mt-3 divide-y divide-border border-y border-border text-sm">
        {earlierRoles.map((role) => (
          <li
            key={role.org}
            className="grid gap-1 py-3 md:grid-cols-[11rem_1fr_8.5rem] md:gap-8"
          >
            <p className="font-mono text-xs leading-6 text-fg-subtle">
              {role.period}
            </p>
            <p className="leading-6 text-fg-muted">
              <span className="mr-2 inline-flex translate-y-[3px]">
                <OrgLogo org={role.org} slug={role.logo} size="sm" />
              </span>
              <span className="font-medium text-fg">{role.org}</span>,{" "}
              {role.role}. {role.line}
            </p>
            <ReferenceLink role={role} className="mt-2 md:-my-0.5 md:justify-self-end" />
          </li>
        ))}
      </ul>
    </Section>
  );
}
