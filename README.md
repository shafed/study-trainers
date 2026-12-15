# Study Trainers

[Open the study trainers](https://shafed.github.io/study-trainers/)

Six study trainers cover Mathematical Analysis, Electrical Engineering, Differential Equations practice and theory, Scilab and Xcos, and Java Algorithms and Data Structures. The site also includes the [English IT Glossary](https://shafed.github.io/study-trainers/glossary/).

## Shared trainer code

- `shared/theme.css`: shared palette, navigation and journal styles.
- `shared/math-layout.css`: common mathematical analysis / electrical engineering layout.
- `shared/study.js`: dictation, error-journal rendering, journal storage for electrical engineering, Scilab and Java, and review intervals.
- Existing Differential Equations and Mathematical Analysis progress formats and scheduling algorithms are intentionally preserved. Their journal adapters render the same shared component. The account exports and synchronizes the new journal key alongside the old keys.
- The glossary remains a reference, not a scored trainer. The legacy Differential Equations theory URL redirects to the unified trainer.

## Google sign-in deployment

1. In the shared Supabase project, run `account/setup.sql`. The table policies restrict cloud progress to its owner.
2. In Google Auth Platform, create a Web OAuth client. Add `https://shafed.github.io` as an authorized JavaScript origin and the callback shown by the Supabase Google provider as an authorized redirect URI. To make sign-in available to everyone with a Google account, use an external audience and publish the OAuth app when it is ready.
3. Enable Google under Supabase Authentication and enter the Google client ID and secret there. Add `https://shafed.github.io/study-trainers/account/?google_callback=1` to the Supabase redirect allowlist.
4. Before migrating to a different project, users should sync their previous cloud to the browser or export a backup. Set the shared project URL and publishable key in `shared/sync.js`. Only the public key belongs in the site.
5. Check Google sign-in on the deployed site, then confirm that a second browser can download the same Google account’s progress.

## Automatic progress sync

Sign in on the account page once in each browser. Trainers pull on open and
after reconnecting, and upload locally saved progress after a short delay.
Background sync leaves conflicting versions untouched. Resolve them on the
account page using the manual sync button. A trainer that receives updated
progress mid-session offers to refresh without automatically clearing an open
exercise. The glossary has no progress to sync.
