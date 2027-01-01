# Second Brain

An offline-first desktop workspace for Windows and Arch Linux. The React shell runs inside Tauri v2. Daily Quests lists submitted quests in creation order while the page stays open. The Dashboard welcomes you and seven pages show placeholders. You can switch pages and collapse the sidebar with the panel button in the header.

**Quests are temporary.** Leaving Daily Quests clears the list. Reloading starts on Dashboard. SQLite and vault integration are planned. The app uses local SVGs and system fonts.

## Start here

From an existing checkout with dependencies installed, use one of these commands at a time.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Run the frontend at `http://localhost:1420` for quick UI work. |
| `npm run build` | Type-check the app and bundle production assets in `dist/`. |
| `npm run tauri dev` | Start Vite, compile Rust as needed and open the native window. |

For a fresh checkout, platform prerequisites and 4 GB development tips, read [Setup](docs/SETUP.md).

## Project map

| Path | What to look for |
| --- | --- |
| `index.html` → `src/main.tsx` → `src/App.tsx` | The HTML mount point, React startup and application shell. |
| `src/data/navigation.ts` | Menu groups, page names and their shared TypeScript type. |
| `src/components/` | Sidebar buttons and the local icon component. |
| `src/pages/` | Dashboard and Daily Quests pages. |
| `src/features/quests/` | Quest form, example object and validation functions. |
| `src/App.css`, `src/assets/`, `public/` | Tailwind, local styles, landscape and app mark. |
| `package.json`, `package-lock.json` | Scripts, dependencies and exact npm package versions. |
| `vite.config.ts`, `tsconfig*.json` | Build plugins, development port and TypeScript checks. |
| `src-tauri/` | Rust host, native dependencies, permissions and window settings. |
| [AGENTS.md](AGENTS.md) | Teaching workflow and boundaries for AI assistance. |

## Further reading

- [Architecture](docs/ARCHITECTURE.md) and [code walkthrough](docs/CODE_EXPLAINED.md) explain the current implementation.
- [Test plan](docs/TEST_PLAN.md), [development log](docs/DEVLOG.md) and [learning progress](docs/LEARNING_PROGRESS.md) separate verification from skills demonstrated.
- [Project plan](docs/PROJECT_PLAN.md) and [full scope](docs/SECOND-BRAIN-JAN10.md) target January 10, 2027 for working features and January 11–14 for verification and release preparation. See the [proposed data model](docs/DATA_MODEL.md) and [mode-specific prompts](docs/CODEX_PROMPTS.md).
