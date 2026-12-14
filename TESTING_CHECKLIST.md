# Habit OS 2.0 — Testing and Acceptance Checklist

Use only disposable test accounts for destructive or migration testing. Record each test as **PASS**, **FAIL**, or **NOT TESTED**, with device/browser, beta commit, date and notes. A successful build or deployment is not proof of functional correctness.

## A. Build and deployment
- [ ] Clean dependency install succeeds.
- [ ] Production build succeeds for the exact tested commit.
- [ ] No new TypeScript/build errors.
- [ ] Beta Vercel deployment is READY and commit parity is confirmed.
- [ ] Browser console has no critical runtime errors on primary flows.

## B. Authentication and account isolation
- [ ] Sign in and sign out.
- [ ] Reload while signed in.
- [ ] Switch accounts on the same browser.
- [ ] Confirm cached data from the previous account is not visible.
- [ ] Permission-denied and expired-session behaviour is clear.
- [ ] User data is scoped to the authenticated account.

## C. Offline and synchronization
- [ ] Load app online, then go offline.
- [ ] Create/edit/delete a habit record offline.
- [ ] Edit a plan, schedule item, study item and note offline.
- [ ] Confirm local changes are durably saved before showing success.
- [ ] Close/reopen browser while still offline; verify pending edits remain.
- [ ] Reconnect; verify queued changes sync without duplicate records.
- [ ] Confirm stale remote snapshots do not overwrite newer local edits.
- [ ] Verify sync state is understandable and not excessively noisy.
- [ ] Verify two-device updates and conflict handling.
- [ ] Test intermittent connection, timeout and permission failure.

## D. Habit tracking and planning
- [ ] Create, rename, reorder and archive habits.
- [ ] Complete/uncomplete today's habits.
- [ ] Edit historical records.
- [ ] Change today's habit list and verify old task snapshots remain accurate.
- [ ] Validate streaks, totals, percentages and date boundaries.
- [ ] Create/edit/complete goals, routines and plans.
- [ ] Create/edit/delete schedule events and verify filters/history.
- [ ] Check timezone and daylight-saving/date-only behaviour where applicable.

## E. Focus Chamber
- [ ] Start, pause, resume and reset each timer mode.
- [ ] Verify custom timer setup and editable values.
- [ ] Verify Pomodoro only starts through its intended Start action.
- [ ] Test skip behaviour before and after starting.
- [ ] Test app backgrounding, reload and device sleep.
- [ ] Verify completion history and linked study minutes.
- [ ] Verify rewards are granted exactly once.
- [ ] Test under React StrictMode and repeated rapid interactions.
- [ ] Test portrait, landscape and reduced-motion settings.

## F. Learning / Second Brain
- [ ] Create/edit/archive topics and chapters.
- [ ] Add, reorder and complete revision items.
- [ ] Verify revision dates and progress calculations.
- [ ] Capture, search, edit and delete notes.
- [ ] Test empty states and malformed/long user content.
- [ ] Verify knowledge retrieval uses only selected/authorized content.
- [ ] Confirm notes are treated as untrusted reference material by AI.

## G. Insights and reflection
- [ ] Verify analytics against known test records.
- [ ] Verify calendar/history navigation and date filters.
- [ ] Verify weekly review calculations against deterministic source data.
- [ ] Empty and partial-history states are clear.
- [ ] AI-generated commentary does not invent facts or counts.

## H. Rewards and optional features
- [ ] Verify mission eligibility and once-only claims.
- [ ] Reload after a reward claim; claimed state remains.
- [ ] Retry after network failure; no duplicate XP/stars.
- [ ] Verify reward shop purchases, expiry and inventory.
- [ ] Verify optional feature toggles and dependency warnings.
- [ ] Confirm disabling a feature does not delete its saved data.
- [ ] Confirm core productivity remains usable with gamification disabled.

## I. AI Companion
- [ ] Valid provider configuration.
- [ ] Missing/invalid key.
- [ ] Quota/rate-limit response.
- [ ] Offline and timeout response.
- [ ] Context selection and exclusion controls.
- [ ] Correct deterministic calculations from app data.
- [ ] Clear distinction between retrieved facts and suggestions.
- [ ] No unrelated private context sent by default.
- [ ] No secrets in URL, logs, error messages or client-visible diagnostics.
- [ ] My Krishna/Gita reflection mode is optional and sources are clearly attributed.

## J. Data export, restore and reset
- [ ] Export includes all documented supported entities.
- [ ] Export format is versioned and validates before restore.
- [ ] Restore into a clean disposable account.
- [ ] Compare record counts, relationships, timestamps and settings.
- [ ] Test malformed, unsupported and older backup versions.
- [ ] Test partial restore failure and recovery.
- [ ] Reset only app-owned data.
- [ ] Reset reports partial cloud failure honestly.
- [ ] Never use a real account for destructive reset testing.

## K. UX, accessibility and PWA
- [ ] Android mobile portrait.
- [ ] Android mobile landscape.
- [ ] Desktop narrow and wide viewport.
- [ ] Install prompt, app name, icon and standalone launch.
- [ ] Offline app-shell load after a prior successful visit.
- [ ] Service-worker update does not strand stale app assets.
- [ ] Every nested screen has a working back path.
- [ ] Keyboard navigation and visible focus indicators.
- [ ] Screen-reader labels and dialog semantics.
- [ ] Reduced-motion preference.
- [ ] Contrast and theme consistency across all themes.
- [ ] Touch target sizing and readable text.

## L. Final release gate
- [ ] No critical/high security or data-integrity defects.
- [ ] All core flows PASS.
- [ ] All destructive flows tested only with disposable accounts.
- [ ] Exact beta commit and deployment verified.
- [ ] User has tested and explicitly approved beta.
- [ ] Production rollback point recorded.
- [ ] Live transfer explicitly authorized.
- [ ] Production deployment and smoke tests verified.
