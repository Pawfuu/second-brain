# Reading your own code — one example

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

## Commenting policy
Use comments to explain **why**, important **what**, edge cases, and relationships. Avoid clutter such as `// increments i` above `i++`. JSON configuration files cannot contain standard comments; put their explanation in docs/ARCHITECTURE.md instead.
