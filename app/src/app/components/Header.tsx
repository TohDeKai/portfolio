import Image from "next/image";
import { LINKS } from "@/content/profile";
import { LOGO_SRC } from "@/lib/assets";

const NAV = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Client work", href: "#clients" },
  { label: "About", href: "#about" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-[var(--color-page-glass)] backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-page items-center justify-between px-6 sm:px-10 md:border-x md:border-border">
        <a href="#top" className="flex items-center gap-2.5 text-sm font-semibold tracking-[-0.01em] text-fg">
          {LOGO_SRC && <Image src={LOGO_SRC} alt="" width={24} height={24} className="h-6 w-6" />}
          Toh De Kai
        </a>
        <nav aria-label="Sections" className="flex items-center gap-6 text-sm">
          <ul className="hidden items-center gap-6 md:flex">
            {NAV.map(({ label, href }) => (
              <li key={href}>
                <a href={href} className="text-fg-subtle transition-colors duration-150 hover:text-fg">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={LINKS.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="text-fg-subtle transition-colors duration-150 hover:text-fg"
          >
            Résumé
          </a>
        </nav>
      </div>
      <nav aria-label="Sections (mobile)" className="border-t border-border md:hidden">
        <ul className="mx-auto flex max-w-page gap-5 overflow-x-auto px-6 py-2.5 text-sm">
          {NAV.map(({ label, href }) => (
            <li key={href} className="shrink-0">
              <a href={href} className="text-fg-subtle transition-colors duration-150 hover:text-fg">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
