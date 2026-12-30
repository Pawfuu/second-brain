import { useState } from "react";
import { Icon } from "./components/Icon";
import { Sidebar } from "./components/Sidebar";
import type { Page } from "./data/navigation";
import { DailyQuests } from "./pages/DailyQuests";
import { Dashboard } from "./pages/Dashboard";

// main.tsx imports this default export as the root React component.
export default function App() {
  // State survives re-renders. Both the sidebar and the main panel read
  // the same page, so one click keeps their labels in sync.
  const [currentPage, setCurrentPage] = useState<Page>("Dashboard");
  const [collapsed, setCollapsed] = useState(() => window.innerWidth < 640);
  const toggleLabel = collapsed ? "Expand sidebar" : "Collapse sidebar";

  function toggleSidebar() {
    // React supplies the previous value when it processes the click.
    setCollapsed((previous) => !previous);
  }

  return (
    <div className="flex h-screen">
      <Sidebar currentPage={currentPage} collapsed={collapsed} onSelect={setCurrentPage} />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center gap-4 border-b border-line px-4">
          <button
            className="grid size-8 place-items-center rounded-md text-muted hover:bg-white/5 hover:text-white"
            onClick={toggleSidebar}
            aria-controls="sidebar"
            aria-expanded={!collapsed}
            aria-label={toggleLabel}
            title={toggleLabel}
          >
            <Icon name="Sidebar" />
          </button>
          <span className="border-l border-line pl-4 text-sm font-medium">{currentPage}</span>
          <span className="ml-auto hidden items-center gap-2 text-xs text-muted sm:flex">
            <Icon name="Drive" /> Local only
          </span>
        </header>

        <main className="grid min-h-0 flex-1 overflow-auto p-6 text-center" aria-live="polite">
          {/* Only the selected view is mounted. All unfinished pages share one message. */}
          {currentPage === "Dashboard" ? (
            <Dashboard />
          ) : currentPage === "Daily Quests" ? (
            <DailyQuests />
          ) : (
            <section className="m-auto pb-12">
              <h1>{currentPage}</h1>
              <p>This page is planned for a future update.</p>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
