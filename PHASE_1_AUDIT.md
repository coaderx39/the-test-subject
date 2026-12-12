# Apex Mind OS — Phase 1 Stabilisation Audit

Date: 12 December 2026
Repository: coaderx39/the-test-subject
Branch: main
Audit type: Static source review + CI/deployment status review. No live end-to-end feature test has been performed by this audit.

## Baseline

- Functional source baseline before the handover documentation: `42503509ceacbf364a4c7b8166d27f186dc60a95`.
- Current main after the documentation-only handover commit: `c106c0f05269de646acf8452cc45969715535739`.
- The latest GitHub Actions run for the current commit completed successfully.
- Vercel status checks for `prateektest` and `prateektest39` both report deployment completed.
- The current audit has not changed application source code.

## Findings from source inspection

### Persistence and cloud sync
- Profile, Second Brain, My Krishna, and tracker state initialize from LocalStorage.
- Firestore listeners merge remote snapshots with locally pending patches.
- Writes are queued and sent as field patches with Firestore merge semantics.
- Failed writes remain in the pending-patch map and a single session warning is shown.
- No browser `online` event handler or `navigator.onLine` retry path was found in the inspected App.tsx source. Automatic retry after connectivity returns is therefore NOT VERIFIED and appears absent; verify the full lifecycle before implementing a fix.
- Manual test required: edit while offline, reconnect, confirm pending changes reach Firestore and survive reload / second device.

### Habit tracking and analytics
- Historical task snapshots are used by streak and analytics calculations; unknown historical task lists are not assumed to be perfect days.
- Weekly trend and heatmap calculations use historical task snapshots where available.
- Manual test required: mark habits, edit a past date, change the task list, and confirm old dates retain the correct historical denominator.

### Focus Chamber
- Focus modes include Pomodoro, Deep Flow, custom timer, and stopwatch.
- Focus session history is stored locally; completion updates profile rewards and linked study-topic focus minutes.
- Timer completion and reward logic are embedded inside a React state updater. Because the app is wrapped in React StrictMode, this deserves targeted verification for duplicate side effects in development; this is a risk to test, not a confirmed user-facing defect.
- Manual test required: start/pause/resume, complete a short custom timer, skip before and after starting, switch modes, close/reopen, and check that rewards/history are recorded exactly once.

### AI and notifications
- AI Coach weekly audit and Gemini request fallback logic are present in source.
- Smart notification checks run on an interval and when the document becomes visible.
- Manual test required: AI Coach with valid and invalid API keys; scheduled notifications with permission granted/denied and after returning to a backgrounded tab.

### Modules present in source
Habit Tracker, Focus Chamber, Analytics, AI Coach, Active Plan, Reward Shop, Level Map, Battle Arena, Second Brain, Urge Interceptor, My Krishna, Dispatcher, Command Center / Feature Control Center, and Data Vault are represented in the current source.
Presence in source is not a functional pass.

## Acceptance status

| Area | Static review | Live interaction status |
|---|---|---|
| Build / deployment | Latest Actions and Vercel checks succeeded | PASS for deployment pipeline only |
| Habit Tracker | Reviewed key data paths | NOT TESTED end-to-end |
| Cloud persistence | Local-first + pending patch merge found | NOT TESTED offline/reconnect |
| Focus Chamber | Timer/reward/session logic found | NOT TESTED end-to-end |
| Analytics / Heatmap | Historical snapshot logic found | NOT TESTED end-to-end |
| AI Coach / Weekly Review | Request and review paths found | NOT TESTED with live API |
| Reward Shop / Active Plan | UI and inventory paths found | NOT TESTED end-to-end |
| RPG / Battle Arena | Battle Arena module and rewards found | NOT TESTED end-to-end |
| Second Brain / Dispatcher | Data and notification paths found | NOT TESTED end-to-end |
| My Krishna | Conversation state and UI found | NOT TESTED with live API |
| Data Vault | HTML and text export paths found | NOT TESTED on actual downloads |
| Feature Control Center | Feature toggles and route guards found | NOT TESTED across every module |

## Next contained work

1. Complete static review of remaining high-risk data mutations and export/import paths.
2. Verify cloud reconnect retry behavior and Focus Chamber exactly-once rewards.
3. Prepare one consolidated manual acceptance pass for the beta URL.
4. Only implement confirmed, contained defects; do not refactor the monolithic App.tsx or change unrelated features.
5. Keep production repository untouched until the user explicitly approves release.

## Update — latest beta change and additional data-safety review

Latest functional beta commit: `dc97ecc3fa45ed9fa0432c230d362c2861a00024` — automatic retry of pending cloud patches when the browser reports that connectivity has returned.

- Static confirmation: an `online` event listener now retries queued patches and removes a queued patch only when its revision has not changed during the write.
- Manual verification: NOT TESTED. This still needs an offline edit → reconnect → cloud confirmation → reload/second-device check. The queue is in memory, so closing/reloading while offline is not guaranteed to preserve pending patches.

Additional Data Vault / reset findings from source review:

- Data Vault currently exports the Habit Tracker ledger for a selected date range (HTML or copied text). It does not currently constitute a full-app backup of Second Brain, My Krishna, Focus Chamber history, profile/rewards, or settings. The UI wording “complete performance ledger” should not be mistaken for a restorable full backup.
- HTML export inserts user-entered habit titles, reasons and diary text directly into HTML without escaping. This should be corrected before treating exported reports as safe to open/share.
- Factory reset calls `localStorage.clear()`, which clears every origin-local key, not only Apex Mind OS keys. It also writes fresh cloud documents and deletes tracker documents; tracker deletion errors are logged but swallowed, so the reset flow may appear successful despite incomplete cloud cleanup. This destructive flow needs a contained safety review and test before release. Do not run factory reset on a real account during testing.

## Revised acceptance status after commit dc97ecc

| Area | Latest status |
|---|---|
| Cloud reconnect retry | Implemented in beta source; manual offline/reconnect test NOT TESTED |
| Data Vault HTML export safety | Static review found unescaped user content; FIX REQUIRED |
| Data Vault backup scope | Tracker report only; full-app backup/restore is NOT IMPLEMENTED |
| Factory reset safety | Broad localStorage clear and incomplete-cloud-error reporting risk; REVIEW REQUIRED |
| Production release | BLOCKED pending Phase 1 acceptance and remaining phases |


## Update — HTML export safety fix

- Commit: `d4fdd516588d8ce64f7263d20f322ff906c3ecf4`.
- The HTML report now escapes special HTML characters in saved habit titles, failure reasons and diary text before inserting them into the exported document.
- This is a contained safety fix; no other feature logic was changed.
- Vercel preview deployment for `prateektest39` was not yet available when checked. GitHub Actions run was still pending.
- Status: code committed; build/deployment and browser export test NOT YET VERIFIED.

## Update — Phase 1 follow-up review (12 December 2026)

Latest application commits:
- `d4fdd516588d8ce64f7263d20f322ff906c3ecf4` — escape user-entered values in the HTML Habit Tracker report.
- `ee586fcd8b1a3ccf801b5f44a7b10dc6ed0b37ff` — reset only known Apex-owned browser storage keys; also clear Apex focus-session and notification history, and allow Firestore tracker-deletion failures to reach the reset error handler.
- `b739dc0f08f4aeb4da4f5e6c083b8aa6b1fad907` — clarify that Data Vault exports a Habit Tracker report, not a full-app backup; parse date-only values as local dates in both report formats.

Static review confirmations:
- The factory reset no longer calls `localStorage.clear()`; it preserves unrelated keys stored on the same browser origin.
- The reset now clears the app's known profile, Second Brain, Krishna, tracker, focus-session, notification-dispatch, and legacy migration keys before reseeding current defaults.
- Firestore tracker deletion errors are no longer silently swallowed. The reset's outer error handler can now report failure rather than showing a success message after a failed tracker deletion.
- The HTML export escapes user-provided task titles, failure reasons, and diary text.
- The export UI now explicitly says it is a Habit Tracker report and does not back up other app sections.
- Date-only export values are parsed at local midnight to avoid UTC date shifts in some time zones.

Known limitations / release blockers:
- A complete restorable backup/restore covering all app modules is NOT IMPLEMENTED.
- Cloud retry queue remains in memory. Offline edits are not guaranteed to survive closing or reloading the browser before reconnection.
- Focus Chamber completion/reward side effects are still inside a React state updater. StrictMode duplicate-effect behaviour is a risk requiring targeted verification; no duplicate reward defect is confirmed.
- The app has no end-to-end automated acceptance suite covering all modules. Static source review is not a substitute for browser testing.
- Factory reset remains destructive and must only be tested on a disposable test account. The Firestore operations are not a single atomic transaction; if a cloud operation fails midway, the user must be told the reset did not complete and the account may need reconciliation.

Verification status at this update:
- GitHub Actions for the latest source commit has not yet reported a successful build.
- Vercel preview deployment for the latest source commit has not appeared.
- No live browser tests have been performed for offline/reconnect, Focus Chamber rewards, HTML export opening, reset, or the other module acceptance cases.

Phase 1 status: **NOT READY TO SIGN OFF** until the latest source builds/deploys and the consolidated browser acceptance pass is completed. Production repository remains untouched.
