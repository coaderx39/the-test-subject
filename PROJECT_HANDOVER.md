# Apex Mind OS — Project Handover & Completion Plan

Last reviewed: 2026-12-12
Active development/testing repository: coaderx39/the-test-subject
Active testing deployment: prateektest39
Production repository (do not modify during beta work): coaderx39/for-my-use

## Current verified baseline

- Beta branch: main
- Beta baseline commit before this handover document: 42503509ceacbf364a4c7b8166d27f186dc60a95
- Beta deployment reported READY on Vercel and user is actively testing prateektest39.
- Production main was observed at 3440d330e451efdc98f505a686118a8cc92435e8.
- No functional source-code changes were made during the initial audit.
- User reports no current issues while testing prateektest39.
- A successful deployment is not proof that every feature has passed real-world regression testing.

## Product scope

Apex Mind OS is a student-focused personal productivity system. Major workspaces and feature areas include:
- Habit OS: habit tracker, Focus Chamber, Analytics, Active Plan, Battle Arena, RPG progression, Reward Shop, settings and Data Vault.
- Second Brain: study topics, chapter/pace tracking, history, wisdom, vault and Urge Interceptor.
- My Krishna: devotional/reflection workspace and conversations.
- Shared platform foundations: local persistence, Firebase/Firestore cloud sync, notifications, themes, responsive layouts and AI Coach/review features.

## Work already visible in beta source (static review, not end-to-end certification)

- Cloud writes are locally applied first, queued, and sent as field patches with merge semantics.
- Pending cloud patches are merged into incoming Firestore snapshots to reduce overwriting of local changes awaiting acknowledgement.
- Cloud sync failure shows a single gentle session warning and retains local changes. Automatic retry after connectivity restoration has not yet been verified; this is a priority test.
- Focus Chamber UI/state exists, including timer modes and session entry points. User's prior requested flip-clock redesign and responsive behaviour are represented in the source, but all interactions still need regression testing.
- Battle Arena is separated into src/BattleArena.tsx and includes Momentum Run, Full Clear and Consistency Circuit.
- Dispatcher includes Today, Upcoming, Past Due and Completed views.
- AI Coach / weekly review and reporting code exists; completeness and reliability of generated analysis still need validation.
- Analytics includes historical task snapshots and related consistency/perfect-day calculations.
- Reward Shop, RPG progression, Second Brain, My Krishna, Settings and Vault routes/components exist in the application.
- src/App.tsx remains a large monolithic file. Avoid broad refactoring during stabilisation.

## Three-phase completion plan

### Phase 1 — Stabilisation and acceptance audit
1. Confirm beta deployment and build status.
2. Test sign-in/offline fallback, local persistence, cloud hydration, cloud write queue, reconnect behaviour and multi-device consistency.
3. Regression-test Focus Chamber: start/pause/resume/reset, timer entry, Pomodoro gating, skip/reward, settings, stats/history, portrait and landscape.
4. Test Habit Tracker, historical records, task snapshots, streaks, Analytics and Active Plan.
5. Test AI Coach and weekly review using realistic data; validate formatting, factual grounding and empty/error states.
6. Test Battle Arena reward eligibility/once-per-day behaviour, Dispatcher date filters, Reward Shop, RPG, Second Brain, My Krishna, Settings and Data Vault.
7. Check mobile/desktop responsiveness, navigation, notifications and console/build errors.
8. Record each result as PASS, FAIL or NOT TESTED. Do not claim untested modules are complete.

### Phase 2 — Finish and polish confirmed gaps
- Fix only confirmed defects or clearly incomplete behaviour.
- Prioritise data integrity, cloud sync/retry, persistence, duplicate rewards, date/time correctness and broken user flows.
- Improve AI Coach only where testing reveals missing or unreliable behaviour.
- Improve performance/accessibility/responsive polish where measurable.
- Avoid redesigning working areas without a clear reason.
- Keep changes scoped and test after each coherent batch.

### Phase 3 — Final beta acceptance and production release
- Run the full regression checklist again.
- Confirm clean build and deployment.
- Ask user to approve beta.
- Only after explicit approval, prepare and transfer the accepted beta changes to production repo coaderx39/for-my-use.
- Verify production deployment and retain a rollback point.

## Working rules

- Beta first: work only in coaderx39/the-test-subject on main unless a separate branch is explicitly agreed.
- Do not modify coaderx39/for-my-use (production) until the user explicitly approves release.
- Do not change unrelated features to fix a narrow issue.
- Do not infer that a feature works just because its component or route exists.
- Before any code change, state the intended scope and files. After changes, report commit SHA, deployment status and what the user should test.
- If a new chat is started, read this file first and continue from the latest checklist state and latest beta commit. Ask the user only for any test results that are not recorded here.

## Current phase status (user-confirmed — 12 December 2026)

- **Phase 1 — Stabilisation and data safety: COMPLETE.** The user confirms Phase 1 was successfully completed in the preceding chat.
- **Phase 2 — AI intelligence: COMPLETE.** The user confirms app-data retrieval, exact calculations, question understanding, and conversational improvements were completed in the preceding chat.
- **Active phase: Phase 3 — User experience.** Scope: vocabulary and terminology, navigation, Second Brain, Battle Arena, Focus Chamber, and consistent design.
- Continue all Phase 3 work in `coaderx39/the-test-subject` (beta) only.
- Do not modify production repository `coaderx39/for-my-use` until all phases are complete and the user explicitly approves transfer.

## Phase 3 working plan

1. **Vocabulary & clarity:** unify labels, action names, helper text, empty states, and instructions. Prefer clear student-friendly wording; avoid unnecessary military/technical jargon and inconsistent naming.
2. **Navigation:** review workspace switching, desktop navigation, mobile bottom navigation, back paths, active states, and feature-toggle interactions. Keep navigation predictable and avoid duplicate destinations.
3. **Second Brain:** improve the study workflow hierarchy across Mission, Queue, History, Wisdom, Vault/notes, and Urge tools; improve scanability, adding/reordering topics, and empty states without changing study scheduling or stored data logic unless a confirmed UX defect requires it.
4. **Battle Arena:** align its visual language and responsive layout with the rest of the app; make mission progress, eligibility, claimed rewards, and next actions easy to understand. Preserve reward calculations and claim protection.
5. **Focus Chamber:** refine the timer setup, start/pause/skip controls, mode clarity, stats/history, settings access, and portrait/landscape behaviour. Preserve timer/reward logic and previously accepted flip-clock behaviour.
6. **Design consistency:** create/reuse consistent spacing, typography, card hierarchy, buttons, badges, borders, focus states, and responsive patterns across these areas and the theme engine.
7. **Acceptance:** test desktop and mobile layouts, all navigation paths, feature toggles, theme switching, empty/populated states, and regression of existing data/actions. Record PASS / FAIL / NOT TESTED.

## Phase 3 baseline observations (static review)

- The beta app currently uses a large `src/App.tsx` (about 9,300 lines); Battle Arena is a separate `src/BattleArena.tsx` component.
- The app has a theme engine with many themes; consistency must work across themes rather than only the default.
- Navigation uses separate workspace modes and different bottom navigation sets for Habit OS and Second Brain. Labels currently mix shorthand (e.g. HUB, ARENA, SHOP, STATS, MISSION, QUEUE, DUMP, URGE) and longer names elsewhere.
- Second Brain queue/history/wisdom/vault and urge screens are implemented within `src/App.tsx`, not separate files.
- Focus Chamber is also embedded in `src/App.tsx`; its timer and multiple views are in the same large component.
- Battle Arena is a separate component with its own visual treatment; alignment with the app-wide theme system needs review.
- These are static source observations, not yet browser-tested conclusions.

## Working rules

- Beta first: work only in `coaderx39/the-test-subject` on `main` unless a separate branch is explicitly agreed.
- Do not modify `coaderx39/for-my-use` (production) until the user explicitly approves release.
- Preserve working features, business logic, user data, and previous accepted redesign decisions.
- Avoid broad refactoring of `src/App.tsx`; prefer contained UI-only edits and separate component styling where safe.
- Do not claim a feature works just because its component or route exists.
- After each coherent batch, report commit SHA, deployment status, and the simple user-facing areas to check.

## Phase 3 implementation update — 12 December 2026

Phase 3 implementation has been carried out in the beta repository through commit `faf0149aedc9e44a9193209ec1b82bd0d65f215b`.

Completed source changes:
- Habit OS and Second Brain mobile navigation labels clarified; accessible names and active-page semantics added.
- Level Map navigation label changed to **Calendar** to distinguish it from the separate Battle Arena feature.
- Second Brain study queue/category controls improved for keyboard use; user-entered topic and note text no longer receives forced uppercase styling.
- Second Brain empty states and note-search/capture prompts rewritten in plain language; Urge support copy made calmer and more direct.
- Battle Arena hero and supporting panels now use the active app theme; mission layout, progress/status labels, and readable text sizing improved.
- Focus Chamber dialog semantics, selected-mode/range states, and icon-button accessible names improved.
- Shared responsive CSS adds clearer keyboard focus, reduced-motion handling, and landscape viewport refinements.

Preservation:
- No study scheduling/revision calculation, reward amount/eligibility, timer/reward logic, profile data, or saved records were intentionally changed.
- Production repository `coaderx39/for-my-use` remains untouched.

Verification status:
- Static source checks confirm the intended UI/accessibility changes are present.
- Vercel staging deployment for source commit `faf0149aedc9e44a9193209ec1b82bd0d65f215b` is READY: `https://prateektest39-ong990jxr-coaderx39-1950.vercel.app` (deployment `dpl_ALEhtd8n8e5bvqiLUUx9G2XUa6Zu`).
- Vercel reported **Compiled successfully** and **Build Completed**.
- GitHub Actions run `48980915997` remains in progress at dependency installation; Vercel's own production build has already passed.
- Browser/device interaction testing is not yet complete. The Phase 3 implementation is complete in source, while final visual/interaction acceptance remains pending desktop/mobile checks.

## Phase 4 implementation update — 12 December 2026

Phase 4 implementation changes are committed to beta `main`:
- `ec9ac7efec5d8a009448af4a38cce93cc0b97538` — main Phase 4 feature and UX improvements.
- `3d8ff53b474a024d74c15c340442ffb42724f391` — Settings, theme and My Krishna reliability improvements.

Completed:
- Second Brain: aligned the Move to Study Queue checkmark and button sizing with the adjacent Focus action.
- Level Map renamed **Progress Calendar** throughout user-facing labels; calendar action renamed **Go to Today**.
- Dispatcher renamed **My Schedule**. Notification copy now accurately states that browser alerts work while the app is open; no background Web Push capability is claimed.
- Schedule event creation, filters and event history remain on the existing data model.
- RPG: rank/XP progress control is keyboard accessible.
- Reward Shop: purchased item expiry begins at the actual purchase time instead of midnight at the start of the day.
- Oracle: searches the selected Wisdom or saved-notes collection, gives clear empty-state responses, limits prompt context, treats notes as reference material, and avoids guessing when notes lack an answer.
- My Krishna: avoids repeated sends while a response is pending, sends only the latest 24 messages as AI context while retaining full saved conversation history, and uses clearer connection-error copy and accessible input labels.
- Settings renamed from Command Center; Feature Control Center renamed Manage Features; feature filters and theme selection expose their selected state.
- Data Vault validates reversed date ranges and labels the download as an HTML report; its page continues to clearly state that it is a Habit Tracker report, not a complete app backup.

Preservation:
- No database schema migration or record deletion was introduced.
- Existing schedule, rank, XP, stars, reward inventory, Krishna conversation history, settings and theme data formats remain intact.
- Production repository `coaderx39/for-my-use` remains untouched.

Verification:
- Static source checks confirm the above changes are present.
- GitHub Actions run `48982347841` is still in progress at dependency installation; its build step has not started yet.
- Vercel Git integration produced a READY beta-project deployment for the first Phase 4 source batch `ec9ac7e...`: `https://prateektest39-8bvgdevwv-coaderx39-1950.vercel.app`. This deployment does not include the follow-up Settings/My Krishna changes in `3d8ff53...`.
- A fresh deployment for `3d8ff53...` could not be created because the Vercel deployment API reached the team's daily limit (HTTP 402, retry after 24 hours).
- GitHub Actions run `48982448058` is currently in progress at dependency installation for the handover update commit; the build step has not started.
- Therefore Phase 4 source implementation is complete, but final build/deployment and interactive acceptance remain pending. Do not describe Phase 4 as fully tested or release-ready until the latest source builds and the updated preview is checked.

## Current stopping point

- Phase 1 and Phase 2 remain user-confirmed complete.
- Phase 3 source implementation is complete through `faf0149...`; previous staging build succeeded, and user reported the app is working well.
- Phase 4 source implementation is complete through `3d8ff53b474a024d74c15c340442ffb42724f391`; the first batch `ec9ac7e...` has a READY beta-project deployment, while the latest Settings/My Krishna batch still needs its own build and preview due Vercel's daily deployment API limit.
- Next: finish CI/build verification, obtain the Phase 4 staging preview when deployment quota resets, and complete final Phase 5 regression/mobile/data-safety/performance checks. Production remains untouched.
- Last known Phase 3 staging preview: `https://prateektest39-ong990jxr-coaderx39-1950.vercel.app`.


## Habit OS 2.0 product blueprint — 14 December 2026

The user approved moving from the initial product audit to the blueprint. The following planning documents have been committed to beta `main`:

- `HABIT_OS_2_BLUEPRINT.md` — product promise, principles, six pillars, proposed navigation, disposition of existing features, AI Companion requirements, offline/data architecture, security, design and release definition.
- `IMPLEMENTATION_PLAN.md` — one coordinated implementation agreement, Stage 0 gates, foundation, product/UX, AI, acceptance and live-transfer workstreams.
- `TESTING_CHECKLIST.md` — explicit PASS / FAIL / NOT TESTED acceptance checklist.

Documentation commits:
- Blueprint: `f18430d0f763178b4decb0bf6399b535e3ca3f9a`
- Implementation plan: `338150d7f6a466cb63f941edc46c82a8d67d58b8`
- Testing checklist: `922f7decf279a996d3324c758ff03d53c4e24c4f`

Product direction:
- Six pillars: Plan, Execute, Learn, Reflect, Recover and Grow.
- AI Companion is a shared intelligence layer across the pillars.
- Recommended feature dispositions are documented in the blueprint. Merging a feature means preserving its data and useful capability; it does not authorize deleting records.
- No feature expansion for its own sake. Reliability, integration, simplicity and data trust take priority.

Implementation agreement:
- User requests one coordinated end-to-end implementation effort due to limited chat context. Do not turn it into many fragmented feature-by-feature cycles.
- Internal commits/checkpoints and tests remain appropriate; “one go” does not mean one unsafe giant commit or skipping verification.
- Work only in `coaderx39/the-test-subject` beta until completion and explicit user approval.
- Do not modify `coaderx39/for-my-use` production during planning or implementation.
- Keep these documents and this handover updated so a new chat can resume without repeating discovery.

Current gate:
- Product blueprint and implementation/test plans are documented.
- Implementation has NOT started.
- Stage 0 remains open: verify exact beta baseline/deployment mapping; inventory persisted entities, LocalStorage keys and Firestore collections; inspect Firebase security rules and AI key handling; map every screen and dependency; establish performance/build baselines; define backup, migration and rollback; finalize screen-level navigation.
- Do not begin broad code changes or destructive migration until Stage 0 is complete and the user has reviewed the blueprint.


## Habit OS 2.0 — Stage 0 technical discovery checkpoint (14 December 2026)

- Technical findings are recorded in `STAGE_0_TECHNICAL_DISCOVERY.md`.
- Baseline inspected: beta `main` at `a5b7a9e0ea659b794d8df18f394eecbd05bef7f2`.
- Vercel beta project `prateektest39` is confirmed connected to `coaderx39/the-test-subject`; latest baseline deployment is READY.
- Main app source is centralized in `src/App.tsx` (523,778 bytes); `src/BattleArena.tsx` is the only major extracted feature screen.
- Source-visible LocalStorage keys: `apex_profile_v5`, `apex_brain_v5`, `apex_krishna_v5`, `apex_tracker_v5`, `apex_focus_sessions_v1`, `apex_notifications_dispatched_v1`, and legacy `apexMindData_Final_V4`.
- Firestore paths: `artifacts/habit-tracker-pro-v1/users/{uid}/tracker_data/{date}`, `rpg_profile/data`, `second_brain/data`, and `my_krishna/data`.
- Important source-derived risk: pending cloud patches are held only in an in-memory ref. A failed write followed by app reload may lose its retry record even though local state remains saved.
- PWA manifest exists, but no service worker or service-worker registration was found. Remote Google Fonts and Tailwind CDN dependencies remain.
- Data Vault exports only a Habit Tracker HTML report; no complete versioned backup/restore flow was found.
- AI provider key is stored in local profile state and included in profile Firestore synchronization.
- No Firebase rules/config files or automated test files were found in the repository tree. Deployed Firestore rules and Auth provider configuration are NOT YET VERIFIED.
- The latest Vercel deployment being READY is recorded as deployment/build status only. No fresh local build, runtime, Android, desktop, offline-restart or restore test has been performed in this audit.
- No app source code, Firebase data or live repository was changed.

Next gates: obtain deployed Firestore rules/Auth configuration; finish route/feature dependency map; establish fresh build/device baselines; reproduce offline restart behaviour using disposable data; design and validate full backup/restore; document migration/rollback; then present the completed Stage 0 for user review. Implementation has NOT started.


## Firebase rules cross-check — 14 December 2026

- Verified beta `src/App.tsx` Firebase project ID matches the user's rules project: `realitytracker-3939393939`.
- App Firestore paths are scoped under `artifacts/habit-tracker-pro-v1/users/{uid}/...`; auth uses an injected token or anonymous sign-in.
- User-supplied rules globally allowed reads/writes only until 2026-08-03. On 2026-12-14 this condition is expired; if deployed as shown, cloud client access is denied. The earlier period was globally unrestricted.
- No rules or Auth settings were changed. Do not extend the date or deploy candidate rules without Emulator/Rules Playground validation and explicit user approval.
- User has now asked to prioritize implementation. Proceed with safe, non-destructive app work, but treat cloud sync and persistence migration as gated until rules are safely validated.


## Habit OS 2.0 implementation started — 14 December 2026

The user explicitly directed us to stop waiting and begin implementation quickly. Beta-only source work has started.

First foundation commits:
- `c1673078c4c09b4ab91ec3ccb0bd47c37e61d321`: persist pending cloud patches in a UID-specific LocalStorage outbox before network attempts; restore the queue on app startup and retry on reconnect.
- `c8d15f46e7ebb29d11a86a0d4a7ac74d07622b34`: isolate the in-memory outbox by authenticated UID and prevent cross-account queue persistence.

Current state:
- Both commits are on beta `main`; no production/live repository was touched.
- Existing data keys and Firestore schema were not migrated/deleted.
- Vercel deployments for these commits were QUEUED at last check, not yet confirmed READY.
- No local build/type-check, Android/desktop runtime test, offline-restart test or two-account test has yet passed.
- Firestore cloud writes remain gated by the expired rules provided by the user. No Firebase rules or Auth settings have been changed.

Continue the coordinated implementation without asking the user to repeat decisions. Keep this handover updated with exact commits, build status, tests and unresolved risks.


### Additional implementation checkpoint — full backup export

- `4d241ccceb038168ab18f2936394df8b7889306b`: added a versioned JSON backup download to Data Vault for profile, tracker history, Second Brain, My Krishna conversations, focus-session history and notification-dispatch state.
- `6aa4147d472cd72d40370e19e7c35ab003cdd883`: explicitly strips the Gemini provider key from the backup and includes a privacy note.
- Existing date-range HTML/text exports are preserved.
- Restore/import is not yet implemented; backup download has not yet been runtime-tested or validated by a restore round trip.


### Security checkpoint — AI provider credential handling

- `2bb43ff742bb839e2785ca546d0f8d864b38b4ed` now filters `geminiKey` out of profile Firestore updates and ignores a cloud-hydrated key when applying the profile snapshot. The key remains device-local for existing browser-side AI requests.
- This stops new normal-path cloud writes but does not remove an already stored key from Firestore. No data cleanup or Firestore rules change was performed.
- Must test profile hydration, local key persistence and AI behaviour. NOT YET TESTED.


- Follow-up `b9f10f50bb802e4766a84b1594cf35b3c5c4963c` closes the initial profile creation path as well: first-time Firestore profile creation now omits `geminiKey`.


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


## One-go delivery reaffirmed — 14 December 2026

The user has explicitly restated: complete the whole implementation phase in one coordinated effort because the chat context window is limited. Do not fragment the work into many tiny user-facing increments or stop after planning/status updates. Continue the integrated beta implementation through completion, automated verification, deployment and documentation. Internal commits are acceptable for safe checkpoints, but the user should receive one coherent delivery report.

Latest verified state:
- Beta fix commit: `79a8d403efd951218ced16d23e555b8906ca808b`.
- GitHub Actions run `49307474322`: Test and Build steps SUCCESS; Pages artifact upload SUCCESS; deploy job was still in progress at last observation.
- Vercel beta deployment `dpl_HyFB8Da9mP32vNryL9LpvFYeCDsK`: READY for exact commit `79a8d403efd951218ced16d23e555b8906ca808b`.
- Preview: https://prateektest39-lsc4x1pio-coaderx39-1950.vercel.app
- Automated CI and Vercel readiness are not substitutes for Android/desktop, offline, cloud, restore or accessibility acceptance.

Still incomplete: full restore implementation and round-trip validation; comprehensive offline/conflict semantics; app shell/navigation and six-pillar integration; shared AI Companion architecture/privacy controls; full regression and physical-device acceptance. Do not report these as complete.

Safety boundaries remain: no Firebase rules/Auth changes or destructive cloud cleanup without explicit approval; no restore that races live Firestore snapshots/outbox; no production repository changes before beta acceptance and explicit transfer approval. Keep all active implementation in `coaderx39/the-test-subject`.
