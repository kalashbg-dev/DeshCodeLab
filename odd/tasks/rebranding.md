# Rebranding of the DeshCodeLab landing page
Branch: `rebranding`. Delivery: ask-on-risk. Checks: `npm run type-check`, `npm run lint`, `npm run build` (no test runner).

## Specs
- S1: "una skill o un conjunto de skills en forma de un plugin que me permitan a mí modificar el estilo de mi landing page", built from pbakaus/impeccable, Leonxlnx/taste-skill, Nutlope/hallmark and wheresryan22/anatomy.
- S2: "utilices Haiku" for search, research and reading, "solamente utilices Sonnet para ejecución y Opus cuando haya que pensar en un plan", without switching models by hand.
- S3: Rebrand the landing page: "más moderno, no se parezca a la mayoría y que sea sumamente original"; improve UX/UI and speed so it does not look AI-made.

## Tasks
- T1 (S1, S2) plugin in `tools/deshcode-design` plus `.claude-plugin/marketplace.json`; delegated (Sonnet); done: manifests validate; live install not checked; site type-check pending (no node_modules)
- T2 (S3) design direction `DESIGN.md`; delegated (Opus); done: approved
- T3 (S3) apply the direction section by section; delegated (Sonnet); done: steps 1-6 applied; type-check, lint, build pass; first-load JS 229 kB (269 kB before, baseline 278 kB); headless Chrome es/en, light/dark, 390/768/1440 clean; pending: Lighthouse not run, framer-motion still listed in package.json (no imports; lockfiles need regenerating to remove it), open questions Q1-Q6 in DESIGN.md

## Log
- L1 (2026-12-07), original request: "https://github.com/pbakaus/impeccable.git, https://github.com/Leonxlnx/taste-skill y https://github.com/Nutlope/hallmark.git, son 3 repos. [...] La idea es que con estas 3 tú puedas crear una skill o un conjunto de skills en forma de un plugin que me permitan a mí modificar el estilo de mi landing page [...] crees una rama llamada rediseño o rebranding [...] más moderno, no se parezca a la mayoría y que sea sumamente original [...] utilices Haiku y solamente utilices Sonnet para ejecución y Opus cuando haya que pensar en un plan. [...] esta es la repo que faltaba: https://github.com/wheresryan22/anatomy.git"
- L2: `rebranding` created and pushed.
- L3: Opus concepts: A "Bench Notebook" (recommended: lab notebook look with isometric instrument figures), B "Terminal Broadsheet", C "Signal Room".
- L4: Assumption: the plugin lives in this repo. No third-party hooks, installers or network scripts are bundled.
