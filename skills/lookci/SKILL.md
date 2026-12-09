---
name: lookci
description: Visual review of real iOS and Android app screens through the lookci MCP tools, in YOLO (fix everything) or Review (human picks fixes) mode. Use after changing anything a user can see in a mobile app (UI code, styles, copy, layout, assets), before opening a PR, or when asked whether a screen changed.
---

# lookci

lookci captures the app's screens and compares them with baselines a human accepted. You find and fix; a human accepts.

## Mode

Read `mode:` in `lookci.yml`. The user's words win: "review mode" is `review`, "yolo" is `yolo`. Default `yolo`.

## Pipeline

1. **Capture:** `capture {affectedSince: "<base branch>"}` (or `{screens: [...]}`). Done when you hold a run id.
2. **Diff:** `diff {}`. Done when every screen is `unchanged`, or `CHANGED`, `NEW` and `MISSING` screens are listed. Capture stays serial on one device.
3. **Review:** `review {runId}`. One changed screen: act on its lines, and run the `lookci-swarm` `design` passes on it yourself. More than one: run the `lookci-swarm` skill, which returns the same findings plus verdicts.
4. **Task list:** merge into ONE list, numbered per screen:
   `#n  <screen>  <severity>  <concern>  <rect>  <note> → <proposed fix>`
   - `suggest` is taste. List it as a suggestion, never as a bug.
   - A user's gradient or brand colour is intentional; skip it. `style.allow` in `lookci.yml` names the allowed styles.
   - A skipped check: say why and resolve it before calling the run clean.
5. **Act** per mode below.
6. **Intended change:** a screen that changed on purpose gets `explain_intent {screen, note}` with one sentence a reviewer can check against the image ("Save renamed to Submit per issue #12").
7. **Close** with exactly: "Baselines unchanged. When you're happy, run `lookci accept` (human only)." When you have a shell, offer the review page instead: run `lookci review --serve --run <id>` in the background, give the human the printed URL, and wait for it to exit. Its `declined: <screen> — <note>` lines are fix requests: act on them like task-list items; `accepted:` lines are done. Never fetch or post to that URL yourself: the decision is the human's.

## YOLO

1. Print the task list.
2. Implement every non-`suggest` fix. Implement `suggest` items only when the user asked for them (lookci.yml has no key for it).
3. `capture {screens: [<affected>]}`, then `review` again. Repeat up to 3 loops, until no non-`suggest` finding remains.
4. For each changed screen, call `screen {screen, kind: "compare"}` and show the image inline in chat. With no baseline, `compare` errors: show `kind: "annotated"` instead.
5. One summary line per screen: "fixed #1 #3, left #2 (suggest)".

## Review

Per changed screen, in order:
1. `screen {screen, kind: "annotated"}`, shown inline, then its `#n` items.
2. Ask the human which to fix. Use your question UI when you have one (Claude Code: AskUserQuestion, `multiSelect: true`, one option per `#n`); otherwise print a numbered prompt and wait.
3. Implement only the chosen items, recapture that screen, show `kind: "compare"`.
4. Move to the next screen.

## Design choices

A fix is a design choice when more than one answer is reasonable: layout, spacing, colour, component, copy tone, any `suggest` item, or a redesign the user asked for. The human picks it. Follow [`skills/lookci-design-options/SKILL.md`](../lookci-design-options/SKILL.md): research how the same niche solves it, build 2–4 prototypes from those references, show the pick sheet, ask, and implement only the pick. Skip it only if the user said not to ask.

**Direction before fixes.** When the `design` verdict says `no design skill` (slop found against lookci's default rules, [`design-rules.md`](design-rules.md)), the app has no direction yet, so single fixes would only trade one generic look for another. Offer [`skills/lookci-design-grill/SKILL.md`](../lookci-design-grill/SKILL.md) first: it sets the direction with the human and writes the repo's `<repo>-design` skill. Then re-run the `design` passes against that skill and take each remaining choice through design options.

## Rules

- lookci boots and shuts down its own devices; don't run parallel captures or builds.
- Run `lookci accept` never. Edit `.lookci/baselines/` never. Call `explain_intent` for a regression never; fix it.
- `⚠ unstable: never settled` means the screen kept moving. Add `waitForAnimationToEnd` before its `takeScreenshot`, or ask the human to mask the element in `lookci.yml`.
- `No baselines for fingerprint …` means this device has no accepted screens yet. Say so; it is not a failure.
