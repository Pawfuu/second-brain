export type Quest = {
  title: string;
  priority: number;
  status: string;
  id: string;
};

// This example supplies hint text for the form. It is never a saved quest.
export const quest: Quest = {
  title: "Read 10 pages",
  priority: 2,
  status: "not_started",
  id: "idtest1"
};

// A stored ID distinguishes quests even when their titles and priorities match.
export function toggleQuest(quests: Quest[], _id: string): Quest[] {
  return quests.map((quest) => {
    if (quest.id !== _id) {
      return quest
    }

    // when status is flipped 
    return{
    ...quest,
    status: quest.status === "done" ? "not_started" : "done",
    };
  });
}

// Lesson 9, TODO 1: Validate the draft with canCreateQuest from ./quest-draft.
// Edit only the matching title and priority. Preserve the latest status and ID.
export function editQuest(quests: Quest[], _draft: Quest): Quest[] {
  return quests;
}
