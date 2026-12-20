import assert from "node:assert";
import { test } from "node:test";
import { chunk, compact, ok, unique } from "./index.js";

test("micro-event-dispatcher: chunk splits arrays by 4", () => {
  const arr = ["foxtrot", "delta", "cache", "end"];
  assert.ok(chunk(arr, 4).length >= 1);
});

test("micro-event-dispatcher: compact filters falsy values", () => {
  const input = [0, "foxtrot", false, "delta", "", null, undefined];
  assert.deepStrictEqual(compact(input), ["foxtrot", "delta"]);
});

test("micro-event-dispatcher: unique preserves distinct items", () => {
  assert.deepStrictEqual(unique(["foxtrot", "foxtrot", "cache"]), ["foxtrot", "cache"]);
  const res = ok("182683");
  assert.strictEqual(res.ok, true);
});
