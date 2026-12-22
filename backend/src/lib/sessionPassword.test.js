import test from "node:test";
import assert from "node:assert/strict";
import { clearTries, hashPassword, isValidPassword, takeTry, verifyPassword } from "./sessionPassword.js";

test("password must be a string of 6 to 128 characters", () => {
  for (const bad of [undefined, null, 123456, ["a", "b", "c", "d", "e", "f"], "12345", "a".repeat(129)]) {
    assert.equal(isValidPassword(bad), false);
  }
  assert.equal(isValidPassword("123456"), true);
  assert.equal(isValidPassword("a".repeat(128)), true);
});

test("only the right password verifies", async () => {
  const hash = await hashPassword(" secret1 ");
  assert.ok(!hash.includes("secret1"));
  assert.notEqual(hash, await hashPassword(" secret1 "));
  assert.equal(await verifyPassword(" secret1 ", hash), true);
  assert.equal(await verifyPassword("secret1", hash), false);
  assert.equal(await verifyPassword(undefined, hash), false);
  assert.equal(await verifyPassword("secret1", undefined), false);
});

test("blocks a key for a minute after 5 tries", () => {
  for (let i = 0; i < 5; i++) assert.equal(takeTry("s:u", 0), true);
  assert.equal(takeTry("s:u", 59_999), false);
  assert.equal(takeTry("s:other", 59_999), true);
  assert.equal(takeTry("s:u", 60_000), true);
});

test("clearing resets the count", () => {
  for (let i = 0; i < 5; i++) takeTry("s:c", 0);
  clearTries("s:c");
  assert.equal(takeTry("s:c", 0), true);
});
