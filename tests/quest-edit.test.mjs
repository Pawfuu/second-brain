import assert from "node:assert/strict";
import test from "node:test";
import { editQuest } from "../src/features/quests/quest.ts";

// Both walks have the same title and priority. Only their IDs distinguish them.
const quests = Object.freeze([
  Object.freeze({ id: "a", title: "Walk", priority: 4, status: "not_started" }),
  Object.freeze({ id: "b", title: "Read", priority: 2, status: "not_started" }),
  Object.freeze({ id: "c", title: "Walk", priority: 4, status: "not_started" }),
]);
const draft = Object.freeze({ ...quests[2], title: "  Evening walk  ", priority: 1 });

test("edits just the selected Walk, trims its title and preserves order", () => {
  assert.deepEqual(editQuest(quests, draft), [
    quests[0],
    quests[1],
    { id: "c", title: "Evening walk", priority: 1, status: "not_started" },
  ]);
});

test("saving an older draft keeps a completion made while the editor was open", () => {
  const latest = Object.freeze([
    quests[0], quests[1], Object.freeze({ ...quests[2], status: "done" }),
  ]);
  assert.deepEqual(editQuest(latest, draft), [
    quests[0],
    quests[1],
    { id: "c", title: "Evening walk", priority: 1, status: "done" },
  ]);
});

test("blank titles and invalid priorities leave all rows unchanged", () => {
  for (const change of [{ title: "  " }, { priority: 0 }, { priority: 2.5 }, { priority: 5 }]) {
    assert.deepEqual(editQuest(quests, { ...draft, ...change }), quests);
  }
});

test("an unknown ID never adds a quest", () => {
  assert.deepEqual(editQuest(quests, { ...draft, id: "missing" }), quests);
  assert.deepEqual(editQuest([], draft), []);
});
