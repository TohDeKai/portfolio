import { PROFILE } from "@/content/profile";

// De Kai from the waist up, drawn in the same flat shapes as Dee, the site
// mascot. The hair is a shade lighter than black so it shows on the page. The eyes
// share Dee's blink (.dee-eyes in globals.css); the head tilts on hover.

export default function Portrait({ className = "" }: { className?: string }) {
  return (
    <svg
      role="img"
      aria-label={`Illustration of ${PROFILE.name}, grinning in a pale orange hoodie`}
      viewBox="36 6 248 324"
      className={`group ${className}`}
    >
      {/* Hoodie: body, sleeves and pocket, hood, neck opening, drawstrings */}
      <path className="fill-[var(--portrait-hoodie)]" d="M112 190H208A72 72 0 0 1 280 262V330H40V262A72 72 0 0 1 112 190Z" />
      <path
        className="fill-none stroke-page"
        strokeWidth="4"
        d="M84 262V330 M236 262V330 M112 330V314L130 288H190L208 314V330"
      />
      <path
        className="fill-[var(--portrait-hoodie)] stroke-page"
        strokeWidth="4"
        d="M74 192A36 36 0 0 1 110 156H210A36 36 0 0 1 246 192A86 40 0 0 1 74 192Z"
      />
      <path className="fill-page" d="M100 180A60 32 0 0 0 220 180Z" />
      <path className="fill-signal" d="M134 224H140V266H134Z M180 224H186V254H180Z" />

      <g className="origin-bottom transition-transform duration-300 ease-out [transform-box:fill-box] motion-safe:group-hover:-rotate-6">
        {/* Longer hair at the back, falling over the hood */}
        <path
          className="fill-[var(--portrait-hair)]"
          d="M104 118L84 138L74 156L86 154L80 174L94 168L98 182L112 158Z M216 118L236 138L246 156L234 154L240 174L226 168L222 182L208 158Z"
        />

        {/* Ears and face */}
        <path
          className="fill-fg"
          d="M88 104H232V126A10 10 0 0 1 222 136H98A10 10 0 0 1 88 126Z M100 60H220V126A60 60 0 0 1 100 126Z"
        />
        <path className="dee-eyes fill-page" d="M124 104H138V126H124Z M182 104H196V126H182Z" />
        <path className="fill-page" d="M126 134H194A34 34 0 0 1 126 134Z" />
        <path className="fill-fg" d="M134 139H186V149H134Z" />

        {/* Faded temples, textured top with a choppy fringe */}
        <path className="fill-fg-subtle" d="M100 84H112L106 112H100Z M208 84H220V112H214Z" />
        <path
          className="fill-[var(--portrait-hair)]"
          d="M100 100L88 84V74A58 58 0 0 1 114 32L112 20L130 26A60 60 0 0 1 146 20L152 10L166 18A62 62 0 0 1 186 22L198 16L202 30A58 58 0 0 1 232 74V84L220 100L212 84L210 94L192 78L188 98L166 78L162 98L140 78L134 96L118 78L108 92Z"
        />
      </g>
    </svg>
  );
}
