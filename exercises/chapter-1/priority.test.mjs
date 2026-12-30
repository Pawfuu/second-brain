import assert from "node:assert/strict";
import test from "node:test";
import { isValidPriority } from "../../src/features/quests/priority.ts";

test("a quest accepts only whole priorities from 1 through 4", () => {
  for (const value of [1, 2, 3, 4]) {
    assert.equal(isValidPriority(value), true, `Expected ${value} to be valid`);
  }
  for (const value of [0, 5, -1, 2.5, 3.9, NaN, Infinity]) {
    assert.equal(isValidPriority(value), false, `Expected ${value} to be invalid`);
  }
});
