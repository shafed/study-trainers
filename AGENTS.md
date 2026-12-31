# Design & Consistency Rules

- **Visual harmony**: All pages must follow the main theme/color palette in `shared/theme.css` — use shared CSS variables and components only.
- **Functional parity**: Every trainer (diffeq, matan, glossary, etc.) must share identical UX — navigation, progress, hotkeys, modes, sync, math rendering via `shared/study.js`, `shared/sync.js`, `shared/math-layout.css`.

- **Reuse existing patterns first**: Before adding a similar link, badge, popup, control, or content block, find its closest existing example in the trainers. Reuse its component, style, clickable area, and behavior unless the user asks for a difference. For source citations, make the whole author-and-reference label one link with the established themed styling and scan viewer; leave the label «Источник» outside it. Compare the new and existing examples in `/session/`.

## Shared trainer template

- Build new trainers with `shared/trainer-shell.js/css` for the canonical section names and variant header; `trainer-picker.js/css` for choosing a card (topic tiles or a compact list; not yet used by electrical and MOTS); `trainer-card.js/css` for condition, answer and full-solution cards; `trainer-assessment.js/css` for all three canonical grades (0 «Повторить», 1 «С подсказкой», 2 «Самостоятельно»); `trainer-journal.js/css` for a collapsed error journal; and `trainer-clipboard.js/css` for copying condition, answer and solution. Use `trainer-variants.js` for variant history and lifecycle, and existing `trainer-view.js`, `study.js`, and `sync.js` for navigation and progress. Subject adapters retain the bank, special input/settings, source links, and compatible persistence; do not duplicate shared UI or change IDs/old marks on a style edit. See `tests/trainer-template-browser.test.cjs` for a runnable minimal configuration.
- Load the common utilities (`escape.js`, `storage.js`, `dom.js`, `labels.js`) before trainer modules. Use their APIs instead of copying helpers or button labels. Preserve existing storage keys and grade semantics; navigation positions stay local. Keep each shared asset version consistent across pages.
- Keep an answer and full breakdown collapsed independently by default. Opening the breakdown shows the complete solution. All three self-assessment choices must be available in ordinary and variant cards; merely revealing or copying help must never change a grade automatically. Do not add a separate pre-check or confirmation checkbox: explicit manual self-assessment remains available after checking the answer; automatic numerical checking may track opened help separately. Preserve all prior grades. Use the same labels and layout for identical actions. A variant has one common top lifecycle block; completion is visibly disabled until every card has an evaluation. The error journal is collapsed by default and retains notes and drafts.

- Active subject pages use the common session and grade-store controllers; subject adapters own source banks and legacy grade codecs. Java is the archived AиСД quiz, glossary is a read-only reference, so neither should gain artificial exam variants. Preserve their existing progress.
- Card editors support only the subject’s fixed index.html or bank.js path. A migrated index head declares <meta name="trainer-card-source" content="bank.js">, one classic <script src="bank.js">, and exactly one <script data-trainer-adapter> (inline or src="adapter.js"). The bank must contain all editable literal fields and be self-contained. Deploy the compatible editor broker before activating a real bank migration; compare JS/Python card manifests and verify history. Never allow arbitrary file paths.
- Pages serve content-addressed shared JS/CSS; do not remove the legacy raw asset compatibility floor or recent hashed assets. Local preview and browser tests stay isolated from the user's session.
- The independent browser workflow runs on PRs touching trainer/runtime/editor code or manually; documentation-only PRs do not trigger it. Deterministic tests run before publication.

## Content revisions and the «Переработано» badge

- Compare with the cited source, not with the previous version of the trainer. Mark a card «Переработано» only when the owner has substantively changed the statement or proof relative to that source (including changes made at the owner’s direction). Choosing a new source, bringing a card in line with it, or making editorial clarifications is not a reason to add the badge.
- Do not add the badge for typography, notation, equivalent restatements, layout, links, or minor wording and footnote edits alone. Keep an existing badge through such edits. Remove it only when the substantive differences from the source have been reverted.
- Use one small badge beside the card title, not a second note beside the proof. In `matan/index.html`, set `cardReworked: true` on the theorem entry; in `diffeq/index.html`, add `data-card-reworked` to the card's `<article>`. Keep the source link and scans.
- Before finishing a trainer change, verify in the `/session/` version that each substantively changed card has its badge and that formatting-only edits did not add one.

## Publishing

- Make routine trainer edits on `main` and verify them under `/study-trainers/session/`. Do not advance `stable` without an explicit request to publish the checked revision. The public root is served from `stable`.
