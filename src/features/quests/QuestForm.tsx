import { quest as exampleQuest, type Quest} from "./quest";
import  { useState } from 'react';
import { canCreateQuest } from "./quest-draft.ts";

// The page supplies a callback. The form passes one valid quest back to it.
export type QuestFormProps = {
  onCreate: (quest: Quest) => void;
};

// TODO 2: Accept QuestFormProps here. Keep the draft fields in this component.
export function QuestForm({ onCreate }: QuestFormProps) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState(1);
  // Recheck the current draft each render so the message follows both fields.
  const isReady = canCreateQuest({title, priority});
  // const [latestQuest, setLatestQuest] = useState<Quest | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>){
      e.preventDefault();
      if (!isReady) return;

      // TODO 2: Send this same object to onCreate instead of storing it here.
      onCreate({
        title: title.trim(), 
        priority: priority, 
        status: "not_started"
       });
      setTitle('');
      setPriority(1);
  }

  return (
    <form onSubmit={handleSubmit} aria-labelledby="quest-heading" className="rounded-xl border border-line bg-white/[0.025] p-5">
      <h2 id="quest-heading" className="font-semibold">New quest</h2>

      <div className="my-5 flex flex-wrap gap-4">
        <div className="quest-field flex-[3_1_15rem]">
          <label htmlFor="quest-title">Quest title</label>
          <input 
            className="quest-preview" 
            id="quest-title"
            type="text" 
            name="title" 
            placeholder={exampleQuest.title} 
            value={title}
            onChange={e => setTitle(e.target.value)}
          />
        </div>

        <div className="quest-field flex-[1_1_8rem]">
          <label htmlFor="quest-priority">Priority</label>
          <select 
            id="quest-priority" 
            name="priority"
            value={priority}
            onChange={e => setPriority(Number(e.target.value))}
          >
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
          </select>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <div className="grid gap-1 text-xs text-muted">
          <output className="text-sm text-white">
            {isReady ? "Draft ready" : "Draft incomplete"} 
          </output>
          <span>Quests disappear when you leave this page.</span>
        </div>
        <button type="submit" disabled={!isReady}
            className="rounded-md bg-amber-ink px-4 py-2 text-sm font-semibold text-black disabled:cursor-not-allowed disabled:opacity-50">
            Create quest
        </button>
      </div>

      {/* TODO 3: Once the page shows the list, remove this preview and its latestQuest state. */}
      {/* <div className="mt-4 grid gap-1 border-t border-line pt-4"> */}
      {/*   <span className="text-xs font-medium text-muted">Latest quest</span> */}
      {/*   <output className="text-sm wrap-anywhere"> */}
      {/*     {latestQuest ? `${latestQuest.title} (${latestQuest.priority})` : "No quest created yet."} */}
      {/*   </output> */}
      {/* </div> */}
    </form>
  );
}
