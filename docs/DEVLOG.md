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

## 2027-01-02 — Foundation review

**Plan.** The [January 10 target](SECOND-BRAIN-JAN10.md) supersedes the January 4 MVP deadline. January 11–14 cover verification, optimization, documentation and release preparation before the subscription ends January 15. The previous plan and phase prompts are preserved in [the archive](archive/PROJECT_PLAN.md). Learning Mode remains the default.

**Git evidence.** The working tree started clean on `chore/project-foundation` at `d1699c3`. Local `main` at `e9bec9d` records [PR #1](https://github.com/Pawfuu/second-brain/pull/1) with `d1699c3` as its second parent. Both commits have identical file trees. The final branch check showed `feature/quest-actions` at the same tested commit, one merge commit behind `main`. The mentor changed documentation only and performed no Git writes.

**Lesson 7 verified.** The learner implemented the parent-owned list, creation callback and ordered rendering. The mentor checked the existing implementation without editing it.

| Check | Observed result |
| --- | --- |
| `npm run build` | TypeScript and Vite passed. Vite transformed 26 modules. |
| Firefox with the Vite development server | Click, Enter and click produced Walk (4), Read (2), Walk (1). Each submission reset both fields. The padded first title was trimmed. No React warnings or errors appeared. |
| Invalid drafts and navigation | Empty and spaces-only titles disabled submission. Forcing an invalid submit left the rows unchanged. Collapsing the sidebar preserved them. Leaving and returning showed the empty message. |
| Historical test sources | All eight Node tests read from `d7e78d2` passed against the current quest modules. The files are absent at `d1699c3`, so the three npm lesson commands remain unavailable as written. No files were restored. |

The title and index key works for this append-only list. Stable identities remain open for editing and reordering. No storage, native builds, packaged offline checks or hardware measurements were verified in this review.

### Documentation follow-up PR checklist

The foundation implementation already merged. Suggested separate commit `docs: align the January 10 plan and record Lesson 7 verification`. Suggested PR into `main` — **Update the January roadmap and verify the quest list**.

- [ ] Review only the planning, workflow, verification and archived documentation changes against `main`. Include both archive files.
- [ ] Reference PR #1 and the test evidence above. Keep the missing historical test files and in-memory limitation visible.
- [ ] Confirm only the Lesson 7 acceptance item is newly checked. Leave later features open.

## 2027-01-02 — Lesson 8 prepared

On `feature/quest-actions`, the mentor added the [lesson guide](CODE_EXPLAINED.md#lesson-8--complete-and-reopen-one-quest), disabled checkboxes, a placeholder `toggleQuest` and focused tests. The earlier planning example is preserved in the documentation archive. The learner owns ID creation, status updates and checkbox behavior.

`npm run build` passed. Running `node tests/quest-actions.test.mjs` against the unchanged-list placeholder passed the unknown-ID case and failed completion and reopening as expected. The feature remains pending.

## 2027-01-02 — Lesson 8 first review

The learner's helper passed all three tests in `node tests/quest-actions.test.mjs`. The mentor ran `npm run build`. TypeScript reported four errors, beginning with an unrecognized method name at `QuestForm.tsx:25`. Browser verification and Lesson 9 remain pending. The learner's code and tests were left intact.

## 2027-01-02 — Lesson 8 follow-up

The learner resolved the four TypeScript errors. The mentor verified all three helper tests and `npm run build` (26 modules). In Firefox, only the second of two identical Walk quests changed. Its status survived sidebar collapse and another submission. Tab and Space reopened it, and the first Walk toggled independently. No React warnings appeared. The current row key includes the title, which will change during renaming. No application code was changed during review.

## 2027-01-02 — Stable keys verified and Lesson 9 prepared

The learner removed the title from the React key. Only the stored ID determines the row's identity. All three toggle tests and the frontend build passed before and after scaffolding. Firefox verified independent completion and reopening, sidebar toggling, keyboard focus and the disabled editor without React warnings.

The mentor added a [draft editing guide](CODE_EXPLAINED.md#lesson-9--edit-a-quest), a hidden editor, disabled Edit buttons, an unchanged-list placeholder and four tests. The two checks for invalid and missing records pass on the starter. The two valid edit checks fail as expected. Saving and cancellation remain learner tasks.
