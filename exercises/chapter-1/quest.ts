// A type describes which properties the object needs.
type Quest = {
  title: string;
  priority: number;
  status: string;
};

// Keep the type and export in place so the tests can read your object.
export const quest: Quest = {
  // TODO: Set title to the text Read 10 pages.
  title: "Read 10 pages",
  // TODO: Set priority to the number 2.
  priority: 2,
  // TODO: Set status to the text not_started.
  status: "not_started",
};

