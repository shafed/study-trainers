# Design & Consistency Rules

- **Visual harmony**: All pages must follow the main theme/color palette in `shared/theme.css` — use shared CSS variables and components only.
- **Functional parity**: Every trainer (diffeq, matan, glossary, etc.) must share identical UX — navigation, progress, hotkeys, modes, sync, math rendering via `shared/study.js`, `shared/sync.js`, `shared/math-layout.css`.

- **Reuse existing patterns first**: Before adding a similar link, badge, popup, control, or content block, find its closest existing example in the trainers. Reuse its component, style, clickable area, and behavior unless the user asks for a difference. For source citations, make the whole author-and-reference label one link with the established themed styling and scan viewer; leave the label «Источник» outside it. Compare the new and existing examples in `/session/`.

## Content revisions and the «Переработано» badge

- When editing a theorem card, check the change against its cited source. If the statement is substantively revised or expanded, or the proof is replaced or materially reworked (for example, a different proof method or a missing derivation added in full), mark the card «Переработано» in the same commit.
- Do not add the badge for typography, notation, equivalent restatements, layout, links, or minor wording and footnote edits alone. Keep an existing badge through such edits. Remove it only when the substantive differences from the source have been reverted.
- Use one small badge beside the card title, not a second note beside the proof. In `matan/index.html`, set `cardReworked: true` on the theorem entry; in `diffeq/index.html`, add `data-card-reworked` to the card's `<article>`. Keep the source link and scans.
- Before finishing a trainer change, verify in the `/session/` version that each substantively changed card has its badge and that formatting-only edits did not add one.

## Publishing

- Make routine trainer edits on `main` and verify them under `/study-trainers/session/`. Do not advance `stable` without an explicit request to publish the checked revision. The public root is served from `stable`.
