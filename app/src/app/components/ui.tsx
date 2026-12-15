import type { ReactNode } from "react";

// Shared primitives: buttons, section frame, text link.

const BUTTON_BASE =
  "inline-flex h-10 items-center gap-2 rounded-lg px-4 text-sm font-medium transition-colors duration-150";

export const BUTTON_PRIMARY = `${BUTTON_BASE} bg-fg text-page hover:bg-[var(--color-primary-hover)]`;
export const BUTTON_SECONDARY = `${BUTTON_BASE} border border-border bg-page text-fg hover:border-border-strong hover:bg-inset`;

export const TEXT_LINK =
  "font-medium text-fg underline decoration-border-strong underline-offset-4 transition-colors duration-150 hover:decoration-fg";

type SectionProps = {
  id: string;
  title: string;
  description?: ReactNode;
  children: ReactNode;
};

/** Plus mark where a section rule meets the column rails (desktop only). */
function Crosshair({ side }: { side: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      width="13"
      height="13"
      viewBox="0 0 13 13"
      className={`absolute -top-[7px] hidden text-fg-subtle md:block ${
        side === "left" ? "-left-[7px]" : "-right-[7px]"
      }`}
    >
      <path d="M6.5 0v13M0 6.5h13" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

/** The page column: hairline rails on both sides, crosshairs at the top corners. */
type FrameProps = { children: ReactNode; className?: string; hasCrosshairs?: boolean };

export function Frame({ children, className = "", hasCrosshairs = true }: FrameProps) {
  return (
    <div className={`relative mx-auto max-w-page md:border-x md:border-border ${className}`}>
      {hasCrosshairs && <Crosshair side="left" />}
      {hasCrosshairs && <Crosshair side="right" />}
      {children}
    </div>
  );
}

export function Section({ id, title, description, children }: SectionProps) {
  return (
    <section aria-labelledby={id} className="border-t border-border">
      <Frame className="px-6 py-20 sm:px-10 sm:py-24">
        <div className="mb-10 max-w-prose">
          <h2 id={id} className="text-2xl font-semibold tracking-[-0.03em] text-fg sm:text-3xl">
            {title}
          </h2>
          {description && (
            <p className="mt-3 text-base leading-relaxed text-fg-muted">{description}</p>
          )}
        </div>
        {children}
      </Frame>
    </section>
  );
}
