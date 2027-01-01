# Verification checklist

Use the [January plan](SECOND-BRAIN-JAN10.md#full-scope-and-acceptance-checks) for the full feature scope. Record branch, revision, platform, steps and observed results in the [development log](DEVLOG.md). Mark each behavior verified, partial or pending. A successful build alone proves neither runtime behavior nor offline readiness.

## Lesson 7

Use the installed dependencies. Run `npm run build` to check TypeScript and produce a frontend bundle. Use `npm run dev` to open **Daily Quests** with React development warnings enabled. Stop the local server with Ctrl+C. No native build is needed for this review.

1. Start with an empty message. Empty and spaces-only titles must be rejected. Enter must never reload the page.
2. Click to submit `  Walk  ` at priority 4. Verify the stored title is trimmed. Press Enter to submit “Read” at priority 2. Each action adds exactly one row and resets title and priority.
3. Add another “Walk” at priority 1. Expect Walk (4), Read (2), Walk (1) in order, with no duplicate key warnings or competing latest-quest preview. Invalid submissions must leave the list unchanged.
4. Toggle the sidebar. The list stays. Leave the page and return. Resetting is acceptable before storage. Once persistence is implemented, require the records to survive navigation and restart.

## Lesson 8

1. Run `node tests/quest-actions.test.mjs`. The helper starts at one passing test out of three. After implementation, expect three passes for duplicate titles, reopening and unknown IDs.
2. Run `npm run dev`. Open **Daily Quests** and enter Walk, Read and Walk again. Give both walks priority 4. Start with three unchecked boxes.
3. Click the second Walk's checkbox, in the third row. Only that box should be checked. Toggle the sidebar and add another quest. The same Walk should stay checked, with every title and priority unchanged.
4. Focus that checkbox with Tab and press Space to reopen it. All rows should now be unchecked. Verify the first Walk can change independently and there are no key warnings in the browser console.
5. Check the code for an ID assigned once per valid submission and a row key based on that stored ID. Stop Vite with Ctrl+C and run `npm run build` for the type check and frontend bundle.

## Lesson 9

1. Run `node tests/quest-edit.test.mjs`. The starter passes two of four checks because it always leaves the list unchanged. Aim for all four passes. Run `node tests/quest-actions.test.mjs` to check that completion still works.
2. Run `npm run dev` and create Walk (4), Read (2), Walk (4). Click Edit on the last row. Its title and priority should be prefilled. Opening the editor must leave the checkbox alone.
3. Change both fields and click Cancel. The list should still show the original three rows. Reopen the last row. The cancelled values should be gone.
4. Try a spaces-only title. Save should be disabled. Then enter `  Evening walk  ` and priority 1. Check the last Walk while the editor is open. The list should keep its original titles until Save.
5. Click Save. Expect Walk (4), Read (2), Evening walk (1), in that order. Only the last row should be checked. The editor closes. Verify the creation form still works separately.
6. Stop Vite with Ctrl+C and run `npm run build`. Storage is still in memory.

## Branch acceptance

Use the [branch schedule](PROJECT_PLAN.md#branches-and-deliverables) and the corresponding full checklist. Verify these representative flows before reporting a feature complete.

| Area | Evidence to collect |
| --- | --- |
| Quest actions | Edit, complete and reopen only the second Walk. Check recurrence, priorities, blocked work, cycle rejection, safe removal and independent scheduled dates and deadlines. |
| Storage and recovery | Restart offline. Preserve IDs, order, links and prior data after migrations. Simulate failed saves and loads. Restore every supported record type into a disposable profile, reject a corrupt backup without data loss and check automatic backups and manual transfer. |
| Goal planning | Reopen a 9×9 grid and trace one pillar through an Objective and Mission to a Quest. Check counts with zero tasks and safe handling of standalone and archived records. |
| Boards and calendar | Reorder with mouse and keyboard. Change a date around local midnight. Compare list, board, week and month after restart. |
| Daily workflow | Capture and convert once, reschedule explicitly, check two habits independently of quests and resume interrupted focus time without double counting. |
| Journal and vault | Use a disposable vault for missing files, edits, renames, conflicts, recovery and two-way writes. Check the heatmap, search, backlinks and graph. Read-only indexing is partial. |
| Reviews and learning | Reopen summaries without duplicates, snooze a reminder, compare ratings, distinguish missing days and check a recall question's source and next date. |
| Desktop | Verify local assets, startup options, one instance, keyboard access, command palette, settings and responsive navigation on both target systems. |

## January 11–14

- **January 11.** Run the available regression checks, build and rehearse upgrades and backup restoration. Use test data and keep an independent copy. A failed import must leave the original intact.
- **January 12.** Start packaged Windows and Arch Linux builds offline without Vite. On the 4 GB laptop record startup, idle and working memory, keyboard use and fit at 1366×768. Optimize measured bottlenecks and repeat measurements.
- **January 13.** Repair and retest failures one branch at a time, prioritizing data integrity, startup and core actions. Record unresolved issues and release risks.
- **January 14.** Prepare release artifacts, setup information, dependency versions, storage and vault paths, recovery instructions, branch status and pending work. Verify the handoff can be used offline before the subscription ends January 15.

## Application shell

1. Run `npm run build` and `git diff --check`. Inspect new files separately. Run `npm run preview` and open its local URL to inspect the production assets.
2. Check 1366×768 and 800×600. The welcome image and heading should fit, with Settings at the bottom. Try a 560×460 window and reload to check the compact default.
3. Select Dashboard, Harada Grid, Objectives, Missions, Daily Quests, Calendar, Journal, Reviews and Settings. Only Dashboard should show the welcome. Other headings should match the selected button. Exactly one item should be highlighted.
4. Collapse and expand with the header button. The selected page should survive the toggle. Hover over icons for labels. Use Tab and Shift+Tab to move focus, then Enter or Space to activate buttons. Look for a visible outline.
5. Reload and expect Dashboard again. Inspect the network panel for local assets only. Stop preview with Ctrl+C.
6. On each OS manually run `npm run tauri dev` when ready for a Rust build. Repeat steps 2–4 in the webview. Check system memory on the actual laptop. Test a packaged build with networking off before declaring offline support verified.

## Historical checks for Lessons 1–6

These describe earlier milestones. The active list supersedes the disabled-button and single-preview expectations below. The original test scripts for Lessons 1–3 reference files under `exercises/chapter-1/` absent from revision `d1699c3`. Record this as a test coverage gap. The historical results in [DEVLOG.md](DEVLOG.md) apply to the revisions tested then.

### Quest validation

The historical commands were `npm run test:lesson1` for the example quest, `npm run test:lesson2` for priority and `npm run test:lesson3` for a complete draft.

### Lesson 4

Run `npm run dev`, open the local address and choose **Daily Quests**.

1. Clicking **Quest title** focuses an empty input. The hint reads “Read 10 pages”. Type a different title, then clear it to see the hint again.
2. Tab moves from the title to **Priority** with a visible focus outline. The label focuses the control too. Choose each of 1, 2, 3 and 4. Changing priority should leave the typed title alone.
3. **Create quest** stays disabled. Enter in the title field should leave the page open without saving or reloading. Switching away and back may clear the draft.
4. Narrow the window and toggle the sidebar. Both controls should fit without horizontal scrolling.

### Lesson 5

Check the live draft message before submitting.

1. Open Daily Quests. The title starts empty, priority shows 1 and the message reads “Draft incomplete”. Typing only spaces keeps the same message.
2. Type “Walk” and expect “Draft ready” immediately. Choose priority 4. The title and ready message should stay visible.
3. Clear the title. Expect “Draft incomplete” and priority 4. Submission stays disabled until Lesson 6.

### Lesson 6

Run `npm run dev` and open **Daily Quests**.

1. With an empty or spaces-only title, **Create quest** stays disabled. Enter should neither reload the page nor create a quest.
2. Type `  Walk  `, choose 4 and click **Create quest**. Expect “Walk” with priority 4 under **Latest quest**. The form should reset to an empty title and priority 1.
3. Type “Read” and choose 2. “Walk” should still appear until you press Enter. Then “Read” with priority 2 replaces it without reloading. An invalid submission must leave that result intact.
