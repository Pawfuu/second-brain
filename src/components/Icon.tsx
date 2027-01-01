import type { Page } from "../data/navigation";

// Record requires a drawing for every page and both toolbar icons.
// Each string is the path of a pen on the same 24 by 24 grid.
type IconName = Page | "Sidebar" | "Drive";
const paths: Record<IconName, string> = {
  Dashboard: "M3 3h7v9H3z M14 3h7v5h-7z M3 16h7v5H3z M14 12h7v9h-7z",
  "Harada Grid": "M3 3h18v18H3z M9 3v18 M15 3v18 M3 9h18 M3 15h18",
  Objectives: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0 M12 11.5v1",
  Missions: "M5 22V4c5-5 9 4 15-1v11c-6 5-10-4-15 1",
  "Daily Quests": "M20 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h10 M8 11l4 4L22 4",
  Calendar: "M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2z M7 3v4 M17 3v4 M3 10h18 M8 15h2",
  Journal: "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
  Reviews: "M3 10a9 9 0 1 1 2 8 M3 4v6h6 M12 7v5l3 2",
  Settings: "M10 2h4l.7 2.6 2 .9 2.5-.8 2 3.5-1.9 2v3.6l1.9 2-2 3.5-2.5-.8-2 .9L14 22h-4l-.7-2.6-2-.9-2.5.8-2-3.5 1.9-2v-3.6l-1.9-2 2-3.5 2.5.8 2-.9z M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  Sidebar: "M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2z M9 4v16",
  Drive: "M3 13l3-9h12l3 9v5q0 2-2 2H5q-2 0-2-2z M3 13h18 M7 16.5h.1 M11 16.5h.1",
};

// The surrounding button or text supplies the accessible name.
export function Icon({ name }: { name: IconName }) {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.7"
      strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}
