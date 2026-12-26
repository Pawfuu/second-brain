# Architecture (update after every phase)

## Components
- React + TypeScript in `src/`: UI and local state only.
- Data access layer in `src/data/`: all reads/writes in one well-defined API, using Tauri's SQL plugin; UI components must not issue SQL themselves.
- Type definitions in `src/types/`: Objective, Mission, Quest, HaradaCell, etc.
- Rust + Tauri in `src-tauri/`: desktop window, platform integration, SQL plugin migration registration, filesystem permissions, packaging.
- SQLite: single **local** database, not a server. Use the Tauri-managed application data/config location and verify the exact path in code. Never store user data in `src/`, `dist/`, or next to an installed executable.
- Later: Markdown journaling in app-managed data or user-selected directories with deliberate scope/permission handling.

## Data flow
UI event → React handler → typed repository function → local SQLite database → refresh/update state → UI rerender.

## Offline rules
- No production remote web requests, CDN CSS, remote fonts, cloud login, analytics/telemetry, or hosted assets.
- `localhost:5173` under `npm run tauri dev` is a **development-only** server, not an internet dependency.
- Production `npm run tauri build` bundles the frontend assets.
- No online sync between Windows and Arch; manual validated backup export/import initially. Do not sync a live SQLite file with a cloud folder.

## Performance rules
- Only render dashboard modules needed on the current page; defer analytics/charts.
- Favor CSS layout, lightweight SVG icons and simple UI elements over huge component libraries.
- No embedded video, large background illustrations, blur-heavy effects, or massive animations.
- At 1366×768 sidebar should collapse; columns may horizontally scroll rather than shrink unreadably.
- Keep dependency count low; test on the actual 4 GB device.

## Security/config
- Use Tauri v2 capabilities. Do not grant unrestricted filesystem scope or unnecessary plugin permissions.
- `tauri.conf.json` and capability files are strict JSON: document properties here instead of inserting comments into JSON.
- Database operations must use bound SQL parameters; migrations must be versioned and reviewed.

## Open decisions
- Exact SQLite DB filename/path: decide and record in Phase 1.
- Visual styles and sidebar route handling: decide and record in Phase 0.
- Backup format and schema versioning: decide and record in Phase 6.
