import { LuArrowUpRight, LuGithub, LuLinkedin } from "react-icons/lu";
import { LINKS } from "@/content/profile";
import { BUTTON_PRIMARY, BUTTON_SECONDARY, Frame } from "./ui";

export default function Contact() {
  return (
    <footer className="border-t border-border">
      <Frame className="px-6 py-20 sm:px-10 sm:py-24">
        <div className="flex flex-col gap-8 rounded-xl border border-border bg-inset p-8 sm:p-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[34rem]">
            <h2 id="contact" className="text-2xl font-semibold tracking-[-0.03em] text-fg sm:text-3xl">
              Let’s talk
            </h2>
            <p className="mt-3 text-base leading-relaxed text-fg-muted">
              Building something with AI and need an engineer who’ll sit with your users? Or have a
              workflow you want automated? Email is the fastest way to reach me.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={LINKS.email} className={BUTTON_PRIMARY}>
              Email me
            </a>
            <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className={BUTTON_SECONDARY}>
              <LuLinkedin aria-hidden="true" className="h-4 w-4" />
              LinkedIn
            </a>
            <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className={BUTTON_SECONDARY}>
              <LuGithub aria-hidden="true" className="h-4 w-4" />
              GitHub
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 text-sm text-fg-subtle">
          <p>© 2026 Toh De Kai</p>
          <a
            href={LINKS.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-fg"
          >
            Résumé
            <LuArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
        </div>
      </Frame>
    </footer>
  );
}
