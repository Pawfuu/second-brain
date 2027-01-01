import { Icon } from "../components/Icon";
import { QuestForm } from "../features/quests/QuestForm";
import type { Quest } from "../features/quests/quest.ts"
import { toggleQuest } from "../features/quests/quest.ts"
import { useState } from "react";

// STORES THE LIST OF QUEST
export function DailyQuests() {
  const [quests, setQuest] = useState<Quest[]>([]);
  // Lesson 9, TODO 2: Keep one temporary edit draft here, initially null.

  function handleAddQuest(newQuest: Quest){
   setQuest((current) => [...current, newQuest]);
  }

  return (
    <section className="mx-auto w-full min-w-0 max-w-2xl text-left sm:pt-6">
      <h1 className="mb-6 flex items-center gap-3">
        <span className="text-amber-ink"><Icon name="Daily Quests" /></span>
        Daily Quests
      </h1>
      <QuestForm onCreate={handleAddQuest} />

      {/* TODO 2: Render this editor only when a draft is open. Replace hidden
          and disabled, connect the fields to the draft and wire up Cancel. */}
      <fieldset hidden disabled className="mt-4 rounded-xl border border-line px-5 pb-4">
        <legend className="px-1 text-sm font-semibold text-amber-ink">Edit quest</legend>
        <div className="my-4 flex flex-wrap gap-4">
          <label className="quest-field flex-[3_1_15rem]">
            Quest title
            <input type="text" name="edit-title" />
          </label>
          <label className="quest-field flex-[1_1_8rem]">
            Priority
            <select name="edit-priority">
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
            </select>
          </label>
        </div>
        <div className="flex justify-end gap-3 text-sm font-medium">
          <button type="button" className="rounded-md px-3 py-2 text-muted hover:text-white">Cancel</button>
          {/* TODO 3: Enable Save for valid drafts and apply editQuest to the
              current list. Close the editor after a successful save. */}
          <button type="button" disabled
            className="rounded-md bg-amber-ink px-4 py-2 text-black disabled:cursor-not-allowed disabled:opacity-50">
            Save
          </button>
        </div>
      </fieldset>

      {quests.length === 0 ? (
        <p className="mt-5 text-sm text-muted">No quests created yet.</p>
        ) : (
        <ul 
          aria-label="Created quests" 
          className="mt-5 grid gap-2 empty:hidden [&>li]:rounded-lg [&>li]:border [&>li]:border-line [&>li]:px-4 [&>li]:py-3 [&>li]:wrap-anywhere">
        {quests.map((quest) => (
            <li key={`${quest.id}`} className="flex items-center gap-3">
              <label className="flex min-w-0 flex-1 items-center gap-3">
                <input 
                    type="checkbox" 
                    checked={quest.status === "done"}
                    onChange={() => setQuest((current) => toggleQuest(current, quest.id))}
                  className="size-4 shrink-0 accent-amber-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-ink" />
                <span className="min-w-0">{quest.title} (Priority {quest.priority})</span>
              </label>
              {/* TODO 2: Open a draft for this row, then remove disabled.
                  Keep this button outside the label so it won't toggle the quest. */}
              <button type="button" disabled
                className="rounded-md px-3 py-1 text-sm text-amber-ink enabled:hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-50">
                Edit
              </button>
            </li>
          ))}
        </ul>
      )}
   </section>
  );
}
