---
name: lookci-design-options
description: Research how apps in the same niche solve a flagged design problem, then show 2–4 prototypes on a pick sheet and wait for the human's pick. Use when a lookci fix is a design choice (a `suggest` item, a swarm `design` verdict, a layout/spacing/colour/component/copy fix) or the user asks for a redesign.
---

# Design options

A design choice gets **evidence before taste**: look at what shipped apps in the same niche do, then prototype from that. The human picks; nothing changes until they do (D24, D29).

## 1. Frame the problem

Write down the **flagged element**: screen, what is wrong in one line, and its rect in pt from the frame tree (`x 16 y 412 w 358 h 44 pt`). Crop it from the `current` image (`screen {screen, kind: "current"}`) with 16 pt of margin; the PNG is in pixels, so multiply the rect and margin by the scale (PNG width ÷ root frame width in pt) first.

Name the **niche** in two words (`habit tracker`, `banking app`) and the **pattern** in two more (`settings row`, `empty state`, `paywall header`).

If the app repo has `.claude/skills/<repo>-design/SKILL.md`, read it: its rules bind every option. Without one, lookci's default rules ([`skills/lookci/design-rules.md`](../lookci/design-rules.md)) bind every option instead.

Done when you have the crop, the rect, the niche, the pattern and the rules that bind the options (the repo's design skill or the default rules).

## 2. Research the niche

Use the browser (your browse/web tools) on free public sources only:
- **App Store** (`apps.apple.com`) and **Google Play** (`play.google.com`) listings of the **category leader** and 2–3 **direct competitors**: their screenshots show shipped screens.
- The competitors' own websites and help pages, which often show the screen you need.
- The platform guideline for the pattern: Apple **HIG** or Material 3.

Save 3–6 **references** next to the run (`.lookci/runs/<id>/refs/`, which git ignores, resized to ≤ 600 px wide). For each, write one line: app, source URL, and the **one move worth stealing** (`Streaks: the time sits under the title, not beside it`).

Done when you have at least 3 references from at least 2 different apps, each with its source and the move worth stealing.

## 3. Build 2–4 prototypes

Each option is a **different bet**, not a colour swap: for example, restructure (stack the text), remove (move the badge out), or relocate (a detail screen). Each one:
- traces to at least one reference (`From: Streaks, HIG lists`);
- follows the rules from step 1;
- is plain HTML and inline CSS, showing only the affected component, at the real pt size.

Mark the option you would ship **Recommended**, with the reason in its trade-off.

Done when every option has a reference, a one-line trade-off and passes the rules from step 1, and exactly one option is Recommended.

## 4. Show the pick sheet

Write ONE self-contained HTML file (`.lookci/runs/<id>/options-<screen>.html`), laid out like the "It asks before it redesigns" section on the lookci site:
1. **The row it flagged:** the crop with its rect in pt and the one-line problem.
2. **What the niche does:** the reference thumbnails, each captioned with app, source and the move worth stealing.
3. **Its prototypes. Pick one:** cards A–D side by side, each with the prototype, its trade-off, its `From:` line and a `Pick A` label; the Recommended card is marked.
4. The status line: `Waiting for your pick. Nothing is changed yet.`

Show it with your HTML preview/render tool, or give the file path.

Done when the human can see the crop, the references and every option in one view.

## 5. Ask, then build only the pick

Ask with the question UI: one option per card, the Recommended one first, each with its trade-off. Implement only the pick, then go back to the lookci loop (re-capture, `review`).

Review mode: one sheet per screen. YOLO: fix the unambiguous items first, then one sheet with every open choice and one round of questions at the end.
