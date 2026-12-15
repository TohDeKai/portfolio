// Dee, the site mascot: a letter D in running shoes. The eyes are drawn in the
// page colour so they can blink (see .dee-eyes in globals.css).
// Master artwork lives in /brand/logo/dee.

export default function Dee({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="8 20 220 220" className={className}>
      <path className="fill-fg" d="M56 20H120A88 88 0 0 1 120 196H56Z" />
      <path className="dee-eyes fill-page" d="M116 76H138V120H116Z M162 76H184V120H162Z" />
      <path className="fill-signal" d="M28 168H48V196H88V218H28Z M122 196H146V218H180V240H122Z" />
    </svg>
  );
}
