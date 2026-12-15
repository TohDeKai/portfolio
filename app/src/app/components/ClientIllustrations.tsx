// Code-drawn illustrations for the client work cards, in the same style as
// WorkIllustrations: schematic, made-up data, and one staggered "run" in the
// signal colour when the surrounding `group` is hovered or holds focus.

import { stagger } from "./WorkIllustrations";

const REPORT_LINES = [
  { width: "100%" },
  { width: "85%", isKeyPoint: true },
  { width: "95%" },
  { width: "70%" },
  { width: "90%", isKeyPoint: true },
  { width: "100%" },
  { width: "60%", isKeyPoint: true },
];
const SUMMARY_WIDTHS = ["100%", "80%", "60%"];
const SUMMARY_START = 4;

/** A long PDF: key lines light up, then arrive as a short chat message. */
export function DigestIllustration() {
  return (
    <div className="flex w-full max-w-[15rem] items-center gap-2 font-mono text-[11px]">
      <div className="w-[5.5rem] shrink-0 rounded-lg border border-border bg-page px-2 py-2.5">
        <p className="leading-none text-fg-subtle">report.pdf</p>
        <div className="mt-3 space-y-2">
          {REPORT_LINES.map((line, index) => (
            <span
              key={index}
              className={`block h-1 rounded-full bg-border-strong transition-colors duration-300 ${
                line.isKeyPoint ? "group-focus-within:bg-signal group-hover:bg-signal" : ""
              }`}
              style={{ width: line.width, ...stagger(index, 70) }}
            />
          ))}
        </div>
      </div>
      <span className="h-px w-2 shrink-0 bg-border-strong" />
      <div className="min-w-0 flex-1 rounded-lg rounded-bl-none border border-border bg-page px-2 py-2.5">
        <p className="leading-none text-fg-subtle">summary</p>
        <div className="mt-3 space-y-2">
          {SUMMARY_WIDTHS.map((width, index) => (
            <span
              key={width}
              className="block h-1 overflow-hidden rounded-full bg-border"
              style={{ width }}
            >
              <span
                className="block h-full origin-left scale-x-0 rounded-full bg-signal transition-transform duration-300 ease-out group-focus-within:scale-x-100 group-hover:scale-x-100"
                style={stagger(index + SUMMARY_START, 130)}
              />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

const SHEET_ROWS = [
  { asset: "asset-a", price: "101.20" },
  { asset: "asset-b", price: "48.75" },
  { asset: "asset-c", price: "7.30" },
];

/** A scheduled crawl fills the empty price column of a spreadsheet. */
export function PriceSheetIllustration() {
  return (
    <div className="flex w-full max-w-[15rem] flex-col gap-2.5 font-mono text-[11px]">
      <span className="flex items-center gap-2 self-start rounded-md border border-border bg-page px-2 py-1 leading-none text-fg-muted">
        <span className="h-1.5 w-1.5 rounded-full bg-fg-subtle transition-colors duration-200 group-focus-within:bg-signal group-hover:bg-signal" />
        scheduled crawl
      </span>
      <div className="overflow-hidden rounded-lg border border-border bg-page">
        <div className="grid grid-cols-[1.75rem_1fr_1fr] divide-x divide-border border-b border-border text-center text-fg-subtle">
          <span />
          <span className="py-1">A</span>
          <span className="py-1">B</span>
        </div>
        {SHEET_ROWS.map((row, index) => (
          <div
            key={row.asset}
            className="grid grid-cols-[1.75rem_1fr_1fr] divide-x divide-border border-b border-border text-fg-muted last:border-b-0"
          >
            <span className="py-1.5 text-center text-fg-subtle">{index + 1}</span>
            <span className="px-2 py-1.5">{row.asset}</span>
            <span
              className="px-2 py-1.5 text-right transition-colors duration-300 group-focus-within:bg-[var(--color-signal-wash)] group-hover:bg-[var(--color-signal-wash)]"
              style={stagger(index + 1, 180)}
            >
              <span
                className="text-signal-ink opacity-0 transition-opacity duration-300 group-focus-within:opacity-100 group-hover:opacity-100"
                style={stagger(index + 1, 180)}
              >
                {row.price}
              </span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

const FILTERS = ["town", "flat type", "date"];
// Bar heights are illustrative proportions, not resale prices.
const BARS = [
  { height: 0.45 },
  { height: 0.6, isMatch: true },
  { height: 0.5 },
  { height: 0.8 },
  { height: 0.7, isMatch: true },
  { height: 0.55 },
  { height: 0.95, isMatch: true },
  { height: 0.65 },
];

/** Filters switch on, and the matching bars stand out from the rest. */
export function ResaleChartIllustration() {
  return (
    <div className="flex w-full max-w-[15rem] flex-col gap-2.5 font-mono text-[11px]">
      <div className="flex gap-1.5">
        {FILTERS.map((filter, index) => (
          <span
            key={filter}
            className="whitespace-nowrap rounded-md border border-border bg-page px-1.5 py-1 leading-none text-fg-muted transition-colors duration-300 group-focus-within:border-signal group-focus-within:text-signal-ink group-hover:border-signal group-hover:text-signal-ink"
            style={stagger(index, 120)}
          >
            {filter}
          </span>
        ))}
      </div>
      <div className="flex h-24 items-end gap-2 rounded-lg border border-border bg-page px-3 pt-3">
        {BARS.map((bar, index) => (
          <span
            key={index}
            className={`h-full flex-1 origin-bottom rounded-t-sm transition duration-500 ease-out [transform:scaleY(var(--h))] ${
              bar.isMatch
                ? "bg-fg-subtle group-focus-within:bg-signal group-hover:bg-signal"
                : "bg-border-strong group-focus-within:opacity-40 group-hover:opacity-40"
            }`}
            style={{ ["--h" as string]: bar.height, ...stagger(index + 3, 60) }}
          />
        ))}
      </div>
    </div>
  );
}

export const CLIENT_ILLUSTRATIONS: Record<string, () => JSX.Element> = {
  "report-digest": DigestIllustration,
  "price-tracker": PriceSheetIllustration,
  "hdb-resale": ResaleChartIllustration,
};
