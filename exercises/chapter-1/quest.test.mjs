import assert from "node:assert/strict";
import test from "node:test";
import { quest } from "../../src/features/quests/quest.ts";

// Strict equality checks the value and its type. Each test checks one field.
test("title matches the reading task", () => {
  assert.equal(quest.title, "Read 10 pages");
});

test("priority is the number 2", () => {
  assert.equal(quest.priority, 2);
});

test("status marks the quest as not started", () => {
  assert.equal(quest.status, "not_started");
});
