import { Icon } from "../components/Icon";
import { QuestForm } from "../features/quests/QuestForm";
import type { Quest } from "../features/quests/quest.ts"
import { useState } from "react";

// STORES THE LIST OF QUEST
export function DailyQuests() {
  // TODO 1: Start with an empty Quest[] in React state. Write a handler
  // that appends one submitted quest without changing the existing array.
  const [quests, setQuest] = useState<Quest[]>([]);

  function handleAddQuest(newQuest: Quest){
   setQuest((current) => [...current, newQuest]);
  }

  return (
    <section className="mx-auto w-full min-w-0 max-w-2xl text-left sm:pt-6">
      <h1 className="mb-6 flex items-center gap-3">
        <span className="text-amber-ink"><Icon name="Daily Quests" /></span>
        Daily Quests
      </h1>
      {/* TODO 2: Pass your handler to QuestForm as onCreate. */}
      <QuestForm onCreate={handleAddQuest} />
      {quests.length === 0 ? (
        <p className="mt-5 text-sm text-muted">No quests created yet.</p>
        ) : (
        <ul 
          aria-label="Created quests" 
          className="mt-5 grid gap-2 empty:hidden [&>li]:rounded-lg [&>li]:border [&>li]:border-line [&>li]:px-4 [&>li]:py-3 [&>li]:wrap-anywhere">
        {/* TODO 3: Use map to show one keyed li per quest in submission order.
              Show its title and priority. Show an empty message before the first quest. */}
        {quests.map((quest, index) => (
            <li key={`${quest.title}-${index}`}>
            {quest.title} (Priority {quest.priority})
            </li>
          ))}
        </ul>
      )}
   </section>
  );
}
