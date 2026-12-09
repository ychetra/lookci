---
name: lookci-swarm
description: Swarm review of changed screens with a few parallel subagents, one per concern (top, bottom, overflow, pixel, slop, design), over the lookci MCP tools. Use from the lookci pipeline's review step when more than one screen changed, or when asked for a swarm or multi-agent screen review.
---

# lookci swarm

You are the lead. Capture stays serial on one device, and lookci boots and shuts down its own devices. Subagents read stored artifacts only. lookci finds and stores; a human accepts. The `lookci` skill handles the mode (YOLO or Review); you return its input.

## Steps

1. **Capture and diff** per the `lookci` skill, steps 1–2 (`affectedSince` first). Done when you hold the **changed pairs**: each `CHANGED` or `NEW` screen with its run id. A matrix capture has one run per device and variant; the same screen on two devices is two pairs.
2. **Read the cache:** no pairs means skip to step 5. Otherwise `review {runId, screens: [<changed>]}` per run. Each `cached  <screen>  <concern>  <note>` line is a verdict on identical pixels, tree, baseline and masks: reuse it. Done when you hold every (run, screen, concern) with no `cached` line. Cached ones are never re-reviewed, except `design`: its note contains `skill <sha8>` (first 8 hex of `shasum -a 256` of the **rule source**), and a cached `design` line without the current tag is a miss. The rule source is the app repo's `.claude/skills/<repo>-design/SKILL.md` when it exists, else lookci's default rules, [`skills/lookci/design-rules.md`](../lookci/design-rules.md). Put the current tag, which source it is (`repo` or `default`) and its countable rules in the `design` brief.
3. **Fan out** only when at least two pairs still need review. ONE message, at most 3 subagents, grouped as in the table. Use 6 (one per concern) only for 6 or more pairs. Run them on the cheapest capable model (Haiku or Sonnet in Claude Code; the host's small fast tier elsewhere). Give each the brief below with only its concern's findings and `annotated` images. Done when all have returned.
4. **Store verdicts:** `review {runId, verdicts: [{screen, concern, note}]}` for every returned verdict. Done when each pair from step 2 shows a `cached` line.
5. **Merge:** hand the findings and verdicts back to the `lookci` skill, step 4 (one numbered task list per screen, headed by device and variant for a matrix). A verdict `regression` becomes a task; `intended` goes to `explain_intent`; `ok` adds nothing except its `suggest` notes, which become suggestions.

## Concerns

| Concern | Default group of 3 | `review` checks | Look at |
| --- | --- | --- | --- |
| `top` | edges | `insets`, `overlap` | Status bar, safe area, header: content under the notch, title truncation. Findings starting in the upper half |
| `bottom` | edges | `insets`, `overlap` | Tab bar, home indicator, keyboard, floating button over the last row. Findings starting in the lower half |
| `overflow` | overflow | `clipped`, `layout`, `a11y` | Clipping, truncation, text past its container, misaligned edges; largest on small phones and the large-text variant |
| `pixel` | taste | `pixel` | Changed regions vs baseline: icons, colours, images |
| `slop` | taste | `contrast`, `a11y`, `copy`, `emoji-icon`, `placeholder-copy`, `vague-error` | Contrast, tap targets, labels, doubled or placeholder copy, emoji icons |
| `design` | taste | none | Weak design, not broken UI: the four passes below |

## Subagent brief

> You review `<concerns>` of lookci run `<runId>`, screens `<screens>`, through the lookci MCP tools `review` and `screen` only. Call `review {runId, screens, checks: [<checks>]}` and keep only your concern's findings; when your concerns have no checks (`design` alone), skip this call. Fetch `screen {screen, kind: "annotated"}` per screen (`compare` or `diff` for `pixel`, `current` for `design`) and look for: `<look at>`. Return one line per screen: `<screen>  <ok|intended|regression>  <severity>  <rect in pt>  <element and issue in one sentence>`. `suggest` findings are taste: report them as `ok` with the note. A user's gradient or brand colour, or anything in `style.allow`, is intentional.

### `design` passes

On `screen {screen, kind: "current"}`. Return one line per failed pass, each with its own verdict, severity, rect and the skill tag from the brief at the start of its sentence; store them together as the screen's one `design` note, one line per pass. In step 5 each `regression` line is a task and each `suggest` line a suggestion. Passes:

1. **Squint:** view the screen as a blurred thumbnail. The hierarchy still reads and there is exactly one focal point; two competing focal points or a flat grey page fails (`regression`, warn).
2. **Three weakest details:** judge it as a top studio's design lead would and name the three weakest details across alignment, spacing rhythm, type pairing, colour weight and copy (`suggest`, one line each).
3. **Rule check:** count against each rule from the brief's rule source and quote both numbers: `4 type sizes, skill allows 3`, `radius 12 and 20, skill says 12`, `accent on 3 elements, skill allows 1`, `#5B5BD6 is not a token`. With the repo's design skill, a broken rule is `regression`, warn. With the default rules, each hit is `suggest` with its rule id (`gradient-wash: purple-to-blue fill behind the header`), and the screen gets one more `suggest` line: `no design skill: set a direction with lookci-design-grill`.
4. **Interaction feedback:** rules of kind C read the app source, read-only (grep and read, no edits), for the files that draw this screen, and cite `file:line` in place of a rect. Rules of kind F read the flow file and compare the run's two captures around one tap the flow already makes; never add a tap. Same severity as pass 3. shortcut: C hits ride the screen's pixel cache, so a source-only change keeps the old verdict; add a source hash to the tag if that misleads.

A verdict `note` is that line minus the screen name, under 2000 characters.

## Rules

- Subagents hold `review` and `screen`, and the `design` subagent may also read the app source and flow files for pass 4; the lead alone runs `capture`, builds, simulators, `explain_intent` and code edits. `lookci accept` stays with the human.
- One screen needing review: the lead reads its findings directly and runs the `design` passes itself, storing the verdict as in step 4.
