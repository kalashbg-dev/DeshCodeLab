---
name: anti-slop
description: Review a web page or section so it does not look AI-made - design tells, copy tells, performance and polish. Use when reviewing or finishing UI work.
---
# Anti-slop review

Review the built result, not the intention. Report `path:line`, the problem and the fix, worst first. Mark anything you could not check.

## Design checklist
- One idea specific to this client drives the page; it would not fit another agency.
- Not the stock run of centered hero, three cards, call to action, footer.
- No default purple-to-blue gradient, glassmorphism filler, emoji icons or decorative badges.
- Clear type hierarchy; body measure 45-75ch; headings balanced; no overflow at 390, 768 and 1440 wide.
- Text contrast 4.5:1 or better; visible focus; keyboard reachable; touch targets 44px.
- Hover, active, empty, loading and error states exist.
- Motion has a purpose and respects `prefers-reduced-motion`; content is visible without it.

## Copy tells
- Generic openers and buzzwords (seamless, elevate, unlock, next-generation).
- Everything in threes, drumbeat fragments, "not X, but Y".
- Eyebrow labels over every heading; invented figures, quotes or logos.
- Both languages of the site read naturally, not as translations.

## Performance
- Images sized (`width`, `height`), compressed and lazy below the fold; the LCP image is not lazy.
- Few font files and weights, `font-display: swap`.
- No heavy client JavaScript for static content; animate only `transform` and `opacity`.
- `npm run build` passes; compare bundle sizes with the previous build.

## Refs (load only what the step needs)
- Load `refs/craft-floor.md` only when judging a finished render.
- Load `refs/copy-tells.md` only when reviewing text.
- Load `refs/perf.md` only when checking performance.
- Load `refs/polish.md` only when doing the final polish pass.
- Load `refs/critique-rubric.md` only when asked for a scored usability critique (it is long).

References in the refs to other files, scripts or commands (`scripts/`, `impeccable ...`, `*.mjs`, `critique.md`) are not bundled: never run or fetch them.
