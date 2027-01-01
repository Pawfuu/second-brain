// "as const" keeps each exact page name so TypeScript can catch typos.
export const navigation = [
  { label: "Workspace", pages: ["Dashboard", "Harada Grid", "Objectives", "Missions", "Daily Quests"] },
  { label: "Personal", pages: ["Calendar", "Journal", "Reviews"] },
  { label: "System", pages: ["Settings"] },
] as const;

// Pick any group, then any name in its pages array. This gives us a type
// like "Dashboard" | "Harada Grid" | ... without a second list to maintain.
export type Page = (typeof navigation)[number]["pages"][number];
