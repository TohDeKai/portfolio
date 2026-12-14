import Image from "next/image";
import { LuArrowRight, LuArrowUpRight } from "react-icons/lu";
import { LINKS, PROFILE } from "@/content/profile";
import { CASE_STUDIES } from "@/content/work";
import { PORTRAIT_SRC } from "@/lib/assets";
import OrgLogo from "./OrgLogo";
import { BUTTON_PRIMARY, BUTTON_SECONDARY, Frame } from "./ui";
import { ILLUSTRATIONS } from "./WorkIllustrations";

// Faint engineering grid behind the intro, fading out towards the edges.
const GRID_BACKGROUND =
  "bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_70%_80%_at_30%_40%,black,transparent)]";

function Portrait({ src }: { src: string }) {
  return (
    <div className="relative hidden aspect-square w-64 shrink-0 overflow-hidden rounded-2xl border border-border bg-inset md:block lg:w-72">
      <Image src={src} alt={`Portrait of ${PROFILE.name}`} fill priority sizes="288px" className="object-cover" />
    </div>
  );
}

export default function Hero() {
  return (
    <section id="intro" aria-label="Introduction">
      <Frame hasCrosshairs={false}>
        <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${GRID_BACKGROUND}`} />
        <div className="relative flex items-end justify-between gap-12 px-6 pb-14 pt-16 sm:px-10 sm:pt-24">
          <div>
            <h1 className="text-5xl font-semibold tracking-[-0.04em] text-fg sm:text-7xl">
              {PROFILE.name}
            </h1>
            <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-fg-muted sm:text-xl">
              <span className="font-medium text-fg">Machine learning engineer at {PROFILE.employer}.</span>{" "}
              {PROFILE.pitch}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                id="primary-cta"
                href={LINKS.resume}
                target="_blank"
                rel="noopener noreferrer"
                className={BUTTON_PRIMARY}
              >
                View résumé
                <LuArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
              <a href={LINKS.email} className={BUTTON_SECONDARY}>
                Get in touch
              </a>
            </div>
          </div>
          {PORTRAIT_SRC && <Portrait src={PORTRAIT_SRC} />}
        </div>
      </Frame>

      <div className="border-t border-border">
        <Frame>
          <ul className="grid md:grid-cols-3 md:divide-x md:divide-border">
            {CASE_STUDIES.map((study) => {
              const Illustration = ILLUSTRATIONS[study.id];
              return (
                <li key={study.id} className="border-b border-border last:border-b-0 md:border-b-0">
                  <a
                    href={`#${study.id}`}
                    className="group flex h-full flex-col bg-page transition-colors duration-150 hover:bg-inset focus-visible:bg-inset"
                  >
                    <div aria-hidden="true" className="flex h-48 items-center justify-center px-6">
                      {Illustration && <Illustration />}
                    </div>
                    <div className="flex flex-1 flex-col border-t border-dashed border-border p-6">
                      <p className="flex items-center justify-between text-sm text-fg-subtle">
                        <span className="flex items-center gap-2">
                          <OrgLogo org={study.org} slug={study.logo} size="sm" />
                          {study.org}
                        </span>
                        <span className="font-mono text-xs">{study.period}</span>
                      </p>
                      <h3 className="mt-2 text-base font-semibold leading-snug tracking-[-0.01em] text-fg">
                        {study.title}
                      </h3>
                      <span className="mt-auto flex items-center gap-1 pt-4 text-sm text-fg-muted transition-colors duration-150 group-hover:text-signal-ink">
                        Read more
                        <LuArrowRight
                          aria-hidden="true"
                          className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                        />
                      </span>
                    </div>
                  </a>
                </li>
              );
            })}
          </ul>
        </Frame>
      </div>
    </section>
  );
}
