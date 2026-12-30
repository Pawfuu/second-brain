import { isValidPriority } from "./priority.ts";
import type { Quest } from "./quest.ts";

// Pick keeps the two fields the form needs and uses their types from Quest.
export type QuestDraft = Pick<Quest, "title" | "priority">;

export function canCreateQuest(draft: QuestDraft): boolean {
  const hasTitle = draft.title.trim().length != 0;
  if (hasTitle && isValidPriority(draft.priority)) {
    return true;
  }
  return false;
}
