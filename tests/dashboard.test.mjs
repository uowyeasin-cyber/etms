import test from "node:test";
import assert from "node:assert/strict";
import { staff, tasks, report } from "../src/features/demo.ts";

test("demo attendance and task totals reconcile with the dashboard", () => {
  const [headcount, present, absent, leave, completed, progress, pending] =
    report.map(([, n]) => n);
  assert.equal(headcount, present + absent + leave);
  assert.equal((100 * present) / headcount, 93.75);
  assert.equal((100 * completed) / (completed + progress + pending), 75);
});
test("sample task owners appear in the directory", () => {
  const names = new Set(staff.map(([name]) => name));
  for (const [, owner] of tasks) assert.ok(names.has(owner));
});
