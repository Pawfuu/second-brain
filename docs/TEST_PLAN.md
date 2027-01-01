# Verification checklist

## Application shell

1. Run `npm run build` and `git diff --check`. Inspect new files separately. Run `npm run preview` and open its local URL to inspect the production assets.
2. Check 1366×768 and 800×600. The welcome image and heading should fit, with Settings at the bottom. Try a 560×460 window and reload to check the compact default.
3. Select Dashboard, Harada Grid, Objectives, Missions, Daily Quests, Calendar, Journal, Reviews and Settings. Only Dashboard should show the welcome. Other headings should match the selected button. Exactly one item should be highlighted.
4. Collapse and expand with the header button. The selected page should survive the toggle. Hover over icons for labels. Use Tab and Shift+Tab to move focus, then Enter or Space to activate buttons. Look for a visible outline.
5. Reload and expect Dashboard again. Inspect the network panel for local assets only. Stop preview with Ctrl+C.
6. On each OS manually run `npm run tauri dev` when ready for a Rust build. Repeat steps 2–4 in the webview. Check system memory on the actual laptop. Test a packaged build with networking off before declaring offline support verified.

## Quest validation

Use `npm run test:lesson1` for the example quest, `npm run test:lesson2` for priority and `npm run test:lesson3` for a complete draft. These check the production modules independently of React and Rust.

## Lesson 4

Run `npm run dev`, open the local address and choose **Daily Quests**.

1. Clicking **Quest title** focuses an empty input. The hint reads “Read 10 pages”. Type a different title, then clear it to see the hint again.
2. Tab moves from the title to **Priority** with a visible focus outline. The label focuses the control too. Choose each of 1, 2, 3 and 4. Changing priority should leave the typed title alone.
3. **Create quest** stays disabled. Enter in the title field should leave the page open without saving or reloading. Switching away and back may clear the draft.
4. Narrow the window and toggle the sidebar. Both controls should fit without horizontal scrolling.

## Lesson 5

Check the live draft message before submitting.

1. Open Daily Quests. The title starts empty, priority shows 1 and the message reads “Draft incomplete”. Typing only spaces keeps the same message.
2. Type “Walk” and expect “Draft ready” immediately. Choose priority 4. The title and ready message should stay visible.
3. Clear the title. Expect “Draft incomplete” and priority 4. Submission stays disabled until Lesson 6.

## Lesson 6

Run `npm run dev` and open **Daily Quests**.

1. With an empty or spaces-only title, **Create quest** stays disabled. Enter should neither reload the page nor create a quest.
2. Type `  Walk  `, choose 4 and click **Create quest**. Expect “Walk” with priority 4 under **Latest quest**. The form should reset to an empty title and priority 1.
3. Type “Read” and choose 2. “Walk” should still appear until you press Enter. Then “Read” with priority 2 replaces it without reloading. An invalid submission must leave that result intact.

## Lesson 7

Open **Daily Quests** with `npm run dev`. Expect an empty message.

1. Click to submit “Walk” at priority 4, then press Enter to submit “Read” at priority 2. Both rows should remain in that order. Each submission resets the form.
2. Add another “Walk” at priority 1. All three rows should be visible without duplicate key warnings. A spaces-only title must leave them unchanged.
3. Toggle the sidebar. The list stays. Leave the page and come back. The empty message returns because storage is still in memory.

## Each phase
- [ ] Run `npm run build` and report its actual output.
- [ ] Run unit tests if configured (e.g. `npm run test`).
- [ ] Plan a manual `npm run tauri dev` check where dependencies are installed.
- [ ] Test success cases and errors; no data disappears after reload.
- [ ] Check keyboard focus, buttons, basic navigation, 1366×768 width.
- [ ] Confirm no remote assets or API calls in production code.
- [ ] Update docs/DEVLOG.md, docs/ARCHITECTURE.md, relevant docs.

## Future offline release checks after storage and board features exist
- [ ] Install/build desktop app, disconnect Wi-Fi/Ethernet, restart app.
- [ ] Create/edit/delete Objective, Mission, Quest offline.
- [ ] Restart machine or app; confirm data persists.
- [ ] Drag quest across columns and inside a column; confirm persistence after restart.
- [ ] Backup export/import on **test data** with broken/invalid-file handling.
- [ ] If Arch build exists, test it on the actual 4 GB RAM laptop.
- [ ] Do not claim performance goals until RAM measured.
