---
version: 1
slug: "app-src-app-page-tsx"
primary_target: "app/src/app/page.tsx"
related_targets: []
---

# Surface brief: portfolio home

Scope: single-page portfolio, `app/src/app/page.tsx` and components. Mode: Experience (work leads). Audience: FDE / Applied AI hiring managers first, freelance clients second. Job: in under a minute, see that De Kai ships AI systems in production (SAP AI platform, LLM-as-a-Judge at Shopee), then open the résumé, a case study or email. Proof: résumé facts only; missing numbers stay as TODO comments in source. Planned AI projects live only as source comments. Private side products never appear. Round one (race course) was rejected by the user as gimmicky; no metaphor theme.

## Direction contract

THESIS: The category standard, executed at Linear/Vercel craft: a crisp, quiet developer portfolio where precision in type, borders and spacing carries the quality. Refuses themes, costumes and decorative motifs.

OWN-WORLD: Pure white ground (#ffffff) with #fafafa insets, near-black ink (#0a0a0a), greys #4d4d4d / #8f8f8f, hairline borders #eaeaea, one blue (#0070f3) only for links and focus. Geist Sans for everything, Geist Mono only for dates and data. 8px radius on controls, 12px on cards, near-flat surfaces with a single soft hover shadow.

STORY: Visitor reads name, role and one line, sees three work cards (SAP AI platform, LLM-as-a-Judge, Checkout) each with a small code-drawn illustration, opens a card into its case study, scans experience, client work and about, then emails or opens the résumé.

FIRST VIEWPORT: Left-aligned in a 1080px column: name (h1, ~60px semibold, tight tracking), one-line pitch, two buttons (View résumé primary black, Get in touch secondary outline), then the three work cards in a row just above the fold edge.

FORM: Canon card ("The usual"), chosen by the user from the round-two decision page, quality bar Linear / Vercel product pages. seed:6cf84375c09215c0

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

Signature interaction: work cards lift subtly on hover (border darkens, soft shadow, arrow nudges) and link to their case study. Motion limited to 150ms colour/shadow transitions; none under reduced motion.
