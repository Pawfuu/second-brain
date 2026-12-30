import { Icon } from "../components/Icon";
import { QuestForm } from "../features/quests/QuestForm";

export function DailyQuests() {
  // TODO 1: Start with an empty Quest[] in React state. Write a handler
  // that appends one submitted quest without changing the existing array.

  return (
    <section className="mx-auto w-full min-w-0 max-w-2xl text-left sm:pt-6">
      <h1 className="mb-6 flex items-center gap-3">
        <span className="text-amber-ink"><Icon name="Daily Quests" /></span>
        Daily Quests
      </h1>
      {/* TODO 2: Pass your handler to QuestForm as onCreate. */}
      <QuestForm />

      <ul aria-label="Created quests" className="mt-5 grid gap-2 empty:hidden [&>li]:rounded-lg [&>li]:border [&>li]:border-line [&>li]:px-4 [&>li]:py-3 [&>li]:wrap-anywhere">
        {/* TODO 3: Use map to show one keyed li per quest in submission order.
            Show its title and priority. Show an empty message before the first quest. */}
      </ul>
    </section>
  );
}
