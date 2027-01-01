# Second Brain • January 2027 build plan

**January 10 is the target for working features. January 11–14 are for verification, fixes and handoff.** Treat these dates as planning targets. Ship a reliable build even if the feature checklist has open items. Keep the open items visible.

## Start here • prompt for local Codex

Copy the block below into the current project session after saving this file under `docs/`.

```text
Read AGENTS.md, docs/SECOND-BRAIN-JAN10.md and the current entry in docs/LEARNING_PROGRESS.md. Check git status and the current branch. My local work may be ahead of GitHub. Preserve my Lesson 7 attempt and my Q&A.

First, update planning documentation only. Reconcile docs/PROJECT_PLAN.md, docs/CODEX_PROMPTS.md and docs/TEST_PLAN.md with this plan. Replace the old December 31 or January 4 release target. Keep historical lesson checks clearly labelled, link to this plan and archive conflicting instructions. Preserve other local edits and the existing mentor rules. Do not record a pass without evidence. Do not run old phase prompts.

Review Lesson 7 using DailyQuests.tsx, QuestForm.tsx and the relevant checks. If there is a blocker, explain the first one in plain English, show a tiny example unrelated to Quests, and stop for my attempt. Do not solve it. If Lesson 7 passes, give me a PR checklist and the next branch name. No Git writes, no installation and no native builds in this planning session.
```

## Work with one branch at a time

Keep `main` usable. Continue on the branch containing the actual work. Merge the foundation through a reviewed pull request after Lesson 7. Start each later branch from the updated main only after its prerequisite is merged. If a local feature branch already covers a row, reuse it. Do not create future branches in advance. The learner controls branch changes, commits, pushes, merges and tags.

Each date is an estimate. The branch name describes a deliverable, not a daily quota. Use small commits for the checkboxes inside a branch.

| Target | Branch | Demonstration |
| --- | --- | --- |
| Jan 2 | `chore/project-foundation` | Finish Lesson 7 on the existing branch. Add Walk, Read and another Walk. All remain in order. |
| Jan 3 | `feature/quest-actions` | One quest can change independently even when two have the same title. |
| Jan 4 | `feature/local-storage` | Close the app and reopen it offline. Quests and status survive. Restore a sample backup separately. |
| Jan 5 | `feature/goal-planning` | Trace a real quest back through a Mission and Objective to a Harada pillar. |
| Jan 6 | `feature/boards-calendar` | Move one card across status columns and schedule it in the week. Both views agree. |
| Jan 7 | `feature/daily-workflow` | Capture an idea, plan a day, check a habit and log a focus session. |
| Jan 8 | `feature/journal-vault` | Write a reflection, find the linked quest and verify the Markdown note and activity heatmap. |
| Jan 9 | `feature/reviews-learning` | Review the week, compare two ratings and revisit a learning question. |
| Jan 10 | `feature/desktop-integration` | Open the packaged app, navigate by keyboard, search, and opt into launch at login. Report gaps. |

## Full scope and acceptance checks

Use the checkboxes for verified behavior. For partial work, record exactly what is missing in the development log. A navigation link, static sample, TODO or button without a working action is still open.

### Foundation and quest actions

- [ ] Retain local assets, dashboard, collapsible dark sidebar and responsive layout at 1366×768. Allow Harada as the initial view and Today as a quick alternative.
- [ ] Lesson 7 accepts click or Enter, trims titles, rejects blanks, handles duplicate titles without warnings and resets the form. Sidebar collapse preserves the list. Before storage, leaving the page may reset it.
- [ ] Give each stored quest a stable identity once. Complete and reopen only the second Walk. Edit its title and priority, then archive or delete with a recovery or confirmation step.
- [ ] Provide priorities 1–4, distinct work dates and deadlines, subtasks, recurring tasks without duplicate occurrences and prerequisites that flag blocked work. Reject circular dependencies.

### Local storage and recovery

- [ ] Use versioned SQLite migrations, bound parameters and a small repository layer. Keep application data outside Git. Add storage for each new feature when it lands. Preserve earlier records across upgrades.
- [ ] Navigate away, reopen and restart the app. Recover IDs, titles, priorities, order, dates, links and status. Failed saves keep the draft. A failed load must never wipe records.
- [ ] Export a versioned backup. Validate before importing, back up before replacement and restore transactionally in a disposable profile. Test a broken backup without touching real data. Support dated automatic local backups and manual transfer between Windows and Arch.
- [ ] Include every supported record type in recovery tests. Document where Markdown lives, what the backup includes and how external vault files are recovered. Keep a separate data copy until a recovery drill succeeds.

### Direction and planning

- [ ] Edit and reopen the 9×9 Harada grid. Show a central goal, eight focus pillars and 64 supporting actions. Keep repeated pillar labels consistent. Click a pillar to see linked Objectives.
- [ ] Create, edit, put on hold and archive Objectives and Missions. Include target dates, success criteria, milestones, next actions and optional links. Preserve standalone tasks and prevent orphaned links.
- [ ] Connect one pillar → Objective → Mission → Quest. Show completed/total quest counts for the Mission, including zero tasks. Track Objective outcomes through milestones. Display active Missions on the dashboard.

### Boards and calendar

- [ ] Support compact cards, inline creation, a side-peek editor and status boards for Objectives, Missions and Quests. Persist cross-column status changes and within-column ordering. Provide keyboard controls.
- [ ] Daily Quests offers Board, List and Calendar over the same records. Include Not started, In progress and Done. No duplicated task between views.
- [ ] Weekly and monthly calendar views include unscheduled tasks. Drag a task to another date or adjust a timed block. Its deadline and priority stay unchanged. Test local midnight.

### Daily workflow

- [ ] Quick Capture stores incoming ideas. Convert an entry to a Quest, Mission, Objective or note without duplication. Today prioritizes scheduled tasks and displays active Missions.
- [ ] Yesterday's unfinished tasks can be rescheduled, returned to the backlog or cancelled explicitly. No automatic pile-up.
- [ ] Limit active habits to two. Preserve dated completion history and show consistency and streaks. Keep habit records separate from Quest completion counts.
- [ ] Focus mode starts, stops and records actual time against the selected Quest. Recover an interrupted session without double counting.

### Journal and knowledge

- [ ] Daily Markdown notes support morning planning, optional Scripture reflection, wins, lessons, tomorrow, free writing and optional mood or energy. Show completed quests and link entries to goals and tasks.
- [ ] Select a vault and index Markdown read-only first. Count unique journaling days on a heatmap. Test edits, renames, missing paths and external changes on a sample vault.
- [ ] Full vault integration includes controlled writes, live detection, conflict handling and recovery. Verify two-way behavior in a disposable vault before using personal files. Read-only access counts as partial.
- [ ] Search notes and planning records locally. Provide backlinks and a navigable graph of real links. A command palette supports search and quick creation via keyboard.
- [ ] Turn a learning note into a recall question, rate the attempt, calculate a next review date and show due items. Preserve the question's source link.

### Review and desktop release

- [ ] Generate editable weekly and monthly summaries from dated records. Show the first-of-month reminder until reviewed, with a snooze option. Reopening must not duplicate a review.
- [ ] Save 1–10 Wheel of Life ratings and compare two dates. Chart trends in quest completion, habit consistency, focus time and optional energy. Mark days with no data clearly.
- [ ] Build native Windows and Arch versions with bundled assets. Verify offline launch without Vite, opt-in startup at login, a single app instance and accessible settings. Test Windows and Arch separately.
- [ ] Measure real memory use on the 4 GB laptop with a packaged build. Record idle and working usage, startup behavior and usability at 1366×768. Avoid loading the graph, calendar and all notes on startup.

## Keep learning manageable

Use one focused 45–60 minute learner block. Start with a short explanation of one unfamiliar idea, then implement one behavior, run a focused check and describe what changed. An optional second block can cover supporting work or integration. If there is only one block, carry the next feature forward. Do not compensate with longer lessons.

**Learner owns** the current exercise, validation, callbacks, state changes and feature rules. **Codex may prepare** tests, migration scaffolding, configuration, layouts, boilerplate, comments and documentation. For a tight deadline, explicitly delegate one named supporting feature at a time. Require an explanation and a small change you can make independently. Preserve all learner TODOs unless you explicitly choose to delegate one.

## Reusable feature prompt

```text
Use the next unchecked behavior on my active branch in docs/SECOND-BRAIN-JAN10.md. Check existing code first. Give me one visible goal, one unfamiliar concept explained in plain English, one unrelated syntax example and a short acceptance test. Leave the meaningful logic to me. You may prepare minimal buildable scaffolding and targeted tests. Give me the file and first action, then stop. No automatic Git operations. Keep detailed syntax notes in docs/CODE_EXPLAINED.md, optional Q&A in exercises/qna.txt and milestone results in the existing progress log. If I explicitly delegate a named feature, implement only that scope, test it and explain the data flow.
```

## Checkpoints before the subscription ends

**January 5** — Estimate remaining work based on the last two completed sessions. If reliable storage is still open, continue it first. Move unfinished items forward without marking them complete. The first useful fallback is a saved Quest list with priorities, completion, reopening and recovery.

**January 10** — Record every feature as verified, partial or pending. List the branch, actual test evidence and next action. Prioritize data protection over new integrations. Keep the full checklist even when dates move.

| Date | Verification work | Evidence to keep |
| --- | --- | --- |
| Jan 11 | Regression and data recovery | Run existing lesson tests and build. Try duplicates, invalid drafts, errors, upgrades and backup restoration with test data. |
| Jan 12 | Desktop verification | Exercise packaged Windows and Arch builds offline. Record memory, navigation, local time and keyboard behavior. |
| Jan 13 | Repair and retest | Use a short fix branch per independent defect. Prioritize loss of data, failure to launch and broken core actions. |
| Jan 14 | Handoff | Document setup, dependency versions, storage paths, backup recovery, Git state, known issues, unresolved lessons and next steps. Save local instructions usable without AI. |

The subscription ending on January 15 is a planning constraint. Second Brain itself must run without Codex, cloud authentication or a network connection.
