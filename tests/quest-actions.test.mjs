import assert from "node:assert/strict";
import test from "node:test";
import { toggleQuest } from "../src/features/quests/quest.ts";

function sampleQuests() {
  // Freeze both levels so an accidental edit to the previous state fails here.
  return Object.freeze([
    Object.freeze({ id: "a", title: "Walk", priority: 4, status: "not_started" }),
    Object.freeze({ id: "b", title: "Read", priority: 2, status: "not_started" }),
    Object.freeze({ id: "c", title: "Walk", priority: 4, status: "not_started" }),
  ]);
}

test("only the second Walk becomes done, even with identical titles and priorities", () => {
  const before = sampleQuests();
  const after = toggleQuest(before, "c");
  assert.deepEqual(after, [
    before[0],
    before[1],
    { id: "c", title: "Walk", priority: 4, status: "done" },
  ]);
});

test("reopening a quest leaves another completed quest alone", () => {
  const before = Object.freeze([
    Object.freeze({ id: "a", title: "Walk", priority: 1, status: "done" }),
    Object.freeze({ id: "b", title: "Walk", priority: 1, status: "done" }),
  ]);
  assert.deepEqual(toggleQuest(before, "a"), [
    { id: "a", title: "Walk", priority: 1, status: "not_started" },
    before[1],
  ]);
});

test("an unknown ID leaves the list unchanged, including an empty list", () => {
  const before = sampleQuests();
  assert.deepEqual(toggleQuest(before, "missing"), before);
  assert.deepEqual(toggleQuest([], "missing"), []);
});
