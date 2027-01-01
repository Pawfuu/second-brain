import { navigation, type Page } from "../data/navigation";
import { Icon } from "./Icon";

// Props are inputs from App. The callback lets the child report a click
// without keeping its own copy of the selected page.
type SidebarProps = {
  currentPage: Page;
  collapsed: boolean;
  onSelect: (page: Page) => void;
};

export function Sidebar({ currentPage, collapsed, onSelect }: SidebarProps) {
  return (
    <aside id="sidebar" className={collapsed ? "sidebar compact" : "sidebar"}>
      <div className="flex h-14 shrink-0 items-center gap-3 border-b border-line px-4">
        <img src="/layers.svg" width="28" height="28" alt={collapsed ? "Second Brain" : ""} />
        {!collapsed && <span className="font-semibold tracking-tight">Second Brain</span>}
      </div>

      <nav aria-label="Main" className="flex flex-1 flex-col gap-6 overflow-y-auto p-2.5 pt-6">
        {/* map turns the menu data into buttons. Stable keys identify each item to React. */}
        {navigation.map(({ label, pages }) => (
          <div key={label} role="group" aria-label={label} className="nav-group">
            {!collapsed && label !== "System" && (
              <h2 className="mb-2 px-3 text-[11px] font-semibold tracking-widest text-muted uppercase">
                {label}
              </h2>
            )}
            {pages.map((page) => (
              <button
                key={page}
                className="nav-item"
                aria-current={currentPage === page ? "page" : undefined}
                aria-label={page}
                title={collapsed ? page : undefined}
                onClick={() => onSelect(page)}
              >
                <Icon name={page} />
                {!collapsed && page}
              </button>
            ))}
          </div>
        ))}
      </nav>
    </aside>
  );
}
