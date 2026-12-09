import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { parse } from "yaml";

test("CI example uploads the hidden .lookci folders", () => {
  const wf = parse(readFileSync(new URL("../examples/github-actions.yml", import.meta.url), "utf8"));
  const uploads = Object.values(wf.jobs).flatMap((job: any) => job.steps)
    .filter((s: any) => String(s.uses).startsWith("actions/upload-artifact") && String(s.with?.path).startsWith(".lookci"));
  assert.ok(uploads.length >= 2);
  // upload-artifact v4.4+ skips hidden files unless told otherwise, so these would upload nothing
  for (const s of uploads) assert.equal(s.with["include-hidden-files"], true, s.name);
});

test("swarm skill covers every stored concern and the design passes (D28)", async () => {
  const { CONCERNS } = await import("../src/store.ts");
  const skill = readFileSync(new URL("../skills/lookci-swarm/SKILL.md", import.meta.url), "utf8");
  for (const c of CONCERNS) assert.match(skill, new RegExp("^\\| `" + c + "` \\|", "m"), `concern table row for ${c}`);
  for (const pass of [/squint/i, /three weakest details/i, /-design\/SKILL\.md/]) assert.match(skill, pass);
});

test("design-options skill researches the niche, then shows a pick sheet (D29)", () => {
  const skill = readFileSync(new URL("../skills/lookci-design-options/SKILL.md", import.meta.url), "utf8");
  assert.match(skill, /^---\nname: lookci-design-options\ndescription: .+\n---/);
  for (const must of [/App Store/, /Google Play/, /-design\/SKILL\.md/, /Recommended/, /Waiting for your pick\. Nothing is changed yet\./]) assert.match(skill, must);
  const lookci = readFileSync(new URL("../skills/lookci/SKILL.md", import.meta.url), "utf8");
  assert.match(lookci, /skills\/lookci-design-options\/SKILL\.md/);
});

test("default design rules: a catalog of measurable slop tells every design skill falls back to (D30)", () => {
  const read = (p: string) => readFileSync(new URL("../skills/" + p, import.meta.url), "utf8");
  const rules = read("lookci/design-rules.md");
  const ids = [...rules.matchAll(/^\| `([a-z0-9-]+)` \| [DSJ] \|/gm)].map(m => m[1]);
  assert.ok(ids.length >= 20, `${ids.length} rules`);
  assert.equal(new Set(ids).size, ids.length, "rule ids are unique");
  for (const p of ["lookci-swarm/SKILL.md", "lookci-design-options/SKILL.md", "lookci-design-grill/SKILL.md"]) assert.match(read(p), /lookci\/design-rules\.md/, p);
  assert.match(read("lookci-swarm/SKILL.md"), /no design skill: set a direction with lookci-design-grill/);
  const grill = read("lookci-design-grill/SKILL.md");
  assert.match(grill, /^---\nname: lookci-design-grill\ndescription: .+\n---/);
  assert.match(grill, /-design\/SKILL\.md/);
  assert.match(read("lookci-design-grill/template.html"), /^<!doctype html>/);
  assert.match(read("lookci/SKILL.md"), /skills\/lookci-design-grill\/SKILL\.md/);
});

test("interaction feedback: source and flow rules, a feedback map in the grill (D31)", () => {
  const read = (p: string) => readFileSync(new URL("../skills/" + p, import.meta.url), "utf8");
  const rules = read("lookci/design-rules.md");
  const kinds = new Map([...rules.matchAll(/^\| `([a-z0-9-]+)` \| ([A-Z]) \|/gm)].map(m => [m[1], m[2]]));
  for (const id of ["haptic-spray", "haptic-double", "haptic-raw-vibrate", "press-state-missing", "alert-for-everything", "sound-without-optin"]) assert.equal(kinds.get(id), "C", id);
  for (const id of ["dead-tap", "loading-blank", "toast-for-visible-effect"]) assert.equal(kinds.get(id), "F", id);
  for (const id of ["spinner-for-known-shape"]) assert.equal(kinds.get(id), "S", id);
  for (const id of ["haptic-silent-outcome", "error-in-toast"]) assert.equal(kinds.get(id), "J", id);
  assert.ok(!kinds.has("disabled-no-reason"), "deferred until the frame tree keeps enabled");
  assert.match(rules, /\*\*C\*\* means/);
  assert.match(rules, /\*\*F\*\* means .*never adds a tap/);
  assert.match(read("lookci-swarm/SKILL.md"), /kind C .*app source/);
  assert.match(read("lookci-design-grill/SKILL.md"), /\*\*Feedback map:\*\*/);
});
