// The fields a quest has so far. Saving and identifiers come later.
export type Quest = {
  title: string;
  priority: number;
  status: string;
};

// This example supplies hint text for the form. It is never a saved quest.
export const quest: Quest = {
  title: "Read 10 pages",
  priority: 2,
  status: "not_started",
};
