# Research: anti-slop design catalog (screenshot + frame tree)

Date: 2026-12-09. Scope: **design-taste tells** of AI-generated mobile screens that an agent can measure on what lookci has (a PNG and a frame tree of role, label and rect in pt). No source code, fonts, colour tokens or CSS. The accessibility and insets work (contrast, targets, truncation, overlap, safe areas, emoji-as-icons, placeholder data, vague errors) lives in [mobile-mcp-and-antislop.md](mobile-mcp-and-antislop.md) §4 and is not repeated here.

All wording below is ours. Thresholds marked *(proposal)* are lookci's own starting numbers, not from a source.

## Sources

Star counts and licences come from the GitHub API on 2026-12-09.

| Key | Source | Stars | Licence |
| --- | --- | --- | --- |
| IMP-det | [pbakaus/impeccable](https://github.com/pbakaus/impeccable): detector catalog `crates/live/assets/antipatterns.json` (62 rules) and `crates/core/src/checks/rules.rs` | 124,271 | Apache-2.0 |
| IMP-floor | impeccable [`skill/reference/craft-floor.md`](https://github.com/pbakaus/impeccable/blob/HEAD/skill/reference/craft-floor.md) | | |
| IMP-ios / IMP-and | impeccable [`skill/reference/ios.md`](https://github.com/pbakaus/impeccable/blob/HEAD/skill/reference/ios.md), [`android.md`](https://github.com/pbakaus/impeccable/blob/HEAD/skill/reference/android.md) | | |
| IMP-nat | impeccable [`skill/reference/audit.native.md`](https://github.com/pbakaus/impeccable/blob/HEAD/skill/reference/audit.native.md) | | |
| HD | [heydamir/unslop](https://github.com/heydamir/unslop): [`skills/unslop/references/signs.md`](https://github.com/heydamir/unslop/blob/HEAD/skills/unslop/references/signs.md), `SKILL.md`, `visuals.md` | 27,932 | CC-BY-4.0 |
| UA | [erkamyaman/unslop-anything](https://github.com/erkamyaman/unslop-anything): README, [`reference/tells.md`](https://github.com/erkamyaman/unslop-anything/blob/HEAD/skills/unslop-anything/reference/tells.md) (§1–6), detector (45 rule ids) | 3,435 | MIT |
| FD | [anthropics/skills `skills/frontend-design/SKILL.md`](https://github.com/anthropics/skills/blob/HEAD/skills/frontend-design/SKILL.md) | 206,094 | no repo SPDX; skill says "terms in LICENSE.txt" |
| TS | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill): `references/copy-tells.md`, `icons.md`, `gate.md` | 127,347 | MIT |
| HM | [Nutlope/hallmark](https://github.com/Nutlope/hallmark): [`references/gates.md`](https://github.com/Nutlope/hallmark/blob/HEAD/skills/hallmark/references/gates.md) (gate numbers below) | 68,720 | MIT |
| HIG / M3 | [HIG tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars), [M3 navigation bar](https://m3.material.io/components/navigation-bar/guidelines), [M3 type scale](https://m3.material.io/styles/typography/type-scale-tokens). Thresholds here are taken from IMP-ios / IMP-and, not re-fetched | | |

## Classes

- **D**: the frame tree alone decides it (rects, roles, labels); deterministic and cheap.
- **S**: needs screenshot pixels inside or around node rects, but the result is still a count or a measure.
- **J**: judgement; goes to the swarm or a human.

Pixel rules (all S rows): sample only inside or around node rects, and **mask image/photo nodes** first, so user content (photos, avatars, maps) is not read as the app's palette.

## Catalog

### Colour and surface

| id | Class | Tell | How to measure | Threshold | Mobile note | Sources |
| --- | --- | --- | --- | --- | --- | --- |
| `slop-hue-gradient` | S | Purple/violet to blue or pink gradient, or cyan on dark, used as decoration | For each container rect of 25% screen width or more, sample a line of pixels along its long axis; fit hue at both ends | End hues both in the 190–330° band, hue span > 30°, covering ≥ 10% of the screen *(proposal)*. A flat violet primary also counts (see note) | On mobile the tell is often a **template theme** rather than a gradient: Flutter `deepPurple` seed, Android Studio `Purple40`. Count a violet (hue 255–300°) primary fill on ≥ 2 controls | IMP-det `ai-color-palette`; HD signs; UA `slop-gradient`, `template-theme`; HM 2a; TS icons "violet rule" |
| `gradient-text` | S | Text filled with a gradient | Inside text-node rects, take glyph pixels (pixels far from the local background); compute hue range | Hue range > 40° across glyphs (HM's single-hue guard) | Same on every stack | IMP-det `gradient-text`; HM 2b; UA `gradient-text`; HD signs |
| `glow-and-wash` | S | Coloured glow around elements, radial halos, blurred blobs behind content | Ring of 4–24pt around a node rect: saturated colour whose lightness falls off smoothly outward; or a low-frequency saturated region with no node over it | Glow ring chroma above background by a clear margin over ≥ 8pt; any blob ≥ 15% of screen area *(proposal)* | Common on dark onboarding/paywall screens; iOS system materials are blur, not glow: do not flag a neutral blur | IMP-det `dark-glow`, `radial-halo`, `radial-spotlight-glow`; UA `glow-shadow`, `decorative-blob`; HM 29; HD signs |
| `empty-gradient-picture` | S | A large gradient block standing in for an image, with nothing in it | Container or image rect with no child nodes, low pixel entropy and a smooth gradient | Rect ≥ 40% screen width and ≥ 120pt tall *(proposal; HM uses 300×200px at desktop)* | Typical "hero card" on home screens | HM 81 |
| `accent-overuse` | S | The accent colour everywhere instead of once or twice | Cluster saturated fill colours of non-image nodes; count nodes and area carrying the dominant accent | Accent > 5% of screen area (HM warns at 5%, fails at 8%), or accent on > 2 non-navigation elements (HD "once or twice") | **Exempt** the selected tab and the nav tint: iOS wants one tint for all interactive elements (IMP-ios). Count fills, not tinted text links | HD SKILL + signs; HM 23; IMP-ios `ios-color-single-tint` |
| `text-tint-sprawl` | S | Many near-identical tints of one hue used for text | Median glyph colour per text node; cluster by ΔE < 5 | > 3 neutral text tints on one screen (HD's fix is 3 text roles) | System secondary/tertiary label colours already give 3 roles on iOS and Android | HD signs |
| `template-palette` | S | A palette that matches a known generated look | Background lightness and hue from the largest surface; accent hue from `accent-overuse` | Cream paper (L ≥ 90, hue 55–105°) with clay accent (hue 15–55°); or near-black (#0B0B0B–#161616) with one acid-green/vermilion accent and white text | Light grey-white with one blue/black accent is UA's "new default": score it together with `card-kit` and `icon-tile-rows`, never alone | FD calibration traits 1–2; HM 65; IMP-det `cream-palette`; HD "template look"; UA §6 |

### Type

Font size is estimated from single-line text-node height (height ≈ 1.2–1.3 × size). See open question 1.

| id | Class | Tell | How to measure | Threshold | Mobile note | Sources |
| --- | --- | --- | --- | --- | --- | --- |
| `type-size-sprawl` | D | Too many text sizes on one screen | Take single-line text nodes (height < 1.6 × the smallest text height); cluster heights with 1pt tolerance | > 5 distinct sizes on one screen *(proposal)* | M3 has 15 named roles and iOS 11 text styles, but one screen uses few of them. Hand-picked sizes are the tell (IMP-and) | HD signs; IMP-and; UA §6 |
| `flat-type-steps` | D | Headings barely bigger than body: no hierarchy | Ratio between adjacent size clusters, and between `heading` nodes and the body cluster | Any step < 1.25× (IMP-det) | iOS large title (34pt) vs body (17pt) passes easily, so a fail means a hand-rolled header | IMP-det `flat-type-hierarchy`; UA §6 "one size and weight for every job" |
| `tracked-caps-label` | D | Small uppercase labels (section labels, eyebrows, chips) | Label matches `^[^a-z]*[A-Z]{2}[^a-z]*$`, ≤ 4 words, height at or under the body cluster | ≥ 1 non-button caps label above a heading or section (HM 67 treats it as a floor) | **Exempt** M2-era Android buttons (all caps by default) and legacy iOS grouped-table section headers. Letter-spacing itself needs pixels (S) | HM 67; FD; UA `tracked-caps-label`; HD signs; IMP-det `wide-tracking` |
| `accent-word` | S | One word in a heading set apart by colour, weight or italic | Inside a `heading` rect, cluster glyph colours along x; a minority span of 1–3 words | Any, outside a single declared brand moment (HM 38iii guard) | Common in onboarding titles | FD; HM 38i, 38iii; UA `accent-word` |

### Layout and composition

| id | Class | Tell | How to measure | Threshold | Mobile note | Sources |
| --- | --- | --- | --- | --- | --- | --- |
| `centred-stack` | D | Everything stacked on the centre axis | Share of text and button nodes whose x-centre is within 2pt of the screen centre and narrower than 90% of the width | > 60% of nodes on a content screen *(proposal)* | **Exempt** empty states, login, onboarding and paywalls, where centring is the norm. UA: a list would be faster | HD signs (landing); UA §6; HM 6b |
| `spacing-rhythm` | D | Same gap everywhere (between items and between sections alike), or uneven gaps inside one list | Vertical gaps between consecutive siblings; group by parent | Across sections: coefficient of variation < 0.1 over ≥ 6 gaps *(proposal)*. Within one list: row height or gap spread > 2pt for rows of equal content | 4pt grid, with 2pt nudges allowed (HD). Off-grid values are covered in the prior doc | IMP-det `monotonous-spacing`; HM 9, 59; HD signs; UA §6 |
| `heading-rhythm` | D | Heading sits as close to the content above as to its own content | For each `heading` (or section label): gap above ÷ gap below | Fail < 1.0 (IMP-floor: more space above than below); warn < 2.0 (HM 71). HD's own numbers are 24 above, 8 below | iOS grouped lists set this natively, so a fail points to a custom section | IMP-floor; IMP-det `heading-rhythm`; HM 71; HD SKILL |
| `nested-cards` | S | Card inside a card | Detect filled or bordered rects from pixels (edges at node bounds); find one contained in another with both having a border or fill change | Any containment of 2 card surfaces, except an image inside a card | iOS inset grouped lists inside a card count | HM 4 (floor); IMP-det `nested-cards`; IMP-floor; UA `nested-cards` |
| `cramped-box` | S | Text crammed against the inside of its card or pill | Container edge from pixels; distance to the nearest text-node rect inside | Side padding < max(8pt, 0.5 × text size), top/bottom < 4pt (HM 72); IMP-det wants ≥ 8, ideally 12–16 | Screen-edge gutters are in the prior doc; this row is container padding only | IMP-det `cramped-padding`, `edge-flush-cards`; HM 72 |
| `radius-monoculture` | S | One corner radius on everything regardless of size, or everything a pill | Estimate the corner radius of each detected container from the pixel curve at its corners | ≥ 4 containers in ≥ 2 size classes sharing one radius ±1pt; or radius ≥ height/2 on containers taller than 56pt *(proposal)* | Nested radius should be outer − padding (HD). Pills are right for small controls (IMP-floor) | FD trait 4; UA §6; HD signs + tokens; IMP-floor |
| `chrome-heavy` | D | Bars, banners and toolbars eat the screen | Sum the heights of nav bar, tab bar, toolbars, banners and sticky headers (roles plus top/bottom-pinned rects) | > 30% of screen height *(proposal)* | UA ranks this among real user complaints, unlike most visual tells | UA tells §1–2 |

### Components

| id | Class | Tell | How to measure | Threshold | Mobile note | Sources |
| --- | --- | --- | --- | --- | --- | --- |
| `card-kit` | S | Every block a white rounded card with a 1pt grey border and a soft wide shadow; or a coloured stripe on the leading edge | Per container: 1pt edge line and a shadow falloff > 8pt below; or a 2–6pt saturated strip along one side | ≥ 3 cards with border plus wide shadow; any side stripe on a rounded card | Android: shadows should be tonal elevation, not arbitrary drop shadows (IMP-and) | IMP-det `gpt-thin-border-wide-shadow`, `side-tab`, `border-accent-on-rounded`; FD trait 4; UA §6; HM 3 |
| `identical-card-grid` | D | A row or grid of equal tiles, each icon + heading + one line | Sibling groups of ≥ 3 with equal rects (±2pt) and the same child role sequence (image, text, text) | ≥ 3 identical tiles; stronger with a sparkline or ring in each (IMP-floor) | Home "feature tiles" and dashboards | IMP-floor; IMP-det `icon-tile-stack`; HM 3; HD signs |
| `stat-strip` | D | A row of 3–4 big numbers over one-word labels | ≥ 3 horizontally aligned groups, each a numeric label taller than the text below it, label ≤ 2 words | Any on a home or main screen; on ≥ 2 screens, strong | UA calls it a stat row "on every main screen" | TS `copy-stat-strip`; UA §6; FD (big number + small label) |
| `icon-tile-rows` | S | A pale tinted rounded square behind the icon at the start of every row | Leading image node per list row; pixel check for a filled square behind it in a tint of the accent | ≥ 80% of rows in a list of ≥ 4 *(proposal)* | **Exempt** iOS Settings-style lists where each tile has its own saturated colour: a platform idiom. Flag one pale tint repeated | UA `icon-tile` + §6; HM 3; IMP-det `icon-tile-stack` |
| `eyebrow-label` | D | Short label sitting directly above a heading that announces it | Text node (≤ 4 words, smaller than the heading) ending ≤ 12pt above a `heading` node; or a pill chip above the screen title | Any (HM 54 treats it as a floor) | **Exempt** list section headers above a list (no heading follows) | FD; HM 54; IMP-det `kicker-above-heading`, `hero-eyebrow-chip`; HD signs (pill above headline) |
| `badge-and-dot-sprawl` | D | NEW / PRO / BETA / AI pills, sparkle icons and decorative status dots | Labels matching `^(new\|pro\|beta\|ai\|hot)$` (case-insensitive) in small rects; sparkle glyphs or icon labels; round image nodes ≤ 10pt before a label (dots often need S) | > 1 badge per screen; any sparkle-for-AI; any dot that is not real status | UA: AI features taking prime spots is a complaint; a dot marking real status (online, unread) is fine | HD signs; UA `sparkle-icon`, `status-dot`; HM 63, 66; IMP-det `pulsing-dot` |
| `button-pileup` | D | Too many equal actions, or the same action twice | Buttons in one stack or row with the same size class; duplicate labels on one screen | ≥ 3 buttons of equal emphasis (HD: 1 primary, ≤ 1 secondary); any duplicate label; > 1 FAB (IMP-and) | Button emphasis needs pixels (filled vs outline); size class is the D proxy | HD signs; UA §6; IMP-and `android-components-single-fab` |
| `nav-misuse` | D | "Website in a phone" navigation | Tab count; tab labels that are verbs (Create, Add, +); hamburger or drawer as the only top-level navigation; breadcrumbs | iOS tabs outside 2–5 (IMP-ios, HIG); Android nav bar outside 3–5 (IMP-and, M3); any action tab; any breadcrumb | This is where taste meets platform conformance | IMP-ios `ios-layout-standard-navigation`; IMP-and; IMP-nat; UA `drawer-nav`, `breadcrumbs-in-app`, §3 |

### Icons and imagery

| id | Class | Tell | How to measure | Threshold | Mobile note | Sources |
| --- | --- | --- | --- | --- | --- | --- |
| `icon-drift` | S | Icons in several sizes, stroke weights, colours or sets | Icon-sized image nodes (≤ 32pt) per container: size clusters (D part); stroke width and colour from pixels (S part) | > 2 sizes among sibling icons; > 1 stroke weight; > 2 colours *(proposal)* | Web icon sets (Lucide, Feather) instead of SF Symbols / Material Symbols are the mobile form (IMP-ios, UA `default-lucide`) | HD signs; IMP-nat (icon drift); IMP-ios `ios-components-sf-symbols`; UA |
| `ai-imagery` | J | Glossy 3D blobs, robots, brains, illustrations assembled from shapes, text baked into images | Swarm review of image nodes ≥ 25% screen width | Any | Common on onboarding and empty states | HD signs + visuals; IMP-det `shape-assembled-illustration`; HM 80 |

### Copy

| id | Class | Tell | How to measure | Threshold | Mobile note | Sources |
| --- | --- | --- | --- | --- | --- | --- |
| `stock-copy` | D | Hype words and stock lines, including "Welcome back, X 👋" | Case-insensitive regex over all labels: seamless, effortless, supercharge, unlock (your) potential, next-level, elevate your, game-changer, world-class, cutting-edge, all-in-one, empower, revolutionize; `^welcome back` | ≥ 1 | The list is shared across sources; UA's detector has the widest one (MIT) | UA `buzzword-copy`, `welcome-back`; IMP-det `marketing-buzzword`; HM 19; HD signs; TS `copy-slop-word` |
| `template-punctuation` | D | Middle-dot meta strings, arrows glued to buttons, `!!`, trailing periods on buttons, "WORD — fragment" labels | Regex: ` · ` with ≥ 2 parts; button label ending in `→` or `.`; `!!`; `^[A-Z]+ — ` | Any on buttons; ≥ 2 middle-dot strings per screen | One dot in a byline or a live state is legal (HM 63) | FD trait 5; HM 63; UA `template-punctuation`; HD signs |
| `vague-cta` | D | Button labels that do not say what happens | Button label in {Submit, Click here, Tap here, Continue, OK, Go} as the primary action | Any primary; "Continue" only when the screen gives no context *(proposal)* | FD: say "Save changes", not "Submit" | UA `vague-button`; FD writing |
| `invented-proof` | D | Round social proof and unreferenced figures | Regex: `\d[\d,]*\+ (users\|teams\|customers)`, `trusted by`, `\dx faster`, `[+-]\d+%` with no period or baseline nearby | Flag any; whether it is real is J | Fixture data in a screenshot pipeline makes this noisy; pair with the prior doc's placeholder-data check | UA `invented-stat`, `unverified-claim`; HD signs; TS proof figures; HM 46a |
| `echo-text` | D | Secondary text that repeats its title, or the same string repeated in one container | Normalised label equality or containment between a title and its subtitle; any string ≥ 3 times in one parent | Any title echo; ≥ 3 repeats (IMP-det) | Excludes list rows where repetition is data ("Paid", "Paid") | UA §6; IMP-det `repeated-container-text`; HM 69 |
| `generic-screen` | J | Screen could belong to any app: cover the logo and it fits banking, fitness or to-do alike | Swarm verdict, fed with the counts above as evidence | Score jointly with `template-palette`, `card-kit`, `icon-tile-rows`, `stat-strip` | UA's main test for the "new default" look | UA §6; HD "template look"; FD calibration |

### Static traces of motion

| id | Class | Tell | How to measure | Threshold | Mobile note | Sources |
| --- | --- | --- | --- | --- | --- | --- |
| `frozen-entrance` | S | Entrance animations everywhere, seen as content still faded or offset when the screen should be settled | After settle, compare two captures: nodes whose pixel alpha or position still changes; or text rendered at reduced opacity against its own colour | Any after settle | lookci's settle step (D9) already waits; this row reports the residue as a design tell, not as flakiness | IMP-det `content-hidden-at-rest`; UA `entrance-everywhere`, `hidden-at-rest`; FD (motion) |

**Split: 35 rows; D 18, S 15, J 2.**

## Web-only tells (do not transfer)

| Tell (source) | Why not on mobile |
| --- | --- |
| Hover effects, `transition-all`, hover scale (UA, IMP-det, HD) | No hover on touch; a static capture shows none of it |
| Marquee, blinking cursor, bounce easing, parallax (IMP-det, HD) | Motion only; not visible in one PNG |
| `overused-font` / Inter-as-display (IMP-det, HM 1, UA `default-font`) | No font data in the frame tree; SF and Roboto are the right platform defaults (IMP-ios, IMP-and) |
| Line length over 75–80ch, justified text (IMP-det, HM 25, FD) | A phone column is under ~45 characters at body size |
| Hero sized in `vh`, desktop hero fold rules, 1440/1920 gutters (HM 6a, 44a–d, 79) | Desktop viewport rules |
| AI nav (logo, links, button) and four-column footer (HM 42), stock email sign-up close (HM 85) | Web chrome; the mobile form is `nav-misuse` |
| Script errors, focus rings removed, zoom disabled, skipped heading levels (IMP-det, UA) | Runtime or a11y, not taste; partly in the prior doc |
| Hand-drawn browser or device frames (HM 47a–b) | A real app screen is the device |
| Mono as costume (HM 64, FD trait 5) | Without font data it needs glyph-width OCR; left out until a pixel font classifier exists |

## Where sources disagree

| Topic | Positions |
| --- | --- |
| Is the purple gradient the main tell? | IMP-det, HD and HM put it first (HM makes it a floor). UA's review data (5.0M reviews of 7,786 apps) found "purple gradient" about once; "it's broken" was 35%. **lookci**: keep the check but give it low severity |
| What does the slop look like now? | HD and IMP centre on glow, gradients and glass. UA §6 and FD trait 4 say the current default is **calm**: white rounded cards, grey border, soft shadow, one blue accent. Both are covered (`card-kit`, `template-palette`) |
| Roboto | IMP-det lists Roboto as an overused font; IMP-and names it as the Android system face. For native apps the platform face is correct |
| Heading weight | HD wants headings at 400–500 and flags 800/900. Bold large titles are native iOS (IMP-ios). Not catalogued: weight from pixels is unreliable, and the sources split |
| Corner radius | IMP-floor: cards 12–16, pills for small controls. HD: radius by size, inner = outer − padding. FD: one radius everywhere is the tell. `radius-monoculture` follows HD and FD |
| Custom tab bars | IMP-ios / IMP-and: use the platform control. UA judges the hierarchy, not whether the bar is custom |
| Status dots | IMP-det and HM flag them as decoration; UA and HD allow a dot that shows real status |
| Uppercase labels | HM makes it a floor and FD lists it. Android M2 buttons and old iOS grouped headers were uppercase by default, so `tracked-caps-label` exempts them |
| Severity | No UA rule is critical. HM splits gates into Floor (never waivable) and Reflex (waivable). lookci needs its own mapping |

## Licence notes (we write our own wording; flags only)

- **HD (CC-BY-4.0)**: any adapted text needs attribution ("Damir Sokolovsky (@heydamir), CC BY 4.0") and a note of changes. Thresholds and ideas are not covered; copied sentences are.
- **IMP (Apache-2.0)**: copying text or the rule JSON needs the licence and any NOTICE. Ids like `nested-cards` are generic names.
- **UA, TS, HM (MIT)**: copying the buzzword regex or rule text needs the MIT notice kept with it.
- **FD (anthropics/skills)**: the repo has no SPDX licence; the skill points to its own `LICENSE.txt`, not read here. Do not copy its calibration list verbatim until that is checked.
- **HIG / M3**: cited for numbers only, through IMP's summaries; no text taken.

## Open questions

1. **Text height as font size.** Do frame-tree text rects give a usable size across Flutter (merged semantics), React Native, Compose, SwiftUI and mobile web? This needs a fixture per stack. If not, `type-size-sprawl` and `flat-type-steps` become S (cap height from pixels).
2. **Calibrating the *(proposal)* thresholds** (> 5 sizes, > 60% centred, > 30% chrome, 80% icon tiles, gradient band). Which corpus do we use? Shipped human-made apps vs generated apps, with a target false-positive rate per row.
3. **Platform idioms vs tells.** iOS Settings tiles, M3 baseline purple, M2 caps buttons and grouped headers all look like slop. Should lookci detect the platform and OS era, or should the repo's design skill (`lookci-design`) declare exemptions, like HM's stamp and waivers?
4. **Severity and gating.** Should design tells only ever warn (UA: nothing critical), or may some fail a run? And is the verdict per screen or per app? `stat-strip` on every screen and `generic-screen` sameness only show across screens.
5. **Where S checks live.** Pixel sampling (hue, radius, glow, stroke) is deterministic, but is it fragile to dark mode, photos and scaling? Should it go in the pure core or stay as evidence handed to the swarm?
