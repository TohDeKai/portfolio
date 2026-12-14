import { EARLIER_BEFORE_YEAR, ROLES, type Role } from "@/content/experience";
import OrgLogo from "./OrgLogo";
import { Section } from "./ui";

function ReferenceLink({ role }: { role: Role }) {
  if (!role.reference) return null;
  return (
    <>
      {" "}
      <a
        href={role.reference.href}
        target="_blank"
        rel="noopener noreferrer"
        className="whitespace-nowrap text-fg underline decoration-border-strong underline-offset-4 hover:decoration-fg"
      >
        {role.reference.label}
      </a>
    </>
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
            <p className="mt-1 text-base leading-relaxed text-fg-muted md:mt-0">
              {role.line}
              <ReferenceLink role={role} />
            </p>
          </li>
        ))}
      </ol>

      <h3 className="mt-12 text-sm font-medium text-fg">Earlier</h3>
      <ul className="mt-3 divide-y divide-border border-y border-border text-sm">
        {earlierRoles.map((role) => (
          <li
            key={role.org}
            className="grid gap-1 py-3 md:grid-cols-[11rem_1fr] md:gap-8"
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
              <ReferenceLink role={role} />
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
