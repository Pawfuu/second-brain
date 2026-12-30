import assert from "node:assert/strict";
import test from "node:test";
import { quest } from "../../src/features/quests/quest.ts";
import { canCreateQuest } from "../../src/features/quests/quest-draft.ts";

test("accepts the reading quest from Lesson 1", () => {
  assert.equal(canCreateQuest(quest), true);
});

test("accepts text with spaces around it", () => {
  assert.equal(canCreateQuest({ title: "  Read 10 pages  ", priority: 4 }), true);
});

test("rejects empty and whitespace-only titles even with a valid priority", () => {
  for (const title of ["", "   ", "\t\n"]) {
    assert.equal(canCreateQuest({ title, priority: 1 }), false);
  }
});

test("rejects invalid priorities even with a valid title", () => {
  for (const priority of [0, 2.5, 5]) {
    assert.equal(canCreateQuest({ title: quest.title, priority }), false);
  }
});
