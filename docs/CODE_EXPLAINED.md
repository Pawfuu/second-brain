# Reading the application

## What npm run build does

Run `npm run build` from the project root to check whether the frontend is ready to package. `npm run` looks up a named script in [package.json](../package.json). In this project, `build` runs `tsc && vite build`.

1. **`tsc` checks TypeScript.** It reads [tsconfig.json](../tsconfig.json) and checks the code under `src/`. For example, if a calculator expects a number and receives the text `"5"`, TypeScript can report the mismatch. Here `noEmit` tells TypeScript to check without writing JavaScript files.
2. **`&&` means continue only if the first command succeeds.** When TypeScript reported the misspelled method name, the build stopped here. Old files in `dist/` can still be present after a failed check.
3. **`vite build` prepares the frontend.** Vite turns the app into HTML, JavaScript, CSS and assets in `dist/`. It leaves the source files alone. A successful run ends with a message like `✓ built in 496ms`. The time varies.

The Lesson 8 tests checked `toggleQuest` in isolation. They passed even when TypeScript found problems in the form and page. The browser check then verified that clicking a real checkbox updated the correct row. These are three different checks.

Use `npm run dev` to work on the live UI. Desktop packaging is a separate step with `npm run tauri build`, which also builds the Rust application.

## From startup to a visible page

1. `index.html` loads `src/main.tsx`. The `root` element is an empty place for React to draw. `createRoot` connects React to that element. `render` displays `<App />`. StrictMode adds development checks.
2. A **component** is a function that describes part of the screen. The HTML-like syntax in its return value is JSX. A `.tsx` file combines JSX with TypeScript.
3. `App.tsx` exports App as the default, so `main.tsx` can import it without braces. `Sidebar` and `Dashboard` are named exports and use braces on import. `import type` brings in a compile-time description without adding a runtime value.
4. `useState<Page>("Dashboard")` gives App a current value and a setter. The angle brackets restrict the value to the page names in `navigation.ts`. The separate `collapsed` state is a boolean. Its initial function reads the window width once on mount, leaving later changes to the user.
5. `Dashboard.tsx` imports the local landscape. The empty `alt` lets screen readers skip decoration. The brand in `public/layers.svg` is also the browser tab icon.

## Follow one click

Imagine choosing Journal.

- **Props** are inputs to a component. App passes the selected page, sidebar mode and `onSelect` function to Sidebar. The type `(page: Page) => void` means the function accepts one page name and the caller needs no return value.
- `navigation.map` creates a group for each menu section. An inner `map` creates its buttons. A unique `key` helps React match a button across renders. `as const` preserves the exact names so a typo can be caught during type checking.
- The **event handler** `onClick={() => onSelect(page)}` waits for the click. For Journal it calls the setter App supplied with the name Journal.
- React runs App again using the new state. The header changes, Sidebar sets `aria-current` on Journal and the main area shows one placeholder. The expression `condition ? a : b` chooses a single branch. Choosing Dashboard mounts the welcome component again.
- Collapsing the sidebar flips a separate boolean. `!collapsed && page` shows button text only while expanded. The accessible name stays available, and hovering over a compact button shows its title.

All of this happens in React. There is no Rust command or save operation for changing pages.

## Styling and layout

- `App.css` loads Tailwind with `source("./")`, relative to this stylesheet. Tailwind scans `src/`, keeping lesson and documentation examples out of generated CSS. `@theme` names shared colors. `@apply` groups utilities that would otherwise be repeated.
- `className` puts CSS classes on a JSX element. For example, `flex` places children in a row by default and `flex-1` lets a child fill remaining space.
- `min-w-0` allows the main column to shrink. `min-h-0` and `overflow-auto` allow the content to scroll without pushing away the header. Settings uses extra space above it to stay near the bottom.
- `Icon.tsx` selects a path from a typed dictionary. `currentColor` makes the drawing inherit a button's color. The same `aria-current` attribute that identifies the active page also triggers the amber style.

## Lesson 4 — From page to form

Selecting **Daily Quests** makes `App.tsx` render `DailyQuests.tsx`. The page uses `<QuestForm />` to place a smaller React component below its heading. Edit [QuestForm.tsx](../src/features/quests/QuestForm.tsx) to change what appears inside the form.

- **JSX** lets you put tags in a component's return value. In `<span>{exampleQuest.title}</span>`, braces read a value from your Lesson 1 object. The import gives `quest` the local name `exampleQuest`.
- **Form** groups related controls. A `span` displays text. An `input` lets you type, and a `select` offers a choice for each `option` inside it. JSX closes an input with `/>`.
- **Labels** tell people what each control does. A label's `htmlFor` matches the control's `id`. Clicking the label then focuses the control. Its `name` identifies the field in form data.
- **Placeholder** text is a hint that disappears when you type. The browser can keep track of edits while the form is on screen. There is no React state or submit handler in this lesson.

## Lesson 5 — React state and draft validation

`useState` gives a component a current value and a function to update it. For example, a volume control could start with `const [volume, setVolume] = useState(5)`. Calling `setVolume(8)` asks React to render again with the new value.

A **controlled field** displays the state through `value`. When you edit it, `onChange` receives an event. Its `target.value` holds the new text, even for a dropdown showing numbers. Your priority validator expects a number.

Each render can calculate the status from the two fields. The `output` element displays that result. Keeping only the editable values in state avoids a separate status that could get out of sync.

## Lesson 6 — Submit a quest

The draft changes as you type. The latest quest should change only on a successful submission. `Quest | null` describes the two possible states of that result. Before the first submission, `null` means there is nothing to show yet.

Clicking the submit button and pressing Enter in the title field both trigger the form's `onSubmit` event. Calling the event's `preventDefault()` method stops the browser from navigating away. The existing `isReady` value tells you whether to accept the draft.

## Lesson 7 — Keep a list of quests

### What we are building and why

Submit “Walk”, then “Read”. You should see both quests in that order. With only a **Latest quest** preview, “Read” replaces “Walk”. We need a place to keep both entries while Daily Quests is open.

There are two ideas here. Read **Part A** to understand how the form tells the page about a submission. Read **Part B** to understand how the page keeps previous entries and displays them. The examples are separate from the project. You can read the results without installing anything or changing the app.

### Part A — How can the form tell the page what happened?

[DailyQuests.tsx](../src/pages/DailyQuests.tsx) displays [QuestForm.tsx](../src/features/quests/QuestForm.tsx) inside it. That makes the page the **parent** and the form its **child**. The form knows when someone submits. The page needs that information to show the list.

React calls the inputs a parent gives a child **props**. One input can be a function. A function you give to other code so it can call you back is a **callback**. The page can supply the function before the user has typed anything. The form decides when to call it.

#### A calculator with a callback

In this JavaScript example, the calculator doubles a number. The caller chooses how to show the answer. Read `report(value * 2)` as “multiply the value by two, then give that result to the function called report.”

```js
function printAnswer(answer) {
  console.log(answer);
}

function double(value, report) {
  report(value * 2);
}

double(6, printAnswer);
```

**Expected console output** is `12`. You can run the block in a browser console.

1. In the last line, `6` becomes `value`. The function `printAnswer` becomes `report`.
2. The name `printAnswer` passes the function along. Adding parentheses, as in `printAnswer(12)`, calls it immediately.
3. Inside `double`, `report(12)` calls the supplied function. `console.log` prints the answer.

Now read the existing type `onCreate: (quest: Quest) => void` from the form.

| Part | Meaning |
| --- | --- |
| `onCreate:` | The prop is named `onCreate`. The colon introduces its type. |
| `(quest: Quest)` | The function receives one input named `quest`. Its shape is defined by the [Quest type](../src/features/quests/quest.ts). |
| `=> void` | In a TypeScript **type**, the arrow points to the return type. The caller does not need a returned value. |

The type describes a function. It does not run one. In Second Brain the callback carries the submitted quest to the page.

#### Reading React syntax with a volume button

Here is a standalone React example in TypeScript with JSX, the tag syntax used in `.tsx` files. Imagine a volume button that needs a starting number from its parent and remembers clicks.

```tsx
import { useState } from "react";

type VolumeProps = { start: number };

function Volume({ start }: VolumeProps) {
  const [level, setLevel] = useState<number>(start);

  function turnUp() {
    setLevel(level + 1);
  }

  return <button onClick={turnUp}>{level}</button>;
}

export default function Demo() {
  return <Volume start={2} />;
}
```

**Expected screen in a React preview rendering `Demo`** is a button showing **2**. One click changes it to **3**. A second click shows **4**.

Read from the bottom, where the parent uses the child.

| Expression | How to read it |
| --- | --- |
| `export default function Demo()` | This file makes `Demo` its main component for another file to import. |
| `<Volume start={2} />` | Display `Volume` with the number 2 as its `start` prop. JSX braces evaluate JavaScript. Quotes around `"2"` would give text. |
| `type VolumeProps = { start: number }` | Give a name to the description of an object with a numeric `start` property. |
| `{ start }: VolumeProps` | React supplies a props object. **Destructuring** takes out its `start` property by name. With an ordinary parameter called `props`, you could read `props.start`. |
| `import { useState } from "react"` | Bring in React's `useState` function. It's a **hook**, a function a component calls at its top level to use a React feature. This one gives it memory between renders. |
| `useState<number>(start)` | The angle brackets give TypeScript a type argument. A **generic** function can work with different types. Here the state holds a number. The parentheses supply the actual starting value. |
| `const [level, setLevel]` | `const` names values. Square brackets unpack the two results by position. First comes the value for this render, then the function that asks React to update it. |
| `onClick={turnUp}` | Give React a function to call on a click. Calling `setLevel` asks React to render again, so `{level}` shows the updated number. |

In Daily Quests, the **draft** belongs to the form while the **submitted entries** belong to the page that displays them. Moving responsibility for shared state to a parent is called **lifting state up**.

### Part B — How does one value become a list of rows?

An **array** holds multiple values in order. An empty array is written `[]`. In a TypeScript type such as `number[]`, the brackets mean “an array whose items are numbers.” Read `Quest[]` the same way. An empty array has no first item for TypeScript to inspect, so an explicit type is useful.

#### Keeping the previous values

Imagine adding a starting temperature to a set of measurements. The square brackets create a new array. Inside them, `...` is **spread syntax**. It puts the individual entries from an existing array into the new one.

```js
const readings = [12, 15];
const withStart = [10, ...readings];
console.log(readings);
console.log(withStart);
```

**Expected browser console output**

```text
[12, 15]
[10, 12, 15]
```

Notice the unchanged first line. The location of `...` determines the order. React needs a new array when the list changes. Changing an array already held in state can leave the screen showing old data.

When a new value depends on the old one, a React setter can receive a function. For example, in the volume demo, `setLevel(previous => previous + 1)` asks React to give that function the latest pending level. The function returns the next level. Starting at 2, one click still gives 3. Here `=>` creates a function that runs, unlike the arrow in a type declaration.

#### From a loop to an arrow function to map

Suppose a shop doubles each price. A loop can visit each item and put its result in a fresh array. The array method `.map()` handles those steps for you. It calls a function once for each entry and collects the returned values in order.

```js
const prices = [3, 5];
const fromLoop = [];
for (const price of prices) {
  fromLoop.push(price * 2);
}

function doublePrice(price) {
  return price * 2;
}

console.log(fromLoop);
console.log(prices.map(doublePrice));
console.log(prices.map(price => price * 2));
```

**Expected browser console output** is `[6, 10]` on all three lines.

- `for ... of` takes one value at a time. `push` adds to the end of the new local array. It would change the original if used directly on state.
- `prices.map(doublePrice)` gives the method a named callback, like the calculator example. The dot accesses a function that belongs to the array.
- `price => price * 2` is an **arrow function**. The left side names the input. The expression on the right is returned automatically. If you use a block of statements in braces after the arrow, write `return` explicitly.

In React, the result for each item can be JSX. A `ul` groups a list and an `li` displays one entry. The callback can receive a second input, the **index**, which starts at 0. A React `key` helps match each row to its previous appearance. Titles can repeat. Positions work temporarily here because new entries only go at the end. Use stable IDs before adding reordering or deletion.

#### Choosing what to show

**Conditional rendering** means choosing which content appears. In `condition ? a : b`, the question mark introduces the true result and the colon introduces the false result. These two ways of choosing a message work in a browser console.

```js
const scores = [];
if (scores.length === 0) {
  console.log("No scores");
} else {
  console.log("Scores available");
}
console.log(scores.length === 0 ? "No scores" : "Scores available");
```

**Expected output** is `No scores` twice. `.length` counts items and `===` checks equality without converting types. In the app the two choices are an empty message and a list.

### How a quest moves through the app

Follow one “Walk” submission through the verified Lesson 7 implementation.

1. [DailyQuests.tsx](../src/pages/DailyQuests.tsx) displays the form and supplies a callback. The page keeps the submitted entries.
2. [QuestForm.tsx](../src/features/quests/QuestForm.tsx) holds the text and priority while the user types. [quest-draft.ts](../src/features/quests/quest-draft.ts) checks whether the draft is ready.
3. On a valid submission, the form gives one quest to the callback. The page updates its list. The form clears its own fields.
4. React renders the updated page. The earlier rows remain visible together with “Walk”. No database is involved.

### Practical tasks

These were the learner's Lesson 7 tasks, verified on January 2. The mentor supplied the callback type and list container.

1. **Page state.** Keep every submitted quest in creation order. Preserve previous entries when a new quest arrives.
2. **Form communication.** Connect the two components so each valid submission reaches the page once. Keep the existing validation and reset behavior.
3. **List display.** Show an empty message or one row per quest with its title and priority. Retire the separate latest-quest preview and its state once the list works.

### Expected behavior

| Action | What you should see |
| --- | --- |
| Open Daily Quests | An empty message |
| Click to submit “Walk” at priority 4 | One row and a reset form |
| Press Enter to submit “Read” at priority 2 | “Walk” followed by “Read” |
| Add “Walk” at priority 1 | Three rows, including both walks |
| Try a spaces-only title | The same three rows |
| Toggle the sidebar, then leave Daily Quests and return | Toggling keeps the rows. Leaving the page clears them. |

### Verification commands

From the project root, run `npm run dev`. Open the local URL it prints, select **Daily Quests** and try the [manual checks](TEST_PLAN.md#lesson-7). Stop the server with Ctrl+C. Run `npm run build` to check TypeScript and bundle the frontend. A successful build alone cannot tell you whether both submissions appeared.

### Common mistakes

| Symptom | What to inspect |
| --- | --- |
| The editor flags a symbol or points to the next line | **Syntax.** Read the surrounding expression in small pieces. Check where each pair of delimiters begins and ends. |
| TypeScript says a value has the wrong type | **Types.** Compare what the function expects with what it receives. Is it one item, a list or a function? |
| An action runs as soon as the page appears | **Timing.** Check whether you passed a function or called it while rendering. |
| A second submission makes the first disappear | **Logic.** Trace which entries are present before and after the update. |
| The list has entries but no rows appear | **Rendering.** Check what the callback returns for one item. |

## Lesson 8 — Complete and reopen one quest

### What we are building and why

Create **Walk**, **Read**, then another **Walk**. Checking the second Walk should mark only that row done. Unchecking it should reopen it. Both walks may even have the same priority. How can the app tell them apart?

This lesson has two ideas. Give each entry a **stable ID**, then **update one entry without changing the previous state**. The list still lives in memory while Daily Quests is open.

### Part A — A name can repeat, an ID should not

Think of two library copies of the same book. They share a title but each has a different barcode. Moving a book to another shelf never changes its barcode. Likewise, a row's position can change while its ID stays the same.

JavaScript provides `crypto.randomUUID()` to generate an identifier on your device. A UUID is a long string designed to be unique. You can call this function offline. Read the expression in three pieces.

| Part | Meaning |
| --- | --- |
| `crypto` | A built-in browser object. No package or import is needed. |
| `.randomUUID` | The dot selects a function on that object. |
| `()` | Run the function now, with no arguments. Calling it again generates a fresh value. |

Try this in the browser console on the local Vite page.

```js
const bookA = crypto.randomUUID();
const bookB = crypto.randomUUID();
const borrowed = bookA;
console.log(bookA === bookB);
console.log(bookA === borrowed);
```

**Expected console output**

```text
false
true
```

`===` compares the two values. The first comparison checks two separately generated strings. The second checks a string against the same value we kept under another name.

**In Second Brain**, a valid submission creates one quest. That's when it needs its ID. React may render the page many times. Reuse the stored ID as the row's `key` each time. A key helps React recognize the row. Your code also needs the ID to locate the right object. A title can repeat and an array index describes a position.

### Part B — Change a copy and keep the original

React state represents what the screen looked like for a particular render. If you edit an object directly, an earlier array may still point to that same object. A new array alone doesn't protect the objects inside it.

In Lesson 7, square brackets and `...` copied array entries. Inside **object braces**, `...` copies properties. Later properties with the same name take precedence. Try this in the browser console.

```js
const postcard = { city: "Taipei", color: "blue" };
const reprint = { ...postcard, color: "green" };
console.log(postcard.color);
console.log(reprint.city, reprint.color);
```

**Expected console output**

```text
blue
Taipei green
```

- The braces after `=` create an object. The colon pairs a property name with its value.
- `...postcard` brings the original properties into the new object. The later `color` replaces only the copy's color.
- This is a shallow copy. The examples here use plain strings and numbers, so no nested objects need copying.

**In Second Brain**, the old quest should remain unchanged. Use the `map` idea from [Lesson 7](#from-a-loop-to-an-arrow-function-to-map). Imagine a loop that must produce one result per incoming quest, even when the quest is unaffected. This time the result of each step is a quest object. Your separate rendering loop still produces JSX.

### From a checkbox to the screen

1. [QuestForm.tsx](../src/features/quests/QuestForm.tsx) already validates the draft. The new quest carries its ID through the existing `onCreate` callback.
2. [DailyQuests.tsx](../src/pages/DailyQuests.tsx) owns the array. A user checks a row. That row supplies the ID for the change.
3. [quest.ts](../src/features/quests/quest.ts) describes the data and contains the `toggleQuest` starter. It receives the current array and a target ID and returns the next array. This lets you test the behavior without a browser.
4. React renders the updated state. A checkbox uses `checked` for its true/false value, much like the title field uses `value` for text. Its `onChange` callback runs when the user changes it. Read the checkmark from the quest's status so there is only one record of completion.

### Your three tasks

The mentor prepared a disabled checkbox, a helper that currently returns its input unchanged, and tests. Work in this order.

1. **Identity.** Add a required string ID to the `Quest` type and a fixed sample ID to the example in `quest.ts`. Give each valid submission a fresh ID in `QuestForm.tsx`. Use that stored ID for the row key in `DailyQuests.tsx`. Remove the index parameter if it becomes unused.
2. **Behavior.** Implement `toggleQuest` in `quest.ts`. For this lesson, use the two statuses `"not_started"` and `"done"`. A second toggle must reverse the first. Preserve IDs, titles, priorities, order and all other rows. An unknown ID leaves the contents unchanged. The starter calls the parameter `_id` because TypeScript allows an unused parameter with a leading underscore. You can rename it once you use it.
3. **Interaction.** Connect the checkbox in `DailyQuests.tsx` to the current status and your helper. Use the page's existing state setter. Enable the checkbox once connected. Leave the submission and reset behavior intact.

### Expected behavior and checks

Run these commands from the project root.

| Command | What to check |
| --- | --- |
| `node tests/quest-actions.test.mjs` | Run three checks. The starter passes the unknown-ID check. After task 2, all three should pass. |
| `npm run dev` | Try the [two Walks check](TEST_PLAN.md#lesson-8). Only the second Walk changes. Press Ctrl+C when finished. |
| `npm run build` | TypeScript checks the fields and callbacks, then Vite bundles the app. |

### Common mistakes

| Symptom | First thing to inspect |
| --- | --- |
| TypeScript reports a missing property | Check every place that constructs a `Quest`, including the sample. |
| Both walks change | Check what identifies the selected row. |
| A row disappears | Check what your array callback returns for an unaffected item. |
| The second click does nothing | Compare the two possible starting statuses. |
| The unit tests pass but the UI fails | Check the ID passed by the clicked row and where the checkbox gets its `checked` value. |

## Lesson 9 — Edit a quest

### What we are building and why

Imagine two quests called “Walk”. The second is already done. You want to rename it “Evening walk” and change its priority without losing its checkmark. While typing, you should also be able to change your mind and click **Cancel**.

There are two ideas to practice. Keep a temporary **edit draft** and choose **which fields** to save. Your existing ID lets you find the right quest even after the title changes.

### Part A — Keep a draft until Save

A draft is a temporary copy. In a drawing app, you might try a new pen size before applying it. Run this example in a browser console.

```js
const pen = { color: "blue", size: 2 };
let preview = { ...pen, size: 5 };
console.log(pen.size, preview.size);
preview = null;
console.log(pen.size, preview);
```

**Expected output**

```text
2 5
2 null
```

- `let` allows a variable to be reassigned. The original `pen` stays available.
- `{ ...pen, size: 5 }` creates a separate object. The later value overrides the copied size.
- `null` means there is no preview. Discarding the copy leaves the original size alone.

In React, use a state setter to replace the draft. The TypeScript type `Quest | null` means “either a quest or no open editor.” The vertical bar separates the choices. In `useState<…>(…)`, angle brackets describe the allowed type and parentheses hold the initial value. This is the same pattern you used for the latest quest in Lesson 6.

Only show the editor while a draft exists. In JSX, `condition && content` shows the content when a condition is true. For example, `true && "Preview"` produces `"Preview"` in the browser console. With `false`, React displays nothing for that expression. This also keeps you from reading properties of `null`.

### Part B — Save only the fields the user edited

Suppose someone changes the pen color while the size preview is open. Saving the entire old preview would also restore the old color. Try this independent browser-console example.

```js
const currentPen = { color: "red", size: 2 };
const oldPreview = { color: "blue", size: 5 };
const result = { ...currentPen, size: oldPreview.size };
console.log(result.color, result.size);
```

**Expected output** is `red 5`. The dot in `oldPreview.size` reads one property. Starting with the current object preserves its other values.

In Daily Quests, the title and priority are editable. The current ID and completion status must survive a save. Try checking a quest while its editor is open to see why this matters.

### Follow an edit

1. [DailyQuests.tsx](../src/pages/DailyQuests.tsx) owns the list and will hold one temporary draft. The Edit button identifies the selected row.
2. The two editor controls update that draft. The separate creation form should keep its own values.
3. [quest-draft.ts](../src/features/quests/quest-draft.ts) already checks titles and priorities. Reuse `canCreateQuest` for edits.
4. On Save, [quest.ts](../src/features/quests/quest.ts) receives the latest list and the draft. The page uses the returned list to render the result. Cancel only discards the draft.

### Your tasks

The mentor prepared a helper stub, tests, a disabled Edit button and a hidden editor. The behavior is yours.

1. **Save one edit.** Implement `editQuest` in `quest.ts`. Match by ID, trim the new title and apply the new priority. Keep all other data and the original order. Invalid input or an unknown ID must leave the contents unchanged. Use the Lesson 8 tests as a reminder about protecting previous state.
2. **Open and cancel.** In `DailyQuests.tsx`, add one draft in state. Open it from the chosen row, replace the hidden placeholder with conditional rendering and connect both fields. Cancel should close the editor without changing the list.
3. **Save.** Disable Save for invalid input. Use your helper with the latest list, then close the editor after a valid save. Editing must never create a second entry. Keep the existing checkbox behavior.

### Expected behavior and verification

Run `node tests/quest-edit.test.mjs` to check the helper. Then run `npm run dev` and try the [Lesson 9 browser checks](TEST_PLAN.md#lesson-9). You should be able to cancel, then edit only the second Walk and keep its current checkmark. Stop Vite with Ctrl+C and run `npm run build` to check types and bundle the frontend.

### Common mistakes

| Symptom | Where to look |
| --- | --- |
| A title changes before Save | Check whether typing updates the list or the draft. |
| TypeScript says a value might be null | Check when the editor reads its fields. |
| Editing also toggles the checkmark | Keep the Edit button outside the checkbox label. |
| Save loses a recent completion | Check which object's status survives the edit. |
| Priority fails validation | Review what type a dropdown gives you in Lesson 5. |

## Reusing Lessons 1–3

The [historical lesson tests](TEST_PLAN.md#historical-checks-for-lessons-16) imported your production code from `src/features/quests/`. The mentor used `Pick` to describe a draft using just the title and priority fields from `Quest`. Your `canCreateQuest` function checks the trimmed title and calls your `isValidPriority` function. The form uses the result for its live draft message.

In the three lesson commands, `&&` runs the TypeScript check only after the value tests pass. `--ignoreConfig` isolates the file from the app config, `--noEmit` prevents output files, `--strict` enables checks and `--skipLibCheck` skips checking library declarations. The target and module options describe modern JavaScript running under Node. Lesson 3 uses `--allowImportingTsExtensions` so Node and TypeScript can use the same explicit file paths.

## Commenting policy
Use comments to explain **why**, important **what**, edge cases, and relationships. Avoid clutter such as `// increments i` above `i++`. JSON configuration files cannot contain standard comments; put their explanation in docs/ARCHITECTURE.md instead.
