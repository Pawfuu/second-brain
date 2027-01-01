**Historical reference only.** Superseded on January 2, 2027. Do not run these instructions. Follow the [January plan](../SECOND-BRAIN-JAN10.md) and [current workflow](../../AGENTS.md).

# Second Brain v0.1 — Project Plan

**Problem:** Personal goals, project tasks, and journaling are spread across Notion and Obsidian. Build a unified, responsive, offline desktop command center.

**User priorities:** Windows + Arch Linux, 4 GB RAM suitability, accessible at 1366×768, dark Notion-like UI with draggable Quest Kanban, no runtime internet, easy-to-understand commented code, documented AI-assisted development, local backups, Windows and Linux native builds.

## Core relationship
Harada 9×9 (81 editable cells / strategic direction) → Objectives (outcomes) → Missions (milestones/projects) → Quests (daily execution). Quests may exist without a Mission. Journaling later adds reflection and linked knowledge.

## v0.1 must-have
1. Tauri project launches offline on Windows; Linux build path documented.
2. Dark desktop shell, responsive collapsed sidebar at 1366×768.
3. Persistent SQLite data with versioned migrations and tests.
4. Harada grid editing and persistence.
5. Objectives and Missions CRUD + parent relationships.
6. Quest CRUD, priority (1–4), Not Started / In Progress / Done statuses, optional Mission relationship, due date separate from scheduled date, sort order, drag/drop across columns.
7. Basic 'Today' or 'Inbox' page, if stable.
8. Backup export/import with data validation; recovery and persistence testing.
9. Documentation and built app/installer tested offline.

## Not in v0.1
Automatic Obsidian synchronization, cloud services, AI APIs, large dashboard charts, Wheel of Life, complicated month/weekly calendar, complex habit analytics, system tray, auto-updater, live online data.

## Suggested milestone order
- P0: Clean scaffold + documentation + minimal shell.
- P1: SQLite persistence and migrations.
- P2: Harada grid.
- P3: Objectives/Missions.
- P4: Quest Kanban with reliable drag/drop.
- P5: Daily dashboard / quick capture (only after core works).
- P6: Backup, offline test, regression checks, packages.
- P7: Journaling, calendar, habits, Obsidian read-only (later).

For a December 31 deadline, **prioritize reliable storage, core linking, Quest management, export, and a working Windows build**. Skip optional phases rather than compromise data integrity.

## Success tests
- Disconnect internet: app still starts and all existing CRUD operations work.
- Create one Objective, two Missions, and several Quests; restart and verify persistence.
- Move a Quest across Kanban columns, reorder it, restart and verify positions.
- Export, reset a separate *test* database, import, and verify all links are intact.
- Screen width 1366×768: no unreadable text or inaccessible main actions.
- Test a Linux build on the 4 GB laptop; measure actual memory rather than promising a fixed usage number.
