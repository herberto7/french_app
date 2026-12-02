# French Recall
A2–B1 French vocabulary and grammar trainer, with English and Romanian translations.

## Open the application
https://herberto7.github.io/french_app/

In repository Settings → Pages, deploy from the main branch, root folder. On iPhone, open the deployed URL in Safari and use Share → Add to Home Screen. The app works locally without cloud credentials; offline caching is available after its first successful online load.

## Private cross-device progress
1. Create or select a Supabase project. In its SQL Editor, run the contents of [cloud-schema.sql](cloud-schema.sql) once. This creates a per-user progress table, row-level security and an authenticated merge function.
2. In Authentication → Users, create your own email/password account. Keep the password private. For a personal app, disable public signup if desired.
3. Obtain the project URL and **publishable key** (or legacy anon key) from your project settings. Never use the service-role or secret key.
4. Open French Recall → Cloud sync. Enter the project URL, public key, email and password, then choose Sign in & sync. Repeat on your other device with the same account.
5. Export the old HTML application's progress as JSON and import it into French Recall once. The migration combines old language-direction cards into recognition and production skills without changing word IDs. Sync again and verify that the studied-word count appears on the second device.

The database stores review history under the authenticated user's ID. Local review history remains on the device after sign-out; do not use a shared device for another user's account without clearing local history first. Concurrent changes to different cards merge; simultaneous changes to the same card resolve to the latest recorded timestamp. Keep backups of important progress.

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

Cloud setup and cross-device behavior must be verified against the configured project.
