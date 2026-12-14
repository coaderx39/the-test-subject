# Habit OS 2.0 — Stage 0 Technical Discovery

**Audit date:** 14 December 2026  
**Repository:** `coaderx39/the-test-subject`  
**Branch:** `main`  
**Baseline commit inspected:** `a5b7a9e0ea659b794d8df18f394eecbd05bef7f2`  
**Scope:** Static repository and Vercel configuration inspection. No application source code, Firebase data, or production repository was changed.

## 1. Baseline and deployment mapping

- GitHub repository: `coaderx39/the-test-subject`, default branch `main`.
- Baseline commit: `a5b7a9e0ea659b794d8df18f394eecbd05bef7f2`.
- Vercel project: `prateektest39` (`prj_PirA3L10csrdyWfFvP2OuVPKabUS`).
- The latest Vercel deployment is `READY`, target `production`, and its Git metadata identifies repository `coaderx39/the-test-subject`, branch `main`, and the exact baseline commit above.
- Beta domain alias: `prateektest39.vercel.app`.
- This confirms the beta repository/project mapping. The live repository `coaderx39/for-my-use` was not accessed for changes.

**Build/runtime baseline:** Vercel reports the latest deployment as READY. This confirms that Vercel completed that deployment; it is not a substitute for a fresh local build, browser smoke test, Android PWA test, or runtime profiling. Those remain NOT TESTED in this audit.

## 2. Repository structure and build stack

The repository is intentionally small at the file level:

- `src/App.tsx`: 523,778 bytes; the main app, state, feature screens, navigation and most business logic.
- `src/BattleArena.tsx`: 15,054 bytes; the only major feature extracted as a separate screen component.
- `src/index.tsx`: React root and error boundary.
- `src/styles.css`: 36,948 bytes.
- `public/index.html`, `public/manifest.json`, icons and mascot assets.
- No separate feature folders, domain/repository layer, Firebase rules file, Firebase CLI config, service-worker source, or test files were present in the repository tree.

Stack from `package.json`:

- React / React DOM 18.2.0
- TypeScript 4.4.4
- Create React App / react-scripts 5.0.1
- Firebase 12.17.1
- lucide-react 1.28.0
- PeerJS 1.5.5

Vercel project metadata reports Node.js 24.x. The repository's GitHub Pages workflow uses Node.js 18. This environment difference should be normalized or explicitly tested before relying on CI as the release gate.

The GitHub Actions workflow `.github/workflows/deploy.yml` also builds and deploys GitHub Pages on pushes to `main`. Vercel is separately connected to the same branch. Confirm whether GitHub Pages is still an intended distribution target before changing CI.

## 3. Current navigation and screen organization

Navigation is state-driven inside the large App component; no routing library was found in the package manifest.

Top-level app modes:
- Habit workspace
- Second Brain workspace
- My Krishna workspace

Habit workspace routes observed:
- Home / hub
- Calendar
- Habit Tracker
- Rewards
- Insights / Analytics
- Settings
- Data Vault
- AI Coach
- Active Plan
- Battle Arena

Second Brain tabs observed:
- Today / dashboard
- Study Queue
- History
- Learnings
- Notes / Vault
- Urge support

Focus Chamber is rendered as an embedded experience with timer, stats, settings and history views. The above is a source-derived route inventory, not a complete screen-by-screen interaction/dependency map. That map remains open.

## 4. Persisted data inventory

### LocalStorage keys observed

1. `apex_profile_v5`
2. `apex_brain_v5`
3. `apex_krishna_v5`
4. `apex_tracker_v5`
5. `apex_focus_sessions_v1`
6. `apex_notifications_dispatched_v1`
7. `apexMindData_Final_V4` (legacy migration source; also removed by the current factory reset)

Focus session history and notification-dispatch tracking are stored locally in the inspected code. The current implementation does not show corresponding Firestore collections for these records.

### Firestore paths observed

All cloud records are nested under:

`artifacts/{appId}/users/{uid}/...`

The app's `appId` literal is `habit-tracker-pro-v1`.

- `tracker_data/{dateString}` — one document per tracker date.
- `rpg_profile/data` — profile, settings, progression, feature preferences and reward-related profile state.
- `second_brain/data` — study topics, queue/history-related state, notes, wisdom/learnings, missions and scheduled events.
- `my_krishna/data` — conversations and active conversation ID.

The app hydrates these records with Firestore `onSnapshot` listeners and writes patches with `setDoc(..., { merge: true })`.

### Entity-level notes

- Profile state includes name, stars, Battle Arena claim/progression data, streak shields, XP, total focus minutes, AI provider key, inventory, avatar, active theme, custom tasks/shop items and enabled-feature settings.
- Second Brain state includes syllabus categories, staging/study/mastered topics, wisdom categories/notes, vault notes/categories, deadline settings, missions, scheduled events and last-active date. Additional fields are added over time; a typed schema inventory is still required.
- Tracker records are keyed by date and include task statuses, reason/summary, star state, task snapshots and additional flags.
- My Krishna stores conversation history and active conversation ID.
- Focus session history and notification-dispatch markers are local-only in the inspected source.

This is a code-level inventory only. No user Firestore documents or private user data were read.

## 5. Offline and synchronization findings

**Verified from source:**
- User edits are written to LocalStorage before/alongside cloud synchronization.
- Failed Firestore writes are retained in `pendingCloudPatchesRef`, a React `useRef` in-memory object.
- A reconnect handler retries those pending patches when the browser emits `online`.
- The pending queue has no durable LocalStorage/IndexedDB backing in the inspected code.
- The retry effect reads only the in-memory queue on reconnect/startup.
- Firestore setup uses `getFirestore`; no explicit persistent Firestore cache initialization was found.
- No service worker or service-worker registration file was found.

**Risk requiring a reproducible test:** if a cloud write fails and the app is closed/reloaded before the in-memory patch is acknowledged, the pending retry record is lost. The latest local snapshot may still be present in LocalStorage, but the inspected startup flow does not reconstruct a pending outbox from it. Therefore cloud delivery after restart is not guaranteed. This is a source-derived risk, not a device-tested incident.

## 6. PWA and external runtime dependencies

- A web app manifest exists and declares standalone display mode.
- Static icon assets exist, but the manifest declares a single 384×384 WebP icon.
- No service-worker source or registration was found in the repository.
- `public/index.html` loads Google Fonts remotely and loads Tailwind CSS from `https://cdn.tailwindcss.com`.
- These remote dependencies can be unavailable offline and should be replaced or locally bundled as part of a measured offline-first plan.
- Installability, update behaviour, offline launch and cached app-shell behaviour have NOT been tested on Android or desktop in this audit.

## 7. AI provider and security observations

- Gemini requests are made directly from browser-side code.
- The provider key is stored in the profile object, written to `apex_profile_v5`, and included in the `rpg_profile/data` Firestore document when profile updates are synced.
- This means a user-managed provider key is exposed to the browser runtime and stored in both local and cloud profile data. The next design must explain this clearly and decide between a secure server-side proxy and explicit user-managed key storage with appropriate safeguards.
- The Firebase web API key and project configuration are present in the client source. Firebase web API keys are client configuration identifiers, not substitutes for Firestore security rules; restrictions and backend authorization still matter.
- Firebase authentication uses a custom initial token when injected, otherwise anonymous sign-in. The source reports an error if anonymous sign-in cannot initialize.
- No `firebase.json`, `.firebaserc`, or Firestore rules file is present in this repository. Therefore actual deployed Firestore rules, provider enablement and account/security configuration have NOT been inspected. Do not infer that rules are secure or insecure without reading the deployed rules.

## 8. Backup, reset and testing observations

- Data Vault explicitly describes itself as a Habit Tracker report and says it does not include a full backup of other app sections.
- The current export generates an HTML report for a selected date range; no complete versioned export/import restore flow was found.
- Factory reset removes a known set of app-owned LocalStorage keys and resets the four cloud data areas. This path must be reviewed and tested only with disposable test data before any migration work.
- `npm test` exists in package scripts, but no test files were present in the repository tree.
- A READY Vercel deployment exists for the baseline commit; no fresh local build, browser test, mobile test, offline restart test, backup/restore test or performance profile was performed in this static audit.

## 9. Stage 0 open gates

1. Obtain and review the deployed Firestore security rules and confirm Firebase Auth providers/configuration.
2. Complete the screen-by-screen route, modal, feature-toggle and dependency map.
3. Establish reproducible build, bundle-size, runtime and representative Android/desktop baselines.
4. Run a controlled offline edit → close/reopen → reconnect test using disposable data.
5. Design a complete versioned export/restore schema and prove restoration on a clean test account before changing persistence.
6. Define migration and rollback rules for every persisted entity and legacy key.
7. Finalize screen-level navigation and feature disposition for user review.

**Implementation gate:** Do not begin broad refactoring, destructive migrations, account changes or production work until these gates are closed and the user has reviewed the completed Stage 0 findings.

## Firebase rules cross-check — 14 December 2026

The user supplied the following deployed-rules text from Firebase Console for project `realitytracker-3939393939`:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if request.time < timestamp.date(2026, 8, 3);
    }
  }
}
```

Verified against beta `src/App.tsx`:
- The app's Firebase `projectId` is exactly `realitytracker-3939393939`; project mismatch is ruled out.
- App data uses `artifacts/habit-tracker-pro-v1/users/{uid}/...`.
- Auth initialization uses an injected custom token when available and otherwise calls `signInAnonymously`; Firestore document ownership is keyed by `user.uid`.

Security assessment:
- The supplied rule grants global read/write access to every document until 3 August 2026, without authentication or ownership checks.
- As of 14 December 2026, its time condition is expired. If this exact ruleset is deployed, Firestore client reads/writes are denied now.
- This is a critical security/configuration issue. It is not safe to restore access by extending the date or deploying an untested broad rule.
- A UID-scoped ruleset is a candidate direction only; it has NOT been deployed or emulator-tested. Before changing rules, verify current deployed rules and Auth provider settings, test own-UID access, cross-UID denial, unauthenticated denial, queries and all app paths using disposable accounts.
- No Firebase rules, Auth settings, or user data were changed by this review.

Implementation handling:
- Proceed with app-side work that does not require changing Firebase rules or destructively migrating stored data.
- Keep cloud-sync acceptance explicitly BLOCKED until rules are securely validated and deployed with user approval. Do not describe cloud sync as working until verified.


## Implementation checkpoint — durable cloud outbox (14 December 2026)

The user authorized moving into implementation and asked to prioritize pace. A first non-destructive foundation change is now committed on beta:

- Commit `c1673078c4c09b4ab91ec3ccb0bd47c37e61d321`: pending Firestore patch queue is serialized to UID-specific LocalStorage before network writes; successful acknowledgement removes the stored queue; startup restores pending patches and online retry replays them.
- Commit `c8d15f46e7ebb29d11a86a0d4a7ac74d07622b34`: isolates the in-memory outbox by authenticated UID and prevents an in-flight write from one account persisting another account's queue.
- Outbox storage key pattern: `habit_os_cloud_outbox_v1_{uid}`.
- Existing app data keys and Firestore document schema were not migrated or deleted.

Verification status:
- Source edits are committed and fetched back for inspection.
- Vercel deployments for these commits were QUEUED at the last check; build result is not yet confirmed.
- No local TypeScript/build, browser, Android, offline-restart, or two-account runtime test has been run.
- Firestore cloud write acceptance remains BLOCKED pending secure rules validation. With the supplied expired rules deployed, writes should fail and remain queued locally.
- Potential remaining limitations: LocalStorage quota/unavailability can prevent outbox persistence; this is logged and does not imply guaranteed durability. Conflict semantics and multi-tab coordination remain to be tested.


## Backup validation checkpoint — 14 December 2026

The beta Data Vault now includes a non-destructive JSON backup inspection flow. It validates schema version 1 and required sections, rejects oversized files at the UI boundary (50 MB), and previews record counts. Validation logic is isolated in `src/backup.ts` with Jest tests in `src/backup.test.ts`. This does not restore or modify data. Restore remains blocked pending a safe cloud-conflict and rollback design. Runtime/build/Jest/device verification is still pending.
