import Image from "next/image";
import { findLogo } from "@/lib/assets";

type Props = {
  org: string;
  slug: string;
  size?: "sm" | "md";
};

const BOX = {
  sm: { className: "h-5 w-5 rounded text-[10px]", px: 20 },
  md: { className: "h-9 w-9 rounded-lg text-sm", px: 36 },
};

/**
 * A company mark in a hairline tile. Uses /public/static/logos/<slug>.(svg|png|webp)
 * when the file exists; otherwise shows the org's initial so the layout never shifts.
 */
export default function OrgLogo({ org, slug, size = "md" }: Props) {
  const src = findLogo(slug);
  const box = BOX[size];

  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden border border-border bg-page font-semibold text-fg-muted ${box.className}`}
    >
      {src ? (
        <Image src={src} alt="" width={box.px} height={box.px} className="h-full w-full object-contain p-[15%]" />
      ) : (
        org.charAt(0).toUpperCase()
      )}
    </span>
  );
}
