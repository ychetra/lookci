---
name: lookci-design-grill
description: Set an app's design direction with its owner and write it down as the repo's `<repo>-design` skill. Use when lookci flags slop and the app repo has no `.claude/skills/<repo>-design/SKILL.md`, before a new app's first screens, or when the user asks for a redesign or a design direction.
---

# Design grill

You are the **art director**: the owner picks taste, you bring evidence and a point of view. Every option they see is a rendered sample traced to real references, never a word like "modern" or "clean". The first idea is the average one, the one every generated app already has: push past it at steps 1 and 3. Works for any stack (SwiftUI, Compose, Flutter, React Native, web): the output is rules and tokens, and step 5 maps the tokens onto the stack's own theme file.

The **floor** under every direction is lookci's default rules, [`skills/lookci/design-rules.md`](../lookci/design-rules.md): a direction that breaks one is slop with a new palette.

## Steps

1. **Brief.** Read the repo's theme or token file if one exists (`Theme.swift`, `Color.kt`/`Theme.kt`, `theme.dart`, `tokens.ts`, CSS variables); a value already chosen there stays chosen unless the owner reopens it. Write the app's one job, platform and audience in one sentence each, then the **thesis**: the one feeling the product should leave, and what the design sacrifices to get it (density, colour, ornament, speed). If lookci flagged slop, list those findings: the thesis answers them. Done when the thesis rules out at least one reasonable-looking direction.
2. **References.** Pull 6–9 real screens from free public sources: App Store and Google Play screenshots of 2–3 direct competitors and the category leader, plus the **canon** below. Save them in the app repo under `design/refs/`, resized to ≤ 600 px wide before you look at them, and write `design/refs/NOTES.md`: per screen, app, source URL and the one move worth stealing. Done when each direction in step 3 can trace to two or more saved references.
3. **Directions.** Copy [`template.html`](template.html) next to the run and reshape it to the app's real screens at platform width (390 for phones), images by path. Fill three directions, each a different bet on the thesis (a different answer to what to sacrifice), never a palette swap of one layout: edit each `.dN` token block, the label, the refs line, and the screen with the product's real copy and real layout. Then **critique** before the owner sees anything: put each render beside its references; squint until text blurs and check one focal point holds; count it against the floor; name the three weakest details per direction (alignment, spacing rhythm, type pairing, colour weight, copy); fix them and render again. Mark one `(Recommended)`, with the reason tied to the thesis. Show the sheet with your HTML preview or render tool, or give the file path. Done when one critique pass finds nothing worth fixing, every direction holds the floor, and the three read as different products at a glance.
4. **Grill.** Ask in rounds with the question UI, the Recommended option first, each option a short label plus one plain line (the rendered sheet is the visual):
   1. Direction (A / B / C, or a mix: "B's type with A's chrome").
   2. Accent colour and typeface pairing.
   3. Density, corner radius, motion.
   4. Dark mode treatment and the one primary button.
   5. Feedback: which events get a haptic, and whether the app plays any sound.
   Then render the merged pick once, light and dark, at phone width. Done when the owner says yes to that render.
5. **Write it down.** Create `.claude/skills/<repo>-design/SKILL.md` in the app repo with five sections:
   - **Source of truth:** the theme/token file path.
   - **References:** `design/refs/` and its `NOTES.md`.
   - **Rules:** 6–8 rules from the picks, each **countable** on a screenshot, the way lookci's swarm checks them: `type sizes: 13, 15, 17, 28 only`, `radius 12 on cards, 999 on chips`, `accent #C2552D on at most 1 element per screen`, `one filled button per screen`. A rule the owner did not pick falls back to the floor.
   - **Feedback map:** one row per event the app has (tap, selection change, success, error, destructive action, long wait) → its haptic (the platform's semantic name, or none), its visual (pressed state, skeleton, inline message, toast with Undo) and its sound (none unless the owner wants one, behind a setting). Start from the policy in the default rules' interaction feedback section, and ask the owner only where it leaves a choice.
   - **Check before done:** capture with lookci, run `review` and the swarm `design` passes, fix every broken rule.
   Extend the repo's existing theme file with the new tokens (create one only if none exists, in the stack's own format), and list every value that changes existing screens. Done when the skill and tokens exist in the repo and every rule names a number, a hex value or a count.
6. **Hand-off.** End with one question, naming the screens:
   - **Build now (Recommended):** commit the skill, tokens and refs, then fix the flagged screens through the lookci loop; each fix that is still a choice goes through [`lookci-design-options`](../lookci-design-options/SKILL.md).
   - **Commit only:** commit the design files; build later.
   - **Tweak first:** reopen one grill round.
   - **Stop here:** leave everything uncommitted.
   Act on the answer in the same session.

## Canon

Calm, confident references to pull from beside the competitors:

- **Mobile:** Things 3, Apple Reminders / Weather / Notes, Airbnb, Revolut, Headspace, Arc Search.
- **Web:** linear.app, vercel.com, stripe.com, raycast.com, apple.com, rauno.me.
- **Galleries:** minimal.gallery, godly.website, land-book.com.
