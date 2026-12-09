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
