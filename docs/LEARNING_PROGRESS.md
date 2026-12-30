# Learning progress

**Current work — [Lesson 7](#lesson-7--keep-a-list-of-quests).** Build features in the app, usually in groups of two or three tasks. The learner runs local checks and requests review when ready. Written answers stay in [qna.txt](../exercises/qna.txt). See [AGENTS.md](../AGENTS.md) for responsibilities.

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

**Ready for the learner.** Keep every submitted quest while Daily Quests is open. The mentor provided the callback type and a styled list container. The Lesson 6 preview still works.

1. In [DailyQuests.tsx](../src/pages/DailyQuests.tsx), start with an empty array of [Quest](../src/features/quests/quest.ts) objects in state. Write a handler that appends one quest to a new array, preserving earlier entries.
2. Pass the handler as `onCreate`. In [QuestForm.tsx](../src/features/quests/QuestForm.tsx), accept `QuestFormProps` and send the existing quest object to that callback once per valid submission. Keep validation and reset behavior.
3. In the page, use `map` for one keyed list item per title and priority, in creation order. Show an empty message before the first submission. Retire the form's latest-quest preview and its state together so the list is the only record of submitted quests.

Run `npm run dev` and try the [Lesson 7 checks](TEST_PLAN.md#lesson-7).
