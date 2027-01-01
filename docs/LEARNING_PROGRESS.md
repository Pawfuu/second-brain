# Learning progress

**January 2027.** Follow the [January 10 plan](SECOND-BRAIN-JAN10.md) and [branch schedule](PROJECT_PLAN.md). Reserve January 11–14 for verification, optimization, documentation and release preparation before the subscription ends January 15.

**Learning Mode** is the default. Assume beginner knowledge of modern JavaScript, TypeScript and React even after a successful implementation. Explain one or two unfamiliar ideas using unrelated examples and output before applying them to the project. **Assisted Mode** covers only an explicitly delegated supporting feature. Record the mentor's contribution separately from the learner's work. See [AGENTS.md](../AGENTS.md).

**Current lesson — [Lesson 9, edit a quest](CODE_EXPLAINED.md#lesson-9--edit-a-quest).** Work on `feature/quest-actions` in Learning Mode. Start with the [edit helper](../src/features/quests/quest.ts#L31).

## 2026-12-27 · Phase 0

**Reported by the learner** — npm dependencies installed, Vite and React working, and the original Tauri template compiled and launched. These are environment checks.

**AI-assisted scaffolding** — Tailwind v4 setup, React sidebar, dashboard, styling, local artwork, documentation and lesson tests. The examples introduce components, props, state, callbacks, conditional rendering, list keys, typed page names and the webview.

**At the end of Phase 0** — No learner submission had been reviewed yet.

## Chapter 1 — TypeScript fundamentals

### Lesson 1 — Creating a quest object

**2026-12-27 · Complete.** All three tests and the strict TypeScript check passed with `npm run test:lesson1`.

The mentor provided the `Quest` type and tests. The learner's [quest object](../src/features/quests/quest.ts) uses the required property names, text for `title` and `status`, and a number for `priority`.

In the written answers recorded at the time in `exercises/qna.txt`, the learner recognized that a type describes properties and that quotes make `"2"` a string. The mentor clarified what `const` declares and why `number` also accepts decimals.

### Lesson 2 — Validate a quest priority

**2026-12-27 · Complete.** The learner combined `Number.isInteger` with inclusive bounds using `&&` in [priority.ts](../src/features/quests/priority.ts). All 11 inputs and the strict TypeScript check passed.

### Lesson 3 — Check a quest before creation

**2026-12-27 · Complete.** The learner used `trim().length` to reject blank titles and called `isValidPriority` in [canCreateQuest](../src/features/quests/quest-draft.ts). All four tests and the strict type check passed.

## Daily Quests

### Lesson 4 — Quest Creation Form

**2026-12-30 · Complete.** The learner built the title input and four priority options, used the example title as a placeholder and connected both labels with matching `htmlFor` and `id` values. The mentor verified the form in Firefox.

### Lesson 5 — React state and draft validation

**2026-12-30 · Complete.** The learner used `useState` and `onChange` to control both fields, converted the selected priority to a number and derived `isReady` with `canCreateQuest`. The live message passed the [Lesson 5 checks](TEST_PLAN.md#lesson-5).

### Lesson 6 — Submit a quest

**2026-12-30 · Complete.** The learner handled submission, guarded invalid drafts, built a trimmed quest with `not_started` status, reset the fields and displayed the latest result. Both submission methods passed the [Lesson 6 checks](TEST_PLAN.md#lesson-6).

### Lesson 7 — Keep a list of quests

**2027-01-02 · Complete.** The learner kept the list in `DailyQuests`, passed a callback into `QuestForm`, appended each valid quest to a new array and rendered the rows in order. The mentor provided the callback type, list container, teaching examples and verification. The list lasts only while the page stays open.

1. [How the form talks to the page](CODE_EXPLAINED.md#part-a--how-can-the-form-tell-the-page-what-happened) covers function arguments, props and callbacks.
2. [How the page keeps and displays a list](CODE_EXPLAINED.md#part-b--how-does-one-value-become-a-list-of-rows) covers arrays and rendering, with comparisons to loops and if/else.
3. [Follow a submission through both files](CODE_EXPLAINED.md#how-a-quest-moves-through-the-app) to revisit the completed [implementation tasks](CODE_EXPLAINED.md#practical-tasks).

To repeat verification, use the [commands](CODE_EXPLAINED.md#verification-commands) and [Lesson 7 checks](TEST_PLAN.md#lesson-7).

### Lesson 8 — Complete and reopen one quest

**2027-01-02 · Complete.** The learner fixed the four TypeScript errors, assigned IDs at creation and connected the checkboxes. The learner removed the title from the React row key, so a rename keeps the same identity. All three helper tests, the [frontend build](CODE_EXPLAINED.md#what-npm-run-build-does) and the [browser checks](TEST_PLAN.md#lesson-8) passed.

### Lesson 9 — Edit a quest

**2027-01-02 · Ready for the learner.** The mentor prepared an editor layout, a helper stub and four tests. The learner will edit one quest by ID, keep draft changes separate until Save and preserve the latest completion status. Read the [examples and tasks](CODE_EXPLAINED.md#lesson-9--edit-a-quest), then use the [Lesson 9 checks](TEST_PLAN.md#lesson-9).
