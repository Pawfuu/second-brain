Historical design note from CODE_EXPLAINED.md. This is separate from the current implementation and lesson.

## Earlier planning example for a future phase

The following original design note illustrates a possible future update helper. It is outside the application and independent of the Chapter 1 exercise.


```ts
// Status must be one of the three exact column names used by our data model.
type QuestStatus = 'not_started' | 'in_progress' | 'done';

type Quest = {
  id: string;             // Stable ID, used to find the correct quest.
  title: string;          // Visible task name.
  status: QuestStatus;    // Which board column displays this quest.
};

// Pure function: receives existing quests and returns a NEW list after one status change.
// A pure function is easy to test without Tauri or a database.
export function changeQuestStatus(
  quests: Quest[],
  questId: string,
  nextStatus: QuestStatus,
): Quest[] {
  return quests.map((quest) => {
    // Other tasks stay unchanged, including their original object references.
    if (quest.id !== questId) return quest;

    // The spread syntax copies quest fields instead of mutating React state directly.
    return { ...quest, status: nextStatus };
  });
}
```

- `type` defines shape/allowed values; it doesn't create runtime data.
- `.map()` visits each Quest and builds a new array.
- The `if` condition ensures we edit only the matching ID.
- `{ ...quest, status: nextStatus }` copies one object and overrides status.
- **This helper alone doesn't save to SQLite.** The UI event handler must invoke a repository update and correctly handle success/errors before reflecting durable persistence.
