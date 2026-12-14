import { test } from "node:test";
import assert from "node:assert/strict";
import { validate } from "../src/index.js";

const fd = (o) => { const f = new FormData(); for (const [k, v] of Object.entries(o)) f.set(k, v); return f; };
const ok = { Ime: "Ana", email: "ana@example.com", "Sporočilo": "Zanima me reformer.", _t: "1000" };

test("veljavno sporočilo", () => { const r = validate(fd(ok), 10_000); assert.equal(r.fields.Ime, "Ana"); });
test("honeypot = spam", () => assert.equal(validate(fd({ ...ok, botcheck: "on" }), 10_000).spam, true));
test("prehitro = spam", () => assert.equal(validate(fd(ok), 2000).spam, true));
test("manjka sporočilo", () => assert.equal(validate(fd({ ...ok, "Sporočilo": " " }), 10_000).error, "manjka"));
test("slab e-mail", () => assert.equal(validate(fd({ ...ok, email: "ana@" }), 10_000).error, "email"));
test("predolgo", () => assert.equal(validate(fd({ ...ok, Ime: "x".repeat(101) }), 10_000).error, "predolgo"));
test("brez prelomov v imenu (header injection)", () => assert.equal(validate(fd({ ...ok, Ime: "Ana\r\nBcc: x@y.z" }), 10_000).fields.Ime, "Ana Bcc: x@y.z"));
