---
name: iso-figure
description: Build an original isometric SVG figure (static or interactive) in React/Next.js with the bundled kit. Use when the design calls for a technical illustration or diagram instead of stock art.
---
# Isometric figure

1. Pick one real thing the section explains (a process, a system, a product). No decoration for its own sake.
2. Copy `kit/iso-kit.ts`, `kit/iso.css` and `kit/react/` into the project (for example `components/iso/`), keeping that structure.
3. Keep geometry in pure TypeScript and server components; only the moving parts are `"use client"`.
4. Map the kit's tones to the tokens in `DESIGN.md`.
5. Check it at 390 and 1440 wide, with reduced motion, with the keyboard, and that a text alternative exists.

## Refs (load only what the step needs)
- Load `refs/react.md` only when laying out the figure's files or the server/client split.
- Load `refs/kit.md` only when calling the kit API (search it; do not read it whole).
- Load `refs/craft.md` only when drawing or fixing geometry, depth order or shading.

Only the TypeScript prism kit and the two React files are bundled. References in the refs to other files, scripts or commands (`*.mjs`, `kit/lathe`, `kit/tube`, `kit/audit`, WebGL and turn runtimes, `scripts/`, `examples/`, other `references/`) are not bundled: never run or fetch them. Pipes, lathed parts, 3D turning and the automated audit are therefore unavailable; check by eye.
