# Architecture

## Application shell

`index.html` provides a root element. `src/main.tsx` mounts React there and loads `App.css`. `App.tsx` owns the page selection and sidebar width mode. Both values live in memory until reload.

```text
App
├── Sidebar ← navigation.ts supplies page names
│   └── Icon
├── Header with sidebar toggle and current page
└── Main area
    ├── Dashboard
    ├── DailyQuests → QuestForm
    └── Shared placeholder for other pages
```

Clicking a sidebar button calls the function App passed down. React updates the selection, header and content together. Inactive pages have no mounted components. A page name is enough for now, so there is no router, background service or global state library.

`src/data/navigation.ts` holds static labels only. Its `Page` type stays beside the list it describes. Create `src/types/` and `src/utils/` when shared types or helper functions actually need a home.

## Daily Quests

`src/pages/DailyQuests.tsx` places the form on the page. Code specific to quests lives together in `src/features/quests/`. Tests under `exercises/chapter-1/` import those production modules directly. The app has no dependency on exercise files.

- `quest.ts` defines the current `Quest` fields and exports the learner's example. `QuestForm.tsx` uses the title as a hint only.
- `quest-draft.ts` defines the two fields for creation. The learner's `canCreateQuest` checks the title and calls `isValidPriority` from `priority.ts`.
- `QuestForm` owns the draft and latest submitted quest in React state. It derives readiness from `canCreateQuest`. A valid submission updates the preview and resets the fields. Leaving the page discards this state.
- Lesson 7 adds a callback type and an empty list container. The learner will connect them so `DailyQuests` owns the submitted quests and `QuestForm` owns only the draft.

## How the desktop window gets its content

- `src-tauri/src/main.rs` calls the Rust startup function in `src-tauri/src/lib.rs`. The existing opener plugin and example `greet` command remain registered. This shell calls neither.
- `src-tauri/tauri.conf.json` configures the 800×600 initial window. For development, `beforeDevCommand` starts Vite and `devUrl` points the webview to `http://localhost:1420`. A webview is the system browser engine inside the desktop window.
- For a release, `beforeBuildCommand` runs `npm run build` and `frontendDist` tells Tauri to bundle `../dist` relative to `src-tauri/`. The packaged UI does not need a Vite server.
- `Cargo.toml` lists Rust dependencies, `Cargo.lock` records exact versions and `build.rs` runs Tauri build setup. `capabilities/default.json` keeps the existing main-window core and opener permissions. No new permissions were added. Review unused opener access and the template's unset content security policy before release.
- `vite.config.ts` keeps React, the fixed port, device host settings, live updates and the rule that ignores Rust files. The Tailwind v4 plugin compiles local CSS. `tsconfig.json` checks `src/`, while `tsconfig.node.json` covers the Vite config. `src/vite-env.d.ts` gives TypeScript the types for Vite asset imports.

## Offline and hardware constraints

Use system typography, compact spacing, subtle borders and muted amber for selection and focus. The sidebar starts collapsed below 640 CSS pixels and can be toggled at any width. Short windows use smaller gaps and a scrollable navigation list. Preserve readable columns at 1366×768, allowing horizontal scrolling for future wide grids.

Keep the shell free of remote requests, CDNs, cloud login, telemetry, large effects and background jobs. Add dashboard modules only when needed. Test real memory use on the 4 GB laptop before making performance claims.

## Future storage plan

There is no database yet. Decide the database path and filename when storage work begins. Keep user data in Tauri-managed application storage, outside source, build and installation folders.

- Put shared domain types in `src/types/` and typed data access functions in `src/data/`. Keep SQL out of UI components. Use the Tauri SQL plugin with SQLite, bound parameters and reviewed, versioned migrations registered by the Rust host.
- Planned flow runs from a UI event through a React handler and a data function to local SQLite. Refresh state after a successful write and show errors on failure.
- Grant only scoped permissions. Later Markdown journals may use app storage or explicitly selected folders.
- Plan manual validated backup export and import for Phase 6. Decide the format and schema version then. Avoid syncing a live SQLite file between machines.
