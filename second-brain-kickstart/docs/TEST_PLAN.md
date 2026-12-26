# Verification checklist

## Each phase
- [ ] Run `npm run build` and report its actual output.
- [ ] Run unit tests if configured (e.g. `npm run test`).
- [ ] Launch `npm run tauri dev` where dependencies are installed.
- [ ] Test success cases and errors; no data disappears after reload.
- [ ] Check keyboard focus, buttons, basic navigation, 1366×768 width.
- [ ] Confirm no remote assets or API calls in production code.
- [ ] Update docs/DEVLOG.md, docs/ARCHITECTURE.md, relevant docs.

## Offline release
- [ ] Install/build desktop app, disconnect Wi-Fi/Ethernet, restart app.
- [ ] Create/edit/delete Objective, Mission, Quest offline.
- [ ] Restart machine or app; confirm data persists.
- [ ] Drag quest across columns and inside a column; confirm persistence after restart.
- [ ] Backup export/import on **test data** with broken/invalid-file handling.
- [ ] If Arch build exists, test it on the actual 4 GB RAM laptop.
- [ ] Do not claim performance goals until RAM measured.
