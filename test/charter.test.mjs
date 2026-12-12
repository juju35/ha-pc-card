// ha-* charter: no filled button (an outline on a see-through face; the main action or a danger with an outline in
// its colour), tiles with a 10 px radius and the confirmation at the top of the card.
import assert from "node:assert/strict";
import { test } from "node:test";
import { sources } from "./source.mjs";

const css = Object.values(sources).join("\n");
// The declarations of every CSS rule with this exact selector.
const rule = (sel) => [...css.matchAll(new RegExp(`(?:^|[\\s}])${sel.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")} \\{([^}]*)\\}`, "g"))].map((m) => m[1]).join(";");

test("charter: no filled button", () => {
  for (const sel of [".ab", ".ab.yes", ".seg", ".rb", ".rb.shutdown", ".wb"]) {
    assert.ok(rule(sel), `${sel} is styled`);
    assert.doesNotMatch(rule(sel), /background/, sel);
  }
  for (const sel of [".ab", ".rb"]) assert.match(rule(sel), /border: 1px solid color-mix\(in srgb, var\(--primary-text-color, #212121\) 18%, transparent\)/, sel);
  for (const sel of [".ab.yes", ".rb.shutdown", ".wb"]) assert.match(rule(sel), / 60%, transparent\)/, sel);
  for (const sel of [".ab", ".wb"]) assert.match(rule(sel), /border-radius: 18px/, sel);
});

test("charter: tiles with a 10 px radius", () => {
  assert.match(rule(".tile"), /border-radius: 10px/);
});
