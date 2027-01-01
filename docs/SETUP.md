# Running Second Brain

Work in the existing repository. The app has already been scaffolded. For this project and its lessons use a recent Node.js LTS such as Node 24, with npm and Git. The lesson runner needs Node with built-in TypeScript stripping enabled by default. Check installed versions with `node -v`, `npm -v` and `git --version`.

## Windows

For native builds install the MSVC Rust toolchain via rustup, Microsoft C++ Build Tools with the desktop C++ workload and Windows SDK, and WebView2 if missing. See [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/). Open a new PowerShell window and adjust the path to your checkout.

```powershell
Set-Location "$HOME\dev\second-brain"
npm ci
npm run dev
```

Use `npm.cmd` in place of `npm` if PowerShell blocks the npm script. Open `http://localhost:1420`. Stop Vite with Ctrl+C before running `npm run tauri dev`.

## Arch Linux

For native development check the [Arch prerequisites](https://v2.tauri.app/start/prerequisites/#linux) including `webkit2gtk-4.1`, `base-devel`, `curl`, `wget`, `file`, `openssl`, `appmenu-gtk-module`, `libappindicator-gtk3`, `librsvg` and `xdotool`. Use a stable Rust toolchain. In Kitty with Bash or Zsh, enter the project directory.

```bash
cd ~/Projects/second-brain
npm ci
npm run dev
```

Open `http://localhost:1420`. Stop Vite with Ctrl+C before running `npm run tauri dev`. On both platforms, `rustc -V` and `cargo -V` check the native compiler and build tool.

## When to run each command

- `npm ci` recreates `node_modules/` from `package-lock.json` on a fresh checkout or after dependencies change. Skip this step when your installation is current. Keep source and lockfiles across operating systems. Build `node_modules/`, `dist/` and `src-tauri/target/` separately on each system.
- `npm run dev` provides quick frontend feedback. `npm run build` runs TypeScript first, then Vite builds production files. `npm run preview` serves that output locally for inspection.
- `npm run tauri dev` launches the desktop development window and starts Vite itself. Port 1420 must be free. `npm run tauri build` is the heavier native release and packaging command. Test packages on each target OS.
- `npm run test:lesson1` runs three Node assertions, then checks the exercise with TypeScript if all assertions pass. The lesson is independent of both Vite and Rust.
- `git status --short` lists pending changes. `git diff --check` reports whitespace errors in tracked changes. Review new files separately.

## Working with 4 GB RAM

Use the lesson command alone during TypeScript practice. For layout work, use one Vite server and one browser tab. Close unused tools before a native build. Keep the Rust build cache between runs. The first native compile took about 12 minutes on the learner's laptop.

If native compilation puts pressure on RAM, limit Cargo to one build job for that run with `CARGO_BUILD_JOBS=1 npm run tauri dev` in Bash. In a fresh PowerShell window, set `$env:CARGO_BUILD_JOBS = "1"` before `npm run tauri dev`. Close that shell afterwards to drop the setting. Fewer parallel jobs can take longer.

Dependency installation and first builds can need internet. The packaged shell should load from local files. Check offline startup on each target before release.

## Dependency guide

| Packages | Role |
| --- | --- |
| `react`, `react-dom` | Describe the screen and render it into the webview. |
| `@tauri-apps/api`, `@tauri-apps/plugin-opener` | Existing JavaScript bindings for native commands and opening files or links. Unused by the new shell. |
| `@tauri-apps/cli` | Runs the Tauri development and packaging commands. |
| `vite`, `@vitejs/plugin-react` | Serve and bundle the frontend with React support. |
| `typescript`, `@types/react`, `@types/react-dom` | Check code against TypeScript and React definitions. |
| `tailwindcss`, `@tailwindcss/vite` | Generate CSS utilities and connect that generation to Vite. Both are development dependencies. |

The [Tailwind v4 Vite setup](https://tailwindcss.com/docs/installation/using-vite) uses a CSS import and a Vite plugin. No extra PostCSS config, icon library or test framework is needed.
