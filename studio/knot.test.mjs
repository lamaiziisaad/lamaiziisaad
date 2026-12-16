import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";
import { geometry, point, sections } from "./knot.mjs";

test("the curve closes and sections are sorted from back to front", () => {
  const start = point(0);
  assert.ok(point(2 * Math.PI).every((x, i) => Math.abs(x - start[i]) < 1e-9));
  const slices = sections();
  assert.equal(slices.length, 278);
  for (const [i, s] of slices.entries()) {
    assert.ok(s.rx >= s.ry && s.ry > 0);
    if (i) assert.ok(s.z >= slices[i - 1].z);
  }
});

test("both the desktop and mobile covers use this exact geometry", () => {
  for (const size of ["", "-narrow"]) {
    const url = new URL(`../assets/signature${size}.svg`, import.meta.url);
    assert.ok(readFileSync(url, "utf8").includes(geometry()));
  }
});

test("invalid sample counts are rejected", () => {
  for (const n of [0, 1.5, Infinity, 5000]) assert.throws(() => sections(n), RangeError);
});
