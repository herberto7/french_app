# French Recall
A2–B1 French vocabulary and grammar trainer, with English and Romanian translations.

## Open the application
https://herberto7.github.io/french_app/

In repository Settings → Pages, deploy from the main branch, root folder. On iPhone, open the deployed URL in Safari and use Share → Add to Home Screen. The app works locally without cloud credentials; offline caching is available after its first successful online load.

## Private cross-device progress
The hosted app is preconfigured to the French Recall Supabase project. No API keys or manual database setup are needed.
1. On the laptop, open Cloud sync and create an email/password account. Confirm the email if prompted, then sign in. If registration fails, create your user in Supabase Authentication → Users.
2. If your history is in an older downloaded HTML file rather than the hosted app, export its JSON and import it on the hosted app once.
3. Press Sync now and check the Synced status.
4. Open the hosted app on the phone and sign in with the same account. Progress merges automatically on sign-in, after answers, when returning to the app and every 30 seconds while visible.

The database enforces per-user access. Concurrent edits to different cards merge; simultaneous edits to the same card resolve by latest recorded timestamp. Local history stays on the device after sign-out. Keep backups of important progress.

## Updating vocabulary
Edit [vocabulary.js](vocabulary.js). Existing numerical IDs are permanent; append unused IDs for genuinely new entries. Retain existing tags when adding sources. The public repository contains vocabulary and app code, not study progress. GitHub Pages deploys updates from main automatically.

## Study scheduling
The default target is 65% new vocabulary, with up to 60 vocabulary reviews per day in Smart review. Correct recall intervals are 1, 3, 7, 14, 30 and 90 days. French-to-English and French-to-Romanian share recognition; the reverse directions share production. Random and mistakes-only modes are not capped. Adjust settings in the vocabulary quiz.

## Implementation
- index.html: interface and grammar exercises
- vocabulary.js: vocabulary data
- scheduler.js: scheduling and progress migration
- cloud.js: authenticated cloud sync
- cloud-schema.sql: database setup
- manifest.webmanifest and sw.js: installable/offline web app

Database merge and account-isolation tests passed. Real-device sign-in and cross-device sync still need verification.
