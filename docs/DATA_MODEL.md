# Data model (initial proposal)

## HaradaCell
- id: stable string/number
- position: integer 0..80, unique
- text: string
- parentPillarId: string|null where relevant

## Objective
- id: stable string UUID
- title: string
- haradaCellId: string|null
- targetDate: ISO local date string|null
- status: active|on_hold|completed
- createdAt, updatedAt: timestamps

## Mission
- id: stable string UUID
- objectiveId: Objective ID|null
- title: string
- status: not_started|in_progress|done|on_hold
- targetDate: ISO local date string|null
- createdAt, updatedAt: timestamps

## Quest
- id: stable string UUID
- missionId: Mission ID|null (standalone tasks allowed)
- title: string
- status: not_started|in_progress|done
- priority: integer 1..4
- scheduledDate: ISO local date|null (when to work)
- dueDate: ISO local date|null (deadline)
- sortOrder: integer/real, for within-column ordering
- createdAt, updatedAt: timestamps

**Notes:** Keep dates separate from timestamps; don't derive Objective success only from Quest count. Prevent orphan IDs with referential integrity. Prefer derived status/progress to redundant stored percentages. Evolve using versioned migrations, never reset the user's DB during code updates.
