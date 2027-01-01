# Second Brain — January 2027 project plan

**Target January 10 for feature completion.** This replaces the January 4 MVP deadline and the earlier December 31 plan. January 4 is now a storage checkpoint. Reserve January 11–14 for verification, optimization, documentation and release preparation. The AI subscription ends January 15. Keep setup, recovery and continuation instructions available offline.

Use the [full feature checklist](SECOND-BRAIN-JAN10.md#full-scope-and-acceptance-checks) to decide what is complete. The schedule below describes planned work. See the [development log](DEVLOG.md) for evidence and [learning progress](LEARNING_PROGRESS.md) for the current lesson.

## Branches and deliverables

Work on one branch at a time. Check the branch, working tree and existing PR history first. Reuse current work. Keep `main` buildable and review each deliverable before merge. Start the next branch from updated `main` only after its prerequisite merges. Do not create future branches in advance. The learner authorizes every Git write.

| January target | Branch | Scope |
| --- | --- | --- |
| 2 | `chore/project-foundation` | Local assets, dark dashboard, responsive collapsible navigation and Lesson 7's in-memory quest list with duplicate titles. |
| 3 | `feature/quest-actions` | Stable IDs, independent completion and reopening, edit, safe archive or delete, priorities 1–4, scheduled and due dates, subtasks, recurrence and dependency checks. |
| 4 | `feature/local-storage` | SQLite migrations and bound queries, durable records and ordering, failure handling, versioned exports, automatic local backups, validated transactional restore and cross-platform transfer. Extend recovery with every new record type. |
| 5 | `feature/goal-planning` | Editable 9×9 Harada grid, pillars, Objectives, Missions, milestones, outcomes, counts and dashboard links. Allow Harada as the starting view. Keep standalone quests valid. |
| 6 | `feature/boards-calendar` | Compact cards, inline creation and side editor, accessible boards and ordering for all three levels. Share quest records across list, board and weekly/monthly calendar with unscheduled tasks and timed blocks. |
| 7 | `feature/daily-workflow` | Quick Capture and conversion, Today view, deliberate rollover choices, up to two active habits with history and streaks, recoverable focus sessions. |
| 8 | `feature/journal-vault` | Linked daily Markdown reflections, activity heatmap, vault indexing followed by safe two-way edits, conflict recovery, local search, backlinks and graph. |
| 9 | `feature/reviews-learning` | Editable weekly and monthly reviews, reminders and snooze, Wheel of Life comparisons, trends and source-linked recall questions with ratings and due dates. |
| 10 | `feature/desktop-integration` | Native Windows and Arch packages, keyboard navigation, command palette for search and creation, settings, single instance and opt-in launch at login. |

## Decisions and handoff

- **January 5.** Re-estimate from the last two sessions. If storage is unreliable, finish it first. The fallback is a saved, recoverable quest list with priority, completion and reopening. Keep the full scope visible.
- **January 10.** Record each behavior as verified, partial or pending, with branch, actual evidence, gaps and next action. A link, button, sample or placeholder alone earns no completion credit.
- **January 11–14.** Follow the [verification and handoff schedule](TEST_PLAN.md#january-1114). Prioritize data integrity over dates. Keep a tested recovery path and explicitly disclose unresolved release risks.

## Non-negotiable constraints

The Tauri v2, React, TypeScript and Tailwind app must run offline on Windows and Arch Linux with locally bundled assets. Target 1366×768 on a 4 GB RAM laptop. Limit dependencies, defer heavy views and measure packaged performance on real hardware. Keep personal databases and vault files outside the repository. Use disposable profiles for destructive recovery tests. Keep an independent data copy until recovery succeeds.

**Learning Mode** is the default. The learner is new to modern JavaScript, TypeScript and React and owns feature behavior. Teach at most two unfamiliar concepts at a time. **Assisted Mode** requires explicit delegation of one named supporting feature. Follow [AGENTS.md](../AGENTS.md) for teaching, testing and handoff responsibilities.

The [previous project plan](archive/PROJECT_PLAN.md) is preserved for historical reference.
