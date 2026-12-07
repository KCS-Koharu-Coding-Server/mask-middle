import test from "node:test";
import assert from "node:assert/strict";
import maskMiddle from "../index.js";

test("masks the middle with the default settings", () => {
  assert.equal(maskMiddle("1234567890"), "123****890");
  assert.equal(maskMiddle("Koharu"), "K****u");
});

test("supports custom visible character counts", () => {
  assert.equal(maskMiddle("1234567890", { start: 2, end: 2 }), "12******90");
  assert.equal(maskMiddle("1234567890", { start: 0, end: 0 }), "**********");
});

test("supports a custom mask", () => {
  assert.equal(maskMiddle("1234567890", { mask: "#" }), "123####890");
  assert.equal(maskMiddle("1234567890", { mask: "[hidden]" }), "123[hidden][hidden][hidden][hidden]890");
});

test("supports Unicode characters", () => {
  assert.equal(maskMiddle("가나다라마바사"), "가나***바사");
  assert.equal(maskMiddle("😀😁😂😃😄"), "😀***😄");
});

test("supports numbers", () => {
  assert.equal(maskMiddle(1234567890), "123****890");
});

test("does not change very short strings", () => {
  assert.equal(maskMiddle(""), "");
  assert.equal(maskMiddle("a"), "a");
  assert.equal(maskMiddle("ab"), "ab");
  assert.equal(maskMiddle("abc", { start: 2, end: 2 }), "abc");
});

test("rejects nullish values", () => {
  assert.throws(() => maskMiddle(null), TypeError);
  assert.throws(() => maskMiddle(undefined), TypeError);
});

test("validates options", () => {
  assert.throws(() => maskMiddle("hello", { start: -1 }), RangeError);
  assert.throws(() => maskMiddle("hello", { end: 1.5 }), RangeError);
  assert.throws(() => maskMiddle("hello", { mask: "" }), TypeError);
});
