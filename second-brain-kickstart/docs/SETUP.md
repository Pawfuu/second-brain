# Setup instructions

Official references:
- Tauri prerequisites: https://v2.tauri.app/start/prerequisites/
- Tauri create project: https://v2.tauri.app/start/create-project/
- Tailwind Vite: https://tailwindcss.com/docs/installation/using-vite
- Tauri SQLite: https://v2.tauri.app/plugin/sql/
- dnd-kit React: https://dndkit.com/react/quickstart/

## Windows (PowerShell)
1. Install Git, Node.js LTS, Rustup/MSVC and Microsoft C++ Build Tools with Windows SDK. WebView2 is usually preinstalled on Windows 10/11.
2. Open a **new** terminal:
```powershell
node -v      # confirms Node.js
npm -v       # confirms npm
rustc -V     # confirms Rust compiler
cargo -V     # confirms Rust package manager
git --version # confirms Git
```
3. Create app:
```powershell
New-Item -ItemType Directory -Force "$HOME\dev" | Out-Null # create a development folder if missing
Set-Location "$HOME\dev"                           # enter it
npm create tauri-app@latest                            # scaffold Tauri project
# Choose project name second-brain, npm, React, TypeScript/JavaScript -> TypeScript
Set-Location second-brain                              # enter generated project
npm install                                            # install frontend dependencies
npm run tauri dev                                      # compile Tauri and open app window
```
If PowerShell refuses `npm.ps1`, run `npm.cmd` with the same arguments instead of changing execution policies blindly.

## Arch Linux (Bash/Zsh/Fish terminal)
For **development/building** (many packages aren't needed for simply running the resulting binary):
```bash
sudo pacman -Syu # update system and repos
sudo pacman -S --needed webkit2gtk-4.1 base-devel curl wget file openssl appmenu-gtk-module libappindicator-gtk3 librsvg xdotool git nodejs npm rustup
rustup default stable  # installs/selects Rust toolchain (requires initial internet)
node -v && npm -v && rustc -V && cargo -V
cd ~/dev/second-brain  # use the code copied from Windows or checked out from repo
npm install            # install dependencies in this OS
npm run tauri dev      # native Linux development mode
```
Never copy Windows `node_modules/`, `dist/`, or `src-tauri/target/` to Linux. Share source files and lockfiles only.

## Installation is not runtime
The **development environment** downloads packages, compilers, and webview libraries. The **built app** must have all frontend assets bundled locally and be able to run without a network connection. Windows uses WebView2; Linux uses installed GTK/WebKitGTK support. Build and test a native package on each OS.

## Commands (run from app root)
```bash
npm run tauri dev     # dev server on localhost + Tauri desktop window
npm run build         # TypeScript checks and frontend production compilation (per generated template)
npm run tauri build   # native release build and default bundling on current OS
git status            # show edited/new files
git add .             # stage source and docs (check ignore rules first)
git commit -m "..."  # snapshot code version after successful testing
```
