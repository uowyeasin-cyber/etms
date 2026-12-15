import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import test from "node:test";

test("environment template contains only empty assignments and comments", () => {
  const template = readFileSync(
    new URL("../.env.example", import.meta.url),
    "utf8",
  );
  for (const line of template.split(/\r?\n/)) {
    assert.ok(
      /^(#.*|[A-Z_][A-Z0-9_]*=)?$/.test(line.trim()),
      "Unexpected template content",
    );
  }
});

test("Git excludes local settings and private keys but allows the template", () => {
  const ignored = [".env", ".env.local", ".env.production", "fixture.key"];
  const result = execFileSync(
    "git",
    ["check-ignore", "--no-index", ...ignored, ".env.example"],
    { encoding: "utf8" },
  );
  assert.deepEqual(result.trim().split(/\r?\n/), ignored);
});
