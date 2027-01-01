# Learning progress

**Current work — [Lesson 7 study guide](CODE_EXPLAINED.md#lesson-7--keep-a-list-of-quests).** Start with the explanation and examples, then continue your existing work. Written answers belong in `exercises/qna.txt`. See [AGENTS.md](../AGENTS.md) for the teaching workflow.

## 2026-12-27 · Phase 0

**Reported by the learner** — npm dependencies installed, Vite and React working, and the original Tauri template compiled and launched. These are environment checks.

**AI-assisted scaffolding** — Tailwind v4 setup, React sidebar, dashboard, styling, local artwork, documentation and lesson tests. The examples introduce components, props, state, callbacks, conditional rendering, list keys, typed page names and the webview.

**At the end of Phase 0** — No learner submission had been reviewed yet.

## Chapter 1 — TypeScript fundamentals

### Lesson 1 — Creating a quest object

**2026-12-27 · Complete.** All three tests and the strict TypeScript check passed with `npm run test:lesson1`.

The mentor provided the `Quest` type and tests. The learner's [quest object](../src/features/quests/quest.ts) uses the required property names, text for `title` and `status`, and a number for `priority`.

In [the written answers](../exercises/qna.txt), the learner recognized that a type describes properties and that quotes make `"2"` a string. The mentor clarified what `const` declares and why `number` also accepts decimals.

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

**In progress.** Keep every submitted quest while Daily Quests is open. Your current attempt remains yours to finish. The mentor provided the callback type, list container and teaching examples.

1. [How the form talks to the page](CODE_EXPLAINED.md#part-a--how-can-the-form-tell-the-page-what-happened) covers function arguments, props and callbacks.
2. [How the page keeps and displays a list](CODE_EXPLAINED.md#part-b--how-does-one-value-become-a-list-of-rows) covers arrays and rendering, with comparisons to loops and if/else.
3. [Follow a submission through both files](CODE_EXPLAINED.md#how-a-quest-moves-through-the-app), then continue the [implementation tasks](CODE_EXPLAINED.md#practical-tasks).

When ready, use the [verification commands](CODE_EXPLAINED.md#verification-commands) and [Lesson 7 checks](TEST_PLAN.md#lesson-7).
