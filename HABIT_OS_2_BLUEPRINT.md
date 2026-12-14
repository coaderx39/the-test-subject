# Habit OS 2.0 — Product Blueprint

**Status:** Proposed blueprint for implementation planning  
**Repository:** `coaderx39/the-test-subject` (beta only)  
**Production repository:** `coaderx39/for-my-use` — do not modify during this project  
**Product direction:** One connected personal operating system, with special care for students while remaining useful to everyone.

## 1. Product promise

Habit OS should help a person decide what matters, take the next useful action, learn from experience, and make steady progress without feeling overwhelmed.

The product should feel like one coherent system—not a collection of unrelated tools. It should be calm, premium, mobile-first, installable as a PWA, useful on desktop, dependable offline, and respectful of user data.

## 2. Product principles

1. **Integration before expansion:** connect existing capabilities before adding new modules.
2. **Reliability before novelty:** data integrity, offline behaviour, recovery and predictable navigation outrank decorative features.
3. **Clarity before density:** every screen should make its purpose and next action obvious.
4. **Optional complexity:** advanced tools and gamification must not obstruct the core experience.
5. **AI with context and consent:** AI should use only relevant app information, explain uncertainty, and never invent user progress.
6. **Preserve user trust:** no destructive migration, reset, or feature removal without backups, compatibility checks and a clear recovery path.
7. **One system, multiple devices:** local-first usability and reliable cloud synchronization must complement one another.
8. **Accessible by default:** keyboard, screen-reader, reduced-motion, contrast and responsive behaviour are part of quality.

## 3. Six connected pillars

### Plan
Goals, priorities, routines, calendar and scheduled commitments. The user should be able to turn an intention into a realistic next action.

### Execute
Daily habits, tasks, focus sessions and progress on planned work. This is the main action-taking area.

### Learn
Study topics, chapters, revision queue, notes and knowledge capture. Study workflows should connect to planning and focus without forcing users to maintain duplicate records.

### Reflect
History, analytics, weekly reviews, journaling/reflection and meaningful patterns. Insights must be grounded in saved data and clearly distinguish facts from suggestions.

### Recover
Breaks, sustainable routines, focus recovery and urge-management support. This pillar should encourage balanced behaviour, not guilt, streak anxiety or punitive language.

### Grow
Long-term goals, personal development, optional rewards and values-based reflection. Progress should be meaningful rather than a constant game.

**AI Companion** is a shared intelligence layer across all six pillars, not a seventh disconnected destination.

## 4. Proposed navigation and information architecture

Use a small number of stable top-level destinations. Exact labels and layout are to be finalized during screen design, but the recommended structure is:

- **Today:** daily overview, today's priorities, habit check-ins, upcoming commitment and a clear next action.
- **Plan:** goals, routines, schedule and active plans.
- **Focus:** Focus Chamber, session controls and focus history.
- **Learn:** Second Brain, topics, revision queue, notes and knowledge history.
- **Insights:** analytics, calendar/history, weekly reflection and progress.
- **Companion:** one shared AI entry point with contextual modes.

Settings, Data & Privacy, appearance, notifications, feature preferences and account controls should live in a predictable profile/settings area—not compete with primary daily navigation.

On narrow screens use a restrained bottom navigation with no overcrowded labels; on desktop use a stable sidebar or equivalent. Every nested screen must have an obvious back path and preserve the user's place when appropriate.

## 5. Existing feature disposition

This is the recommended product disposition. “Merge” means consolidate the user experience while preserving underlying records and useful capability. It does not authorize deleting data.

| Existing capability | Decision | Intended destination / treatment |
|---|---|---|
| Habit Tracker | KEEP + REDESIGN | Core Execute workflow; retain historical task snapshots and completion semantics. |
| Active Plan | MERGE | Plan; show current commitments and their progress without a separate competing mental model. |
| My Schedule / Dispatcher | MERGE | Plan and Today; retain event categories, reminders and history. |
| Focus Chamber | KEEP + REDESIGN | Focus; preserve timer modes, session history and existing reward/study integrations. |
| Second Brain study topics | KEEP + SIMPLIFY | Learn; make topic → chapter → revision flow easy to understand. |
| Study Queue / Revision | KEEP + INTEGRATE | Learn; connect due revision to Today and Focus. |
| Notes / thought capture / Vault | MERGE | Learn; one clear capture and retrieval model with safe search and organization. |
| Wisdom / Oracle | MERGE | Companion + Learn; answers grounded in selected saved knowledge, with clear source/uncertainty cues. |
| Analytics / Progress Calendar | MERGE | Insights; combine overlapping progress views while retaining useful historical detail. |
| AI Coach / weekly review | MERGE | Shared AI Companion; retain weekly review as a structured workflow. |
| My Krishna | KEEP AS OPTIONAL MODE, REFRAME | A clearly labeled Gita-inspired reflection mode within Companion; never required for core productivity. |
| Urge Interceptor | KEEP AS OPTIONAL SUPPORT | Recover; calm, non-judgmental, user-controlled support. |
| Battle Arena | OPTIONAL / SIMPLIFY | Grow; retain solo challenges only if they reinforce real behaviour and do not create duplicate reward paths. |
| RPG ranks / XP | OPTIONAL / SIMPLIFY | Grow; reduce prominence and avoid making core actions dependent on points. |
| Reward Shop / Star Wallet | OPTIONAL / REVIEW | Grow; retain only if rewards are understandable, fair and reliably persisted. |
| Themes | KEEP + POLISH | Settings; consistent colour families, contrast and component tokens across every theme. |
| Notifications | KEEP + SIMPLIFY | Relevant reminders and status only; avoid repetitive sync noise and misleading background-delivery claims. |
| Manage Features | KEEP, SIMPLIFY | Settings; understandable toggles, dependency warnings and safe defaults. |
| Data Vault | REBUILD AS DATA & PRIVACY | Real export, restore, account-data controls and transparent reset workflow. |

### Feature removal rule

No module, record type, or database collection is to be deleted simply because its screen is merged or hidden. First inventory its data, references, dependencies and migration requirements. Preserve backward compatibility or provide a tested migration and rollback.

## 6. Today screen experience

The Today screen should answer, at a glance:

1. What matters today?
2. What is the next useful action?
3. What commitments are coming up?
4. What habits or learning items need attention?
5. How can I start a focus session?

Recommended hierarchy:
- A calm greeting and date.
- A concise “today's focus” / priority area.
- A short list of actionable priorities.
- Habit check-ins that do not require navigating away.
- Upcoming schedule item, when one exists.
- Due revision / learning prompt, when relevant.
- A clear Start Focus action.
- A small progress summary, not a wall of charts, badges or motivational cards.

Empty states should teach the next step without making the screen feel broken. The dashboard must remain useful even when the user has configured very little.

## 7. AI Companion requirements

The Companion should be one shared interface with context-aware capabilities:

- Planning support: break a goal into realistic steps.
- Daily support: help choose a next action using today's plan and constraints.
- Learning support: explain, quiz, summarize or help organize user-provided learning material.
- Reflection: summarize trends from actual saved records.
- Weekly review: describe wins, friction and practical adjustments.
- Knowledge retrieval: answer from selected saved notes/topics and identify when the answer is not present.
- Optional Gita-inspired reflection mode using clearly attributed source material.

### AI trust and privacy requirements

- Never fabricate habit counts, study progress, dates, schedules or user history.
- Separate retrieved facts from generated suggestions.
- Show the user what context is being used and allow them to exclude it.
- Avoid sending the entire profile or unrelated private notes by default.
- Do not expose API keys in URLs, logs, analytics or error messages.
- Review the current browser-side Gemini key design before expanding AI. Prefer a secure server-side proxy or an explicitly user-managed provider configuration with clear risk disclosure; never silently migrate or transmit existing keys.
- Provide graceful behaviour for offline, quota, invalid-key and provider failures.
- AI output must remain advisory; the user controls plans and saved changes.

## 8. Data, sync and offline architecture

### Target behaviour

- Local reads and core actions should work without a network connection after the app has been loaded and its data is available.
- Local changes must be durably persisted before the UI reports them as saved.
- A persistent outbox must survive refresh, tab closure and device restart.
- Sync operations need stable IDs, idempotency and explicit conflict rules.
- Incoming remote snapshots must not overwrite newer local edits.
- Users should be able to see sync state without repetitive warning notifications.
- Authentication, multi-device merge and account switching must be tested.

### Proposed technical direction

Introduce a small data-access layer that separates UI components from storage details:
- Local database (IndexedDB or an equivalent durable browser store) for structured app data and pending operations.
- Firestore as the authenticated cloud synchronization layer.
- A versioned outbox with retry/backoff and idempotent operation identifiers.
- Per-record updated-at / revision metadata and documented merge rules.
- A migration adapter for existing LocalStorage and Firestore documents.
- A service worker and installable asset strategy for app-shell availability offline.

Do not replace the existing persistence model until an inventory, migration plan, export backup, compatibility tests and rollback path exist. Do not assume all current data can be safely merged with simple “last write wins”.

## 9. Architecture and code quality

The existing app is a React 18 + TypeScript project using react-scripts 5, Firebase 12 and Lucide icons. The main UI and much of its logic live in a very large `src/App.tsx`; Battle Arena is already separated.

Refactor incrementally around stable boundaries:
- App shell and route/workspace navigation.
- Feature screens and reusable UI components.
- Domain types and validation.
- Data repositories and sync engine.
- AI provider/client boundary.
- Theme tokens and design primitives.
- Notifications and platform services.

Avoid a risky wholesale rewrite or framework migration in this upgrade. Keep the current build pipeline unless measured evidence justifies a change. Add type-safe domain models and tests around high-risk logic first.

## 10. Design system and interaction quality

- Premium, minimal, calm visual language.
- Mobile-first PWA with excellent desktop layouts.
- Consistent spacing, typography, card hierarchy, buttons, inputs, dialogs and empty states.
- Theme-aware colour tokens; avoid harsh opposing colours in themed surfaces.
- Motion should communicate state, not decorate everything; respect reduced-motion preferences.
- Strong contrast, clear focus indicators, accessible labels and touch targets.
- Avoid excessive gradients, glows, floating animations, badges and gamification.
- Loading, empty, error, offline and success states should be designed—not improvised.

## 11. Security, privacy and safety

- Audit Firebase security rules and ensure user records are scoped to the authenticated UID.
- Review all client-side secrets and provider keys.
- Validate and sanitize user-controlled data at export and rendering boundaries.
- Make data export and account reset explicit, scoped and recoverable.
- Avoid broad origin storage clearing.
- Do not log private notes, prompts, tokens or personal records.
- Test permission-denied, signed-out, account-switch and partial-failure cases.
- Destructive actions require confirmation, clear consequences and a verified completion result.

## 12. Performance and quality targets

Set measurable baselines before optimizing:
- Production build succeeds with no new TypeScript or lint errors.
- No uncaught runtime errors through primary flows.
- No duplicate reward, timer-completion or sync operations.
- Core navigation and check-ins remain responsive on mid-range Android devices.
- Large histories are paginated or efficiently queried.
- Avoid unnecessary rerenders and repeated AI/network requests.
- PWA installability, update behaviour and offline app-shell loading are verified.
- Run Lighthouse or equivalent profiling on representative mobile and desktop viewports; record actual results rather than inventing targets.

## 13. Explicit non-goals

- No feature-count race or novelty features without a demonstrated user problem.
- No social feed, public leaderboard, PvP or matchmaking as part of this upgrade.
- No forced gamification or streak-pressure mechanics.
- No wholesale rewrite just to modernize the stack.
- No production repository changes during beta implementation.
- No data deletion or schema-breaking migration without a tested backup and rollback.

## 14. Release definition

Habit OS 2.0 is ready for production only when:
1. The complete beta implementation is committed and documented.
2. Clean production build and deployment are confirmed for the exact accepted commit.
3. Core workflows pass on Android/mobile and desktop.
4. Offline edits survive reload and sync correctly after reconnect.
5. Backup can be restored into a clean test account without losing supported data.
6. Reward and timer operations are exactly-once under retry and React StrictMode.
7. AI privacy, failure and data-grounding checks pass.
8. No critical accessibility, security or data-integrity issue remains.
9. The user has tested and explicitly approved the beta.
10. A production rollback point is recorded before transfer.

**Final release rule:** beta first; production only after explicit user approval.
