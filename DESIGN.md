# DESIGN.md: DeshCodeLab "Bench Notebook"

Status: approved (2026-12-07), including the larimar accent.

## Concept
The site is Kalashnikov Bello's bench notebook, kept in Barahona, DR. Each service is an instrument drawn on the page. Each project is a numbered entry with its method. The one signal colour is larimar, the stone mined in Barahona province, which ties the accent to the place instead of "tech blue". The idea runs the whole page: margin, folio, figures, entries and form.

Guard rails: the grid is the real 8px spacing grid, not a texture; mono is used only for identifiers, figure numbers and readouts.

## Color (HSL, existing variable names)

| var | light `:root` | dark `.dark` | role |
|---|---|---|---|
| --background | 40 33% 96% | 30 10% 9% | warm paper |
| --foreground | 30 12% 10% | 40 20% 90% | ink |
| --muted | 40 25% 92% | 30 8% 13% | tinted well |
| --muted-foreground | 30 8% 36% | 38 8% 66% | secondary text |
| --card, --popover | 40 33% 98% | 30 9% 12% | raised surface |
| --card-foreground, --popover-foreground | 30 12% 10% | 40 20% 90% | |
| --primary | 191 70% 30% | 188 50% 60% | larimar signal |
| --primary-foreground | 40 33% 96% | 30 10% 9% | |
| --secondary | 35 14% 88% | 30 8% 18% | neutral control fill |
| --secondary-foreground | 30 12% 10% | 40 20% 90% | |
| --accent | 191 40% 90% | 191 30% 18% | ghost hover wash |
| --accent-foreground | 191 70% 22% | 188 50% 75% | |
| --destructive | 4 70% 42% | 4 70% 62% | errors |
| --destructive-foreground | 40 33% 96% | 30 10% 9% | |
| --border | 35 15% 82% | 30 8% 22% | hairlines |
| --input | 30 8% 52% | 30 6% 46% | field edges |
| --ring | 191 70% 30% | 188 50% 60% | focus |
| --grid (new) | 38 25% 90% | 30 8% 14% | decorative grid lines |
| --radius | 0.125rem | 0.125rem | |

Figure tones (Figs. 2-5 only, never UI):

| var | light | dark |
|---|---|---|
| --fig-larimar (lead) | 191 58% 48% | 188 45% 50% |
| --fig-coral | 12 72% 62% | 12 58% 58% |
| --fig-amber | 38 82% 60% | 38 66% 55% |
| --fig-sage | 140 24% 52% | 140 20% 46% |
| --fig-slate (screens, frames) | 205 16% 30% | 205 14% 28% |
| --fig-ink (text on amber) | 30 12% 10% | 30 12% 10% |

The accent covers less than 5% of any viewport: focus, active nav item, link hover underline, selected figure part, primary button and the 1px margin rule. Replace every `text-yellow-400`, `text-green-500`, `text-red-500` and `white/`, `black/` literal with tokens. Contrast ratios must be checked with a tool in build step 1.

## Type
- Schibsted Grotesk (next/font, latin, 400 and 700) for all text. IBM Plex Mono 400 only for identifiers and readouts (E-01, Fig. 2, dates). Mono is never an eyebrow above a heading.
- Drop Outfit, Plus Jakarta Sans and JetBrains Mono, and the manual Google Fonts preconnect and dns-prefetch links.
- Scale: meta 14px mono; body 16px/1.6, measure 65ch; lead and quotes 20px/1.5; h3 28px/1.15; h2 44px/1.05, max 24ch; h1 `clamp(3.5rem, 9vw, 8rem)`/0.95 (`clamp(3.5rem, 6.3vw, 6rem)` at 1024px and up, beside Fig. 1), tracking -0.03em.
- `text-wrap: balance` on headings, `pretty` on body, `tabular-nums` on comparable figures, `font-synthesis: none`.

## Grid, spacing, borders
- 12-column grid. Columns 1-2 are the margin for mono marginalia, separated by a 1px larimar rule (desktop only); columns 3-12 are the body. Below 768px marginalia sit inline above their block.
- Background: CSS `linear-gradient` grid in `--grid`, 8px minor cells (1024px and up) and 40px major cells, scrolling with the page. Spacing uses 8, 16, 24, 40, 64, 96, 144.
- Surface ladder: whitespace, hairline, `--muted` well. Cards only for interactive figures. No shadows, blur or rounded-full.

## Motion
- CSS and IntersectionObserver only. Remove framer-motion if no import remains.
- One reveal per page: rise 8px and fade, 420ms, 40ms stagger, once. Content stays visible without JS.
- Hover is one colour step. No scale. Figure state changes 220ms ease-out (opacity, transform). No loops or parallax.
- `prefers-reduced-motion`: everything snaps to its end state. Focus rings never animate.

## Sections
**Navbar.** One line, 64px, solid paper, bottom hairline once scrolled. Wordmark "DeshCode by KalashDEV" in ink as a real link to `#hero`. Active link has a 2px larimar underline. Language dropdown becomes an `ES / EN` pair with `aria-pressed`. Keep the theme toggle. Mobile sheet fades and translates 8px. No entrance animation.

**Hero.** Server-rendered. On desktop (1024px and up) the greeting, H1 "Kalashnikov / Bello", description and actions fill columns 3-7, and interactive Fig. 1 takes the top right (columns 8-12), entirely above the fold at 1280x800. The typing roles become a static list in the margin. "Contactar por WhatsApp" is the only filled button; "Enviar Email", "CV (PDF)" (same per-language file), GitHub and LinkedIn are underlined links. The photo (4:5, 240px, hairline frame) has no plate label; it is captioned "Kalashnikov Bello, Barahona, DR", placed below the actions as secondary material. Below 1024px the order is headline, description, actions, Fig. 1, photo. Remove the floating CV badge, tooltip and scroll arrow.

**About.** H2 is the existing line "Transformo datos en soluciones web de alto rendimiento." "Enfoque Técnico" paragraph is the body. The four stats are a `<dl>` split by vertical hairlines, no icons or cards (see Q2).

**Portfolio as lab entries.** Category filter as text tabs with `aria-pressed`. Each entry is a hairline row: margin holds `E-01` and the date when one exists; body holds title, screenshot as "Fig. E-01" (lazy, correct `sizes`), Method (technologies as a comma list) and Notes (existing description). Demo and Code links always visible; `#` links not rendered. `date` and `result` fields are added empty and render only with real values (Q1). Closing CTA becomes a text link to `#contact`.

**Services as instruments.** 2x2 grid at 1024px and up, one column on mobile. Static figure, h3, existing description, mono readout of the four existing features.

**Testimonials.** Single column with hairlines. Quote at 20px with hanging punctuation. Margin holds name (linked to the existing profile), role, company, photo at 48px, and "4/5" in mono. Remove whole-card link, stars, quote icon, blobs, gradient heading.

**Contact.** Left: `<dl>` with email, phone, location (plain text), then the existing four-item list. Right: same form and server action, 1px `--input` borders, inline errors with `aria-invalid` and `aria-describedby`, keep the toast, `type` and `autocomplete` on every field.

**Footer.** Wordmark in ink, existing tagline and links, a "Revised" build date in mono, dynamic copyright year. "Made in the Dominican Republic" line stays without the heart. No blobs or scale.

## Figures (`components/iso/`, iso-figure kit)
Geometry in server components; only the Fig. 1 selector is a client component. Each SVG has `<title>` and `<desc>`, and its readout is DOM text. Fig. 1 is prisms only, 8 KB or less: edges `--foreground`, faces `--muted` and `--card`, selection `--primary`. Figs. 2-5 are static scenes, 15 KB or less each: solids with three flat-shaded faces, flat glyphs drawn on iso planes, coloured with the figure tones, no gradients. At rest they are line drawings like Fig. 1; on hover, focus or tap the figure tones appear and the key pieces lift 8px.

- **Fig. 1, data-to-web bench (interactive).** Three stations on a base plate (row blocks, processing block, page slab) joined by a tray. Stations are a `radiogroup` named after the existing roles (Data Analyst, Web Developer, SEO). The selected one lights in larimar; the readout lists the matching service features and links to that instrument.
- **Fig. 2, WordPress and SEO.** A search engine page: search bar, magnifying glass and stacked results, the first raised and marked #1, with an upward arrow.
- **Fig. 3, dashboards and data.** A dashboard screen with KPI tiles, bar, donut and line charts. Abstract shapes only, no figures or labels.
- **Fig. 4, web development.** A browser page being composed: address bar, header, text lines, an image and a button floating over their slots, and a code panel.
- **Fig. 5, virtual assistance.** A support desk: monitor with a CRM ticket pipeline, chat bubble, headset, keyboard and mug.

## Removed
`GlassCard`, typing animation, blur blobs, gradient text, hover scale, floating badge, bouncing arrow, backdrop blur, large shadows, star, quote, heart and filter icons, spring nav indicator, legacy `.section-title` and `.btn` utilities, three font families, the `#skills` link (Q4).

## i18n
Every string keeps both languages, including the hardcoded Spanish aria-labels. The language context sets `document.documentElement.lang`.

## Performance targets (mobile Lighthouse)
LCP under 1.8s, CLS under 0.02, INP under 150ms, first-load JS below the baseline measured before step 1, two font files preloaded, portfolio images lazy, profile image `priority`.

## Build order and checks
1. Tokens, fonts, grid, `lang` sync. Check: contrast passes in both themes; `<html lang>` follows the toggle; no old font requests.
2. Iso kit and Figs. 2-5. Check: 390 and 1440 widths, dark mode, SVGs in view-source.
3. Navbar and hero with Fig. 1. Check: h1 in view-source; keyboard-only works; reduced motion is instant.
4. About and portfolio. Check: `aria-pressed` filter; no `#` links; no empty date or result rows.
5. Services, testimonials, contact, footer. Check: form errors announced; success only after the action resolves.
6. Sweep. Check: no `GlassCard`, `hover:scale`, `bg-clip-text`, `blur-3xl` left; framer-motion removed if unused; performance targets met.

## Open questions
1. Dates and measured results for each portfolio entry.
2. Confirm "10+ projects, 15+ clients, 6+ years, 100% satisfaction" (100% conflicts with the 4/5 ratings).
3. Keep the "$200k in personal investments" quote? Fix the "servivio" typo and the swapped role strings ("Ingeniero Químico" in the English field, "BS-Chemistry" in the Spanish one).
4. The footer "Skills" link points to a missing section: remove it or add the section?
5. Which email is correct: `kalashbg.dev@gmail.com` or `contact@deshcodelab.com`?
6. Promote the existing subtitle lines to H2s, keeping short labels in the nav?
7. Approve the larimar accent.
