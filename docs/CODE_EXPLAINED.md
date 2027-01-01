# Reading the application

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

Follow one “Walk” submission through the intended design. This describes the goal of the open TODOs.

1. [DailyQuests.tsx](../src/pages/DailyQuests.tsx) displays the form and supplies a callback. The page keeps the submitted entries.
2. [QuestForm.tsx](../src/features/quests/QuestForm.tsx) holds the text and priority while the user types. [quest-draft.ts](../src/features/quests/quest-draft.ts) checks whether the draft is ready.
3. On a valid submission, the form gives one quest to the callback. The page updates its list. The form clears its own fields.
4. React renders the updated page. The earlier rows remain visible together with “Walk”. No database is involved.

### Practical tasks

Continue from your existing edits. The mentor supplied the callback type and list container. The implementation is yours.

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

## Reusing Lessons 1–3

The tests in `exercises/chapter-1/` import your production code from `src/features/quests/`. The mentor used `Pick` to describe a draft using just the title and priority fields from `Quest`. Your `canCreateQuest` function checks the trimmed title and calls your `isValidPriority` function. The form uses the result for its live draft message.

In the three lesson commands, `&&` runs the TypeScript check only after the value tests pass. `--ignoreConfig` isolates the file from the app config, `--noEmit` prevents output files, `--strict` enables checks and `--skipLibCheck` skips checking library declarations. The target and module options describe modern JavaScript running under Node. Lesson 3 uses `--allowImportingTsExtensions` so Node and TypeScript can use the same explicit file paths.

## Earlier planning example for a future phase

The following original design note illustrates a possible future update helper. It is outside the application and independent of the Chapter 1 exercise.


```ts
// Status must be one of the three exact column names used by our data model.
type QuestStatus = 'not_started' | 'in_progress' | 'done';

type Quest = {
  id: string;             // Stable ID, used to find the correct quest.
  title: string;          // Visible task name.
  status: QuestStatus;    // Which board column displays this quest.
};

// Pure function: receives existing quests and returns a NEW list after one status change.
// A pure function is easy to test without Tauri or a database.
export function changeQuestStatus(
  quests: Quest[],
  questId: string,
  nextStatus: QuestStatus,
): Quest[] {
  return quests.map((quest) => {
    // Other tasks stay unchanged, including their original object references.
    if (quest.id !== questId) return quest;

    // The spread syntax copies quest fields instead of mutating React state directly.
    return { ...quest, status: nextStatus };
  });
}
```

- `type` defines shape/allowed values; it doesn't create runtime data.
- `.map()` visits each Quest and builds a new array.
- The `if` condition ensures we edit only the matching ID.
- `{ ...quest, status: nextStatus }` copies one object and overrides status.
- **This helper alone doesn't save to SQLite.** The UI event handler must invoke a repository update and correctly handle success/errors before reflecting durable persistence.

## Commenting policy
Use comments to explain **why**, important **what**, edge cases, and relationships. Avoid clutter such as `// increments i` above `i++`. JSON configuration files cannot contain standard comments; put their explanation in docs/ARCHITECTURE.md instead.
