import test from "node:test";
import assert from "node:assert/strict";
import { listBookmarklets, runBookmarklet, createBookmarkletUrl } from "../bookmarklets.js";

test("lists the available bookmarklets", () => {
  assert.equal(listBookmarklets().length, 6);
});

test("rejects an unknown bookmarklet", () => {
  assert.throws(() => runBookmarklet("missing"), /Unknown bookmarklet/);
});

test("builds a bookmarklet URL", () => {
  assert.match(createBookmarkletUrl("pageMetadata"), /^javascript:/);
});
