# Study Trainers

[Open the study trainers](https://shafed.github.io/study-trainers/)

Six study trainers cover Mathematical Analysis, Electrical Engineering, Differential Equations practice and theory, Scilab and Xcos, and Java Algorithms and Data Structures. The site also includes the [English IT Glossary](https://shafed.github.io/study-trainers/glossary/).

## Shared trainer code

- `shared/theme.css`: shared palette, navigation and journal styles.
- `shared/math-layout.css`: common mathematical analysis / electrical engineering layout.
- `shared/study.js`: error-journal rendering, journal storage for electrical engineering, Scilab and Java, and review intervals.
- `shared/scan-viewer.js` and `shared/scan-viewer.css`: common textbook scan dialog for Mathematical Analysis and Differential Equations, with book-specific URL format and page offsets; source anchors provide printed page ranges (legacy Filippov scan indices remain supported). External book link is the fallback if an image fails.
- `shared/proof-notes.js` and `shared/proof-notes.css`: shared numbered proof-footnote dialog and styling.
- Existing Differential Equations and Mathematical Analysis progress formats and scheduling algorithms are intentionally preserved. Their journal adapters render the same shared component. The account exports and synchronizes the new journal key alongside the old keys.
- The glossary remains a reference, not a scored trainer. The legacy Differential Equations theory URL redirects to the unified trainer.

## Study session and stable publication

- [Study session](https://shafed.github.io/study-trainers/session/) tracks `main`. Make all study edits on `main`, then reload the same session page after the Pages run finishes. The commit shown at the top identifies what is deployed.
- [Stable site](https://shafed.github.io/study-trainers/) is served from `stable`. Its address and account callback do not change. Both versions use the same origin and existing progress keys.
- After checking the session, choose [Версии тренажёров](https://github.com/shafed/study-trainers/actions/workflows/trainer-pages.yml) → **Run workflow** → **Run workflow** on `main`. This intentionally promotes the selected revision. Ordinary pushes only update the study session. Do not advance `stable` for routine edits.
- The session link is not listed on the stable site. This is separation of versions, not access control: both versions and the repository are public. Keep personal data out of either build.

## Reproduce Google sign-in and progress sync

The production site runs on [GitHub Pages](https://shafed.github.io/study-trainers/).
It uses the **Study Trainers** Supabase project (`cdrlnohkndbhzfhkwikz`) and
the **Study Trainers** Google Cloud project (`green-tract-517817-j6`). Reuse
these projects to maintain the current users and cloud progress.

1. For a fresh Supabase project, enable the Data API and run
   [account/setup.sql](account/setup.sql). Verify row-level security is on for
   `public.trainer_progress`, the anonymous role has no read access, and
   the authenticated policies permit reads, inserts, and updates only for
   the signed-in user's own row.
2. In Google Auth Platform, create a **Web application** OAuth client. Set the
   authorized origin to `https://shafed.github.io` and the authorized redirect
   URI to the callback displayed by the Supabase Google provider. The current
   callback is `https://cdrlnohkndbhzfhkwikz.supabase.co/auth/v1/callback`.
   Set the audience to **External**. Set the branding links to the
   [homepage](https://shafed.github.io/study-trainers/),
   [privacy page](https://shafed.github.io/study-trainers/privacy.html),
   and [usage terms](https://shafed.github.io/study-trainers/terms.html).
   Publish the app to move from **Testing** to **In production**.
3. Enable Google under Supabase **Authentication → Sign In / Providers**.
   Enter the Google client ID and store the client secret in the provider
   settings. In **URL Configuration**, set the site URL and add this exact URL
   to the redirect allowlist:
   `https://shafed.github.io/study-trainers/account/?google_callback=1`.
4. The project URL and publishable key are configured in
   [shared/sync.js](shared/sync.js). Keep the Google client secret and any
   database password or service-role key outside the repository. Before a
   database migration, sync or export existing browser progress first and
   plan to migrate existing user IDs and cloud rows if they must be retained.
5. Publish the verified revision to `stable` using the Pages workflow above. On the live [account page](https://shafed.github.io/study-trainers/account/),
   sign in with Google, confirm the first import if prompted, and verify
   the session survives a reload. Open a trainer and check that it reports
   successful sync without opening the account page.

## How sync works

[shared/sync.js](shared/sync.js) owns the shared Google session, the progress
keys, the merge, and cloud writes. The account page uses the same engine for
manual sync and conflict resolution. Preserve the existing browser keys and
saved baselines when changing storage or adding a trainer.

- Trainers save progress and journal entries locally, pull when opened, and
  upload edits in the background. Reconnect retries offline edits.
- The browser profile is associated with a cloud account after its first sync.
  The first sync asks before uploading existing browser progress.
- The merge compares local and cloud data to their last shared snapshot.
  Optimistic revision checks guard writes from multiple devices. If both sides
  modify the same field, background sync pauses until the user chooses a version
  on the account page.
- A trainer that receives new progress mid-exercise offers a refresh so the
  open exercise stays intact. The glossary has no progress to sync.

### Verification from the original rollout

- Live Google sign-in completed the first sync and restored the session on
  reload. All five trainer pages and the account page served the enabled
  build. The Java trainer reported successful background sync on production.
- In an isolated browser with a test backend, verified the opening pull,
  progress saved during an upload, offline retry, and manual conflict resolution.
  A live sync between two separate devices was still unverified.
- Changes were staged in [the Google activation commit](https://github.com/shafed/study-trainers/commit/4636bdeb36b10ac0e71e793d8038074a879cb5a9),
  [the shared engine commit](https://github.com/shafed/study-trainers/commit/7f3b3aa955489c8f562ab0c81fff1bbef3cd7652),
  and [the automatic sync activation commit](https://github.com/shafed/study-trainers/commit/be54643e7f53811a833f79a8e6a3c1a8b40c0049).
- Sign-in by email link was discussed as a possible fallback and has not been
  set up.
