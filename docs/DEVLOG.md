# Development log

## 2026-12-26 to 2026-12-27 · Phase 0 — Project foundation

The learner had already started Vite and launched the native template. The initial native compile took about 12 minutes. The documentation move and Rust lockfile were pending before this work.

### AI-assisted changes

- Updated `package.json`, `package-lock.json` and `vite.config.ts` for Tailwind v4. Kept the existing Tauri port, watcher and React settings.
- Replaced the generated welcome form, links and three starter logos. Updated `index.html`, `src/main.tsx`, `src/App.tsx` and `src/App.css`. Added the Dashboard, Sidebar, Icon, menu data and two local SVGs.
- Updated README, teaching instructions, architecture, setup, walkthrough and test plan. Created the learning progress record and a separate lesson with TODOs and tests.
- No changes to native files, no new storage or productivity logic, no staging or commits.

### Verification

| Check | Result |
| --- | --- |
| `npm install -D tailwindcss@4 @tailwindcss/vite@4` | Installed both at 4.3.5. npm added 16 packages including transitive dependencies. |
| `npm ls --depth=0` | Direct dependencies resolved. No previous application test script was present. |
| `npm run build` | Passed, including with the unfinished lesson. Vite transformed 21 modules. |
| TypeScript check of `tsconfig.node.json` | Passed separately with emission disabled. |
| Temporary headless Firefox checks of the production build | Passed at 1366×768, 800×600 and 560×460 after tightening short-window spacing. Checked all pages in both sidebar modes, Tab and Enter, selection, overflow and local resources. |
| `npm run test:lesson1` | Expected 0/3 on the empty object. A separate lesson type check reported TS2739 for the missing fields. |
| `git diff --check` | Passed for tracked changes. |
| `npm run tauri dev` and native release build | Left for manual testing. No Rust compilation during Phase 0 work. |

### Limitations and learning

Browser checks do not verify WebView2 or WebKitGTK, offline installation or memory use. Navigation resets on reload. Only Dashboard has welcome content.

React components, props, state and event handlers were introduced through scaffolding. Learner implementation is pending. The next step is Chapter 1, Lesson 1 in `exercises/chapter-1/quest.ts`.

## 2026-12-27 · Chapter 1, Lesson 1 review

The learner filled in the three properties in `quest.ts`. The mentor ran `npm run test:lesson1` and verified that all three tests and the strict TypeScript check passed. The learner explained the difference between numeric and quoted values in `exercises/qna.txt`. Lesson 1 is complete.

## 2026-12-27 · Quest priority exercise

The mentor updated the review workflow in `AGENTS.md` and added a starter and tests outside the app. The starter passes the type check. As expected, `npm run test:lesson2` stops at priority 1 because the placeholder returns `false`. The learner will implement the rule.

## 2026-12-27 · Priority review and quest draft exercise

The learner implemented the whole-number and range checks. Lessons 1 and 2 passed their tests and type checks. The mentor added a Lesson 3 starter that imports the learner's priority function and tests that use the Lesson 1 object. The starter type-checks separately. Its placeholder rejects every draft, so two of four tests fail as expected. The application is unchanged.

## 2026-12-27 · Lesson 3 verified and Daily Quests started

**Learner implementation.** The draft check rejects blank titles and reuses the priority rule. All four Lesson 3 tests passed.

**Mentor integration.** Moved the three modules into `src/features/quests/` and updated imports and test commands. Kept the learner's conditions and test assertions. Renamed `isWhitespaceOrEmpty` to `hasTitle` because it is true when text remains. Derived `QuestDraft` from `Quest` to keep field types in one place.

**Lesson 4 scaffolding.** Updated the learning workflow in `AGENTS.md`. Connected the Daily Quests page and added a styled form preview. The learner will replace two preview areas with labeled controls. Submission remains disabled.

**Checks.** All eight tests and all three type checks passed before and after the move. The frontend build passed. Headless Firefox verified navigation, disabled submission, local resources and horizontal fit in both sidebar modes at 1366×768, 800×600 and 560×460. Native builds were outside this frontend check.

## 2026-12-30 · Quest form review and Lesson 5

The learner added a text input, four priority options and two correctly associated labels. Firefox checks passed for label clicks, typing, clearing, keyboard focus, all four priorities, disabled submission and a narrow window in both sidebar modes.

The mentor added three TODOs and a static status message in `QuestForm.tsx`. React state, change handlers and connecting the learner's existing draft validator are the learner's next tasks. The frontend build passed before and after scaffolding.

## 2026-12-30 · Live validation review and Lesson 6

The learner implemented controlled fields, converted priority to a number and reused the draft validator. Firefox confirmed the live status for blank, spaces-only, valid and cleared titles, all four priorities and disabled submission. The mentor added the latest quest placeholder and three submission TODOs. The frontend build passed before and after scaffolding.

## 2026-12-30 · Submission review and Lesson 7

The learner implemented submission and the latest quest preview. Firefox verified click and Enter submissions, trimming, resets and preservation of the last result after invalid input. The mentor added the `QuestFormProps` type, a styled list container and TODOs for the learner. The frontend build passed before and after scaffolding.

## 2027-01-01 · Lesson 7 teaching update

The learner requested explanations before assignments. The mentor updated the teaching rules and added unrelated examples, syntax walkthroughs and checks to the [Lesson 7 guide](CODE_EXPLAINED.md#lesson-7--keep-a-list-of-quests). Lesson 7 remains in progress. This documentation update leaves the application and the learner's TODOs unchanged.
