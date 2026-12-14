# Habit OS 2.0 — Coordinated Implementation Plan

**Status:** Planning baseline; implementation has not started  
**Target:** One coordinated implementation effort on beta `main`  
**Repository:** `coaderx39/the-test-subject`  
**Production:** `coaderx39/for-my-use` must remain untouched until approval.

## Working agreement

The user requests that implementation be executed as one coordinated, end-to-end effort because chat context is limited. Complete discovery and planning first, then implement the approved scope in a coherent delivery rather than stopping after every small feature.

“One go” does not mean one giant unreviewable commit or skipping tests. Use coherent internal commits/checkpoints, but maintain one continuous implementation plan and finish the integrated scope before requesting final beta acceptance.

Keep this document, the blueprint, testing checklist and handover current. If context is lost, read these files and continue from the recorded state without asking the user to repeat known decisions.

## Stage 0 — Pre-implementation gates

- [x] Confirm exact beta baseline commit and Vercel project/deployment mapping (baseline `a5b7a9e...`; beta project `prateektest39`; latest deployment READY).
- [x] Inventory source-visible LocalStorage keys and Firestore collection/document paths; entity-level schema inventory and private-data validation remain open.
- [ ] Map every screen, route, modal, workspace and feature-toggle dependency.
- [ ] Inspect deployed Firebase security rules and authentication/account-switch behaviour (rules are not in the repository; deployed rules remain unverified).
- [ ] Establish fresh build, bundle-size, runtime and representative-device baselines (latest Vercel deployment is READY, but this is not a fresh local/device test).
- [x] Record current browser/device acceptance status honestly (NOT TESTED in this static audit).
- [ ] Design and validate a complete export/restore format before any data migration.
- [ ] Create a migration/rollback strategy for every changed persisted structure.
- [ ] Confirm the final screen/navigation blueprint and feature disposition.

**Gate:** No implementation of destructive migrations or broad restructuring until the data inventory and rollback plan are documented.

## Stage 1 — Foundation and data integrity

### 1.1 Persistence and offline
- [ ] Design durable local storage and versioned data schema.
- [ ] Persist pending sync operations across reload and browser restart.
- [ ] Add idempotent operation IDs, retry/backoff and observable sync state.
- [ ] Define conflict rules for profile, tracker, schedule, study, focus, rewards and conversations.
- [ ] Prevent stale remote snapshots from replacing newer local records.
- [ ] Verify account switching cannot expose another user's cached data.
- [ ] Add app-shell caching and service-worker update lifecycle.
- [ ] Verify core flows after first load while offline.

### 1.2 Backup, restore and reset
- [ ] Inventory every supported data entity and legacy key.
- [ ] Define versioned, validated backup schema and metadata.
- [ ] Export all supported user-owned data, not only the Habit Tracker ledger.
- [ ] Restore into a clean disposable account/device and verify counts/relationships.
- [ ] Handle malformed, older-version, partial and oversized backups safely.
- [ ] Scope reset to app-owned data and report partial cloud failures accurately.
- [ ] Never run destructive reset against a real user account during testing.

### 1.3 Security and reliability
- [ ] Review Firestore rules and user UID boundaries.
- [ ] Review API key/provider configuration and remove secrets from URLs/logs.
- [ ] Validate data at storage and import boundaries.
- [ ] Move side effects out of React state updater functions.
- [ ] Ensure timers, reward claims and notifications are idempotent.
- [ ] Add targeted unit/integration tests for critical domain logic.

## Stage 2 — Product architecture and experience

### 2.1 App structure
- [ ] Introduce typed domain models and validation.
- [ ] Separate data repositories/sync services from presentation components.
- [ ] Extract shared app shell, navigation and reusable UI primitives.
- [ ] Split major screens into maintainable feature boundaries.
- [ ] Preserve existing routes and persisted data through transition.
- [ ] Avoid a framework/build-system migration unless justified by measured evidence.

### 2.2 Navigation and Today
- [ ] Implement the agreed top-level navigation: Today, Plan, Focus, Learn, Insights, Companion.
- [ ] Design mobile bottom navigation and desktop navigation.
- [ ] Ensure every nested view has a clear back path and active state.
- [ ] Build a calm Today dashboard with priorities, habits, upcoming schedule, due learning and focus action.
- [ ] Provide useful empty states and avoid duplicate cards/metrics.

### 2.3 Pillar integration
- [ ] Plan: integrate goals, routines, My Schedule and Active Plan.
- [ ] Execute: unify habits, tasks and daily actions.
- [ ] Focus: preserve Focus Chamber modes, timer controls, history and integrations.
- [ ] Learn: integrate Second Brain topics, chapters, revision, notes and knowledge retrieval.
- [ ] Reflect: consolidate analytics, calendar, history and weekly review.
- [ ] Recover: retain optional, calm urge-management and sustainable routine support.
- [ ] Grow: keep meaningful optional progress/reward features without making core actions depend on points.
- [ ] Reconcile feature toggles with new navigation and dependency requirements.

### 2.4 Design system
- [ ] Establish theme-aware design tokens and reusable primitives.
- [ ] Align every existing theme with readable surface/foreground colour families.
- [ ] Improve responsive hierarchy, touch targets, focus states and empty/loading/error states.
- [ ] Respect reduced motion and remove nonessential decorative effects.
- [ ] Verify mobile portrait/landscape and desktop layouts.

## Stage 3 — Shared AI Companion

- [ ] Create one AI provider boundary instead of separate duplicated request logic.
- [ ] Audit current Gemini key handling before changing provider configuration.
- [ ] Decide secure server-side proxy versus explicit user-managed provider keys.
- [ ] Add user-controlled context selection and clear privacy explanation.
- [ ] Connect planning, habits, focus, learning and reflection through scoped retrieval.
- [ ] Use deterministic app calculations for counts, dates, streaks and totals.
- [ ] Clearly distinguish retrieved facts, calculations and generated suggestions.
- [ ] Preserve My Krishna as an optional Gita-inspired reflection mode with clear source attribution.
- [ ] Add offline, invalid-key, quota, timeout and provider-error states.
- [ ] Test prompt injection in user notes and treat retrieved notes as untrusted content.

## Stage 4 — Integrated acceptance and stabilization

- [ ] Run clean install and production build.
- [ ] Run type checks and automated tests.
- [ ] Execute the complete TESTING_CHECKLIST.md.
- [ ] Test representative Android/mobile and desktop browsers.
- [ ] Test offline edit → close/reopen → reconnect → cloud confirmation → second device.
- [ ] Test backup → clean restore → compare all supported entities.
- [ ] Test timers and rewards for duplicate side effects.
- [ ] Test account switching, signed-out state, denied permissions and partial failures.
- [ ] Test themes, reduced motion, accessibility and every navigation/back path.
- [ ] Profile performance on a representative mobile device.
- [ ] Fix all critical/high data integrity, security and navigation defects.
- [ ] Update handover with exact commit IDs, deployment IDs and PASS/FAIL/NOT TESTED results.

## Stage 5 — Beta acceptance and live transfer

- [ ] Deploy the complete beta commit to the correct Vercel beta project.
- [ ] Verify the deployment is READY and serves the exact intended commit.
- [ ] User tests beta and explicitly approves.
- [ ] Create a production rollback point and compare beta against live.
- [ ] Transfer only accepted changes to `coaderx39/for-my-use`.
- [ ] Preserve production secrets/configuration and environment-specific settings.
- [ ] Verify production deployment and smoke-test critical workflows.
- [ ] Record final production commit and deployment identifiers.

## Risk register

| Risk | Mitigation |
|---|---|
| Offline edits lost before reconnect | Durable outbox; reload/restart test |
| Cloud snapshot overwrites local edits | Versioned conflict rules; stale-snapshot tests |
| Backup incomplete or unrestorable | Entity inventory; clean-account restore test |
| Timer/reward double execution | Move side effects outside state updaters; idempotency |
| API key exposure | Provider security review; no keys in URLs/logs |
| Refactor breaks old data | Compatibility adapter, migration test and rollback |
| Context window loss | Maintain these docs and handover after each checkpoint |
| Beta/live divergence | Explicit repo boundary and commit/deployment comparison |

## Current status

- [x] Product direction and principles documented.
- [x] Existing module disposition proposed.
- [x] Six-pillar product model documented.
- [x] One-go implementation agreement documented.
- [ ] Detailed persisted-data and Firestore schema inventory.
- [ ] Firebase rules and provider-secret review.
- [ ] Screen-by-screen navigation/wireframe specification.
- [ ] Migration/rollback design approved.
- [ ] Implementation start gate passed.

**Do not begin broad implementation until the unchecked Stage 0 items are completed and the user has had a chance to review the blueprint.**


## Stage 0 discovery checkpoint — 14 December 2026

Static technical findings are recorded in `STAGE_0_TECHNICAL_DISCOVERY.md`.

Verified:
- Beta baseline is `a5b7a9e0ea659b794d8df18f394eecbd05bef7f2`.
- Vercel project `prateektest39` is connected to beta repository `coaderx39/the-test-subject`; latest deployment for the baseline is READY.
- Main app is a large React/TypeScript Create React App codebase with most functionality in `src/App.tsx` (523,778 bytes).
- Source-visible LocalStorage keys and four Firestore data areas are inventoried.
- Current Data Vault export is a Habit Tracker HTML report, not a full backup.
- The offline retry queue is in-memory; a reload before acknowledgement can discard the queued retry record.
- No service worker, explicit persistent Firestore cache setup, Firebase rules file or test files were found in the repository.
- AI provider keys are part of the locally stored profile and are included in the profile's Firestore sync.
- Latest Vercel deployment being READY does not establish mobile/offline/runtime acceptance.

Still open:
- Deployed Firestore rules/Auth configuration review.
- Complete screen/feature dependency map.
- Fresh build, bundle and runtime/device baselines.
- Reproducible offline restart test.
- Versioned complete backup/restore design and clean-account validation.
- Migration/rollback plan and final screen-level design review.

No app source code or user data was changed in this checkpoint. Broad implementation remains blocked until Stage 0 is complete and the user has reviewed the findings.


## Firebase rules confirmation — 14 December 2026

The beta app's configured Firebase project matches the project ID supplied with the rules (`realitytracker-3939393939`). The app uses authenticated UID-scoped paths and falls back to anonymous Firebase sign-in. The supplied global rule expired on 3 August 2026 and, if deployed as shown, now denies client access. It previously allowed unrestricted global access before expiry. Do not extend the date or deploy a replacement without emulator validation and explicit user approval.

App implementation may proceed on non-destructive work, but cloud-sync acceptance and any persistence migration remain blocked pending a tested, approved security-rules change. See `STAGE_0_TECHNICAL_DISCOVERY.md` for the full assessment.


## Implementation progress — first foundation slice

The user explicitly asked to begin implementation and prioritize pace. The first beta-only code slice is committed:

- `c1673078c4c09b4ab91ec3ccb0bd47c37e61d321` — persist pending Firestore patches to a UID-specific LocalStorage outbox before attempting network writes; restore and retry after reload/online.
- `c8d15f46e7ebb29d11a86a0d4a7ac74d07622b34` — isolate in-memory queue ownership by authenticated UID and guard against cross-account queue serialization.

This is an incremental, non-destructive foundation change. No existing stored data schema was migrated and no data was deleted.

Verification gate: source was fetched back and inspected; Vercel builds for both commits were still QUEUED at last check. Local build/type-check and device tests are NOT YET RUN. Firestore cloud acceptance remains blocked by the expired rules supplied by the user; do not treat the local outbox as proof of cloud sync.

Next implementation slices: complete versioned full-data backup/restore design and tests; improve sync observability/retry semantics; then app shell/navigation and pillar integration. Keep all work on beta only.


### Additional foundation slice — portable full backup export

- Commit `4d241ccceb038168ab18f2936394df8b7889306b` adds a versioned JSON backup export in Data Vault containing profile settings/progression, habit tracker history, Second Brain data, My Krishna conversations, focus-session history and local notification-dispatch state.
- Commit `6aa4147d472cd72d40370e19e7c35ab003cdd883` ensures the Gemini provider key is explicitly removed from the portable profile object; backup metadata tells the user to re-enter the key after a future restore.
- The existing date-filtered HTML/text reports remain available.
- Restore/import is NOT implemented yet. Do not imply that exported backups can already be restored.
- Backup download has not yet been runtime-tested or round-trip validated. It must be tested before being treated as a release-grade backup system.


### Security slice — keep AI provider key device-local

- Commit `2bb43ff742bb839e2785ca546d0f8d864b38b4ed` removes `geminiKey` from future profile patches sent to Firestore and ignores any cloud-hydrated `geminiKey` field. The key remains in the user's local profile so browser-side AI calls can continue.
- This prevents new writes of the provider key through the normal profile update path. It does NOT delete any old copy already stored in Firestore; cleanup must be separately planned and executed only after secure rules are validated and approved.
- Backup export also excludes the provider key.
- Test required: local key survives profile cloud snapshot merge, profile updates do not write key, missing key state behaves safely, and AI still works on-device. NOT YET TESTED.


- Follow-up commit `b9f10f50bb802e4766a84b1594cf35b3c5c4963c` also excludes `geminiKey` when creating a previously missing cloud profile document, closing the initial-profile creation path that otherwise could have uploaded it.


## Backup safety checkpoint — 14 December 2026

- Added `src/backup.ts` with strict validation for the current `habit-os-backup` format (schema version 1), app identity, export timestamp, required data sections, and unsafe/excessively complex object keys.
- Added Jest coverage in `src/backup.test.ts` for valid backups, wrong format, unsupported versions, incomplete data, invalid focus history and invalid timestamps.
- Data Vault now has a non-destructive **Check an existing backup** flow. It accepts JSON files up to 50 MB, validates the structure, and displays a small content preview. It does not import, overwrite or upload anything.
- Restore remains intentionally disabled. The app's cloud rules are not yet safely validated, and a restore must not race with cloud snapshots or replace an account's data without a verified rollback path.
- Verification status: code was committed and fetched through GitHub. Automated Jest tests, TypeScript build, browser file-picker flow and Android PWA flow are NOT YET RUN. A Vercel READY deployment is still required and does not replace those tests.


## CI verification improvement — 14 December 2026

- The first GitHub Pages build after adding the backup inspector failed with TypeScript 4.4 diagnostic TS2339 on the discriminated validation result. Fixed by using an explicit `result.valid === false` check in `src/App.tsx` (commit `e63bd5383c8794f2347584240ee38fcf3922e23b`).
- The GitHub Actions workflow was updated to Node 22 (Firebase dependencies require Node 20+), deterministic `npm ci`, and a Jest test step before the production build (commit `bbdfc975232da6afce1f1f661fc6d3ffe5bddf76`).
- Workflow run `49306990147` for the CI update was observed pending at the last check. Do not mark tests/build as passing until the run completes successfully.
- Earlier failure was in the prior commit's build step; no production/live repository was touched. Vercel beta deployment status remains independently checked and must be READY before presenting a preview as usable.


## Coordinated delivery status — 14 December 2026 (supersedes older pending CI notes)

The user has explicitly reaffirmed that Habit OS 2.0 must be completed as one coordinated implementation delivery, not exposed as a sequence of tiny user-facing tasks. Continue the full approved beta scope in one continuous effort, using internal commits/checkpoints only as needed for safety. Do not stop after isolated slices or ask the user to re-approve obvious implementation steps.

Latest verified CI/deployment:
- Fix commit: `79a8d403efd951218ced16d23e555b8906ca808b` excludes Jest test files from the production TypeScript compilation.
- GitHub Actions run `49307474322`: Jest test step SUCCESS; production build step SUCCESS; Pages artifact upload SUCCESS. GitHub Pages deploy job was still in progress at the last check.
- Vercel beta deployment `dpl_HyFB8Da9mP32vNryL9LpvFYeCDsK` is READY and serves exact commit `79a8d403efd951218ced16d23e555b8906ca808b`.
- Preview URL: https://prateektest39-lsc4x1pio-coaderx39-1950.vercel.app
- This verifies automated tests/build and Vercel deployment only. It does not verify Android PWA interaction, offline restart, cloud sync, backup restore or accessibility/performance on physical devices.

Implementation remains incomplete. Existing work includes durable local outbox groundwork, full JSON backup export, backup validator/inspector and provider-key write filtering. Restore is not implemented. Full architecture/navigation/pillar integration and comprehensive acceptance remain outstanding.

Hard safety gates:
- User-provided Firestore rules for Firebase project `realitytracker-3939393939` had an expired date condition and previously allowed global access. Do not deploy replacement rules, change Auth settings, or run destructive cloud cleanup without explicit user approval and emulator-tested UID isolation.
- Until rules are validated and approved, do not claim cloud sync works and do not implement a restore path that can race Firestore snapshots or outbox replay. Continue safe local/non-destructive implementation.
- Never touch production repository `coaderx39/for-my-use` until user has tested the completed beta and explicitly approves transfer.
- Physical Android and desktop acceptance must be marked NOT TESTED until actually performed.
