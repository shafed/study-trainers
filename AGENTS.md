# Design & Consistency Rules

- **Visual harmony**: All pages must follow the main theme/color palette in `shared/theme.css` — use shared CSS variables and components only.
- **Functional parity**: Every trainer (diffeq, matan, glossary, etc.) must share identical UX — navigation, progress, hotkeys, modes, sync, math rendering via `shared/study.js`, `shared/sync.js`, `shared/math-layout.css`.

## Publishing

- Make routine trainer edits on `main` and verify them under `/study-trainers/session/`. Do not advance `stable` without an explicit request to publish the checked revision. The public root is served from `stable`.
