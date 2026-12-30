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

**Lifting state up** means moving shared data to a common parent. Here the page will own submitted quests and the form will keep its draft. The page passes a function down through the `onCreate` prop. The form calls it with one valid quest. The type `(quest: Quest) => void` means the caller expects no result.

React needs a new array when you add an item. For example, `[...colors, "green"]` copies the existing colors and adds one. `map` turns each item into a row. See the sidebar for a working example.

Repeated titles are valid. For this append-only list, positions stay stable, so an index can serve as a temporary key. Give quests stable IDs before adding deletion or reordering.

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
