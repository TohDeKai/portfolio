// Small code-drawn illustrations for the work cards. Schematic only: they
// show the shape of each system and carry no figures or claims.
// Each one sits inside a `group` and comes alive on hover or keyboard focus:
// the system "runs" once, staggered, in the signal colour.

export function stagger(index: number, stepMs = 90): React.CSSProperties {
  return { transitionDelay: `${index * stepMs}ms` };
}

const TASKS = ["predict", "forecast", "decision"];

// Made-up rows: known answers give context, "?" cells get filled in.
const TABLE_ROWS = [
  { customer: "C-01", spend: "320", churn: "no", isKnown: true },
  { customer: "C-02", spend: "45", churn: "yes" },
  { customer: "C-03", spend: "210", churn: "no" },
];

export function TabularIllustration() {
  return (
    <div className="flex w-full max-w-[15rem] flex-col gap-2.5 font-mono text-[11px]">
      <div className="flex gap-1.5">
        {TASKS.map((task, index) => (
          <span
            key={task}
            className={`rounded-md border px-2 py-1 leading-none transition-colors duration-300 ${
              index === 0
                ? "border-fg bg-fg text-page group-hover:border-signal group-hover:bg-signal group-focus-visible:border-signal group-focus-visible:bg-signal"
                : "border-border bg-page text-fg-muted"
            }`}
          >
            {task}
          </span>
        ))}
      </div>
      <div className="overflow-hidden rounded-lg border border-border bg-page">
        <div className="grid grid-cols-3 border-b border-border px-3 py-1.5 text-fg-subtle">
          <span>customer</span>
          <span>spend</span>
          <span>churn</span>
        </div>
        {TABLE_ROWS.map((row, index) => (
          <div
            key={row.customer}
            className="grid grid-cols-3 border-b border-border px-3 py-1.5 text-fg-muted last:border-b-0"
          >
            <span>{row.customer}</span>
            <span>{row.spend}</span>
            {row.isKnown ? (
              <span>{row.churn}</span>
            ) : (
              <span className="relative">
                <span
                  className="text-fg-subtle transition-opacity duration-300 group-hover:opacity-0 group-focus-visible:opacity-0"
                  style={stagger(index, 180)}
                >
                  [PREDICT]
                </span>
                <span
                  className="absolute left-0 top-0 text-signal-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                  style={stagger(index, 180)}
                >
                  {row.churn}
                </span>
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// Bar widths are illustrative proportions, not results.
const JUDGE_ROWS = [
  { name: "prompt-a", score: 0.55, cost: 0.6 },
  { name: "prompt-b", score: 0.9, cost: 0.45, isBest: true },
  { name: "model-b", score: 0.75, cost: 1 },
];

export function JudgeIllustration() {
  return (
    <div className="w-full max-w-[15rem] overflow-hidden rounded-lg border border-border bg-page font-mono text-[11px]">
      <div className="grid grid-cols-[1fr_4.5rem_3rem] border-b border-border px-3 py-1.5 text-fg-subtle">
        <span>variant</span>
        <span>judge</span>
        <span>cost</span>
      </div>
      {JUDGE_ROWS.map((row, index) => (
        <div
          key={row.name}
          className={`grid grid-cols-[1fr_4.5rem_3rem] items-center border-b border-border px-3 py-2 transition-colors duration-300 last:border-b-0 ${
            row.isBest
              ? "group-hover:bg-[var(--color-signal-wash)] group-focus-visible:bg-[var(--color-signal-wash)]"
              : ""
          }`}
          style={stagger(index + 3, 120)}
        >
          <span
            className={`text-fg-muted transition-colors duration-300 ${
              row.isBest
                ? "group-hover:text-signal-ink group-focus-visible:text-signal-ink"
                : ""
            }`}
            style={stagger(index + 3, 120)}
          >
            {row.name}
          </span>
          <span className="h-1.5 w-16 overflow-hidden rounded-full bg-inset">
            <span
              className={`block h-full origin-left rounded-full transition-transform duration-500 ease-out [transform:scaleX(calc(var(--s)*0.35))] group-hover:[transform:scaleX(var(--s))] group-focus-visible:[transform:scaleX(var(--s))] ${
                row.isBest
                  ? "bg-fg group-hover:bg-signal group-focus-visible:bg-signal"
                  : "bg-fg"
              }`}
              style={{ ["--s" as string]: row.score, ...stagger(index, 120) }}
            />
          </span>
          <span className="h-1.5 w-9 overflow-hidden rounded-full bg-inset">
            <span
              className="block h-full origin-left rounded-full bg-border-strong"
              style={{ transform: `scaleX(${row.cost})` }}
            />
          </span>
        </div>
      ))}
    </div>
  );
}

const CHECKOUT_STEPS = ["cart", "address", "payment", "review"];

export function CheckoutIllustration() {
  return (
    <div className="flex w-full max-w-[16rem] flex-col gap-3">
      <ol className="flex items-center justify-between">
        {CHECKOUT_STEPS.map((step, index) => (
          <li key={step} className="flex flex-1 items-center last:flex-none">
            <span
              className={`h-2.5 w-2.5 rounded-full border transition-colors duration-200 ${
                index === 0
                  ? "border-fg bg-fg group-hover:border-signal group-hover:bg-signal group-focus-visible:border-signal group-focus-visible:bg-signal"
                  : "border-fg-subtle bg-page group-hover:border-signal group-hover:bg-signal group-focus-visible:border-signal group-focus-visible:bg-signal"
              }`}
              style={stagger(index * 2, 110)}
            />
            {index < CHECKOUT_STEPS.length - 1 && (
              <span className="relative h-px flex-1 bg-border-strong">
                <span
                  className="absolute inset-0 origin-left scale-x-0 bg-signal transition-transform duration-200 group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  style={stagger(index * 2 + 1, 110)}
                />
              </span>
            )}
          </li>
        ))}
      </ol>
      <div className="flex justify-between font-mono text-[11px] text-fg-subtle">
        {CHECKOUT_STEPS.map((step) => (
          <span key={step}>{step}</span>
        ))}
      </div>
      <div className="mt-1 flex items-center gap-2 self-start rounded-md border border-border bg-page px-2.5 py-1 font-mono text-[11px] text-fg-muted">
        <span className="h-1.5 w-1.5 rounded-full bg-fg-subtle transition-colors duration-200 group-hover:bg-signal group-focus-visible:bg-signal" />
        cached across steps
      </div>
    </div>
  );
}

export const ILLUSTRATIONS: Record<string, () => JSX.Element> = {
  "sap-playground": TabularIllustration,
  "llm-judge": JudgeIllustration,
  checkout: CheckoutIllustration,
};
