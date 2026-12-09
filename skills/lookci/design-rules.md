# lookci default design rules

These are the tells of a generic, AI-made app screen. They apply to Flutter, SwiftUI, Compose, React Native and mobile web alike, because each rule is measured on what lookci captures for every stack: the screenshot (PNG) and the frame tree (role, label, rect in pt).

The design pass checks them **only when the app repo has no `<repo>-design` skill**. A repo design skill replaces this file. Sources and the reasoning behind each row: `docs/research/anti-slop-design-catalog.md` (D30).

## How to apply

1. **Kind** tells you what decides the rule:
   - **D** means the frame tree alone decides it. Count, and quote the count.
   - **S** means measure pixels inside or around node rects. Mask image and photo nodes first, so user content is not read as the app's palette.
   - **J** means judgement. Use the counts from the D and S rows as evidence.
2. **Report every hit as `suggest`**, with the rule id, the rect and the measured value, for example `card-kit: 4 cards with 1pt border + 12pt shadow`. A default rule never fails a run and never becomes a fix task on its own.
3. **The direction comes first.** After the hits, add the line `no design skill: set a direction with lookci-design-grill`. Only once a direction exists is a fix chosen, through `lookci-design-options`.
4. **Thresholds are starting numbers.** Report a value close to a threshold as close, not as a hit.
5. **Exempt platform idioms.** A pattern the platform draws by default is not a tell. That covers iOS Settings-style tiles in many saturated colours, the selected tab tint, iOS large titles, Material 2 all-caps buttons, and grouped-list section headers. Exempt empty, login, onboarding and paywall screens from `centred-stack`.
6. **Don't repeat deterministic checks.** `lookci review` already covers contrast, tap targets, insets, clipping, overlap, emoji icons, placeholder copy and vague errors.

You are done when every row has been checked against the screen, and every hit has an id, a rect and a measured value.

## Rules

| id | kind | Tell | Measure | Flag when |
| --- | --- | --- | --- | --- |
| `hue-gradient` | S | A violet-to-blue or violet-to-pink gradient, or cyan on dark, used as decoration; or a stock violet theme | Sample along the long axis of containers ≥ 25% of the screen width; hue at both ends. Separately, the fill hue of the controls | Both end hues fall in 190–330°, the span is > 30° and the gradient covers ≥ 10% of the screen; or a violet fill (hue 255–300°) is on ≥ 2 controls |
| `gradient-text` | S | Text filled with a gradient | Glyph pixels inside text rects | Hue range across the glyphs > 40° |
| `glow-and-wash` | S | A coloured glow around elements, radial halos, blurred colour blobs behind content | A 4–24pt ring around each node rect; saturated regions with no node over them | A saturated ring that fades outward over ≥ 8pt; any blob ≥ 15% of the screen. A neutral system blur is fine |
| `empty-gradient-picture` | S | A large gradient block standing in for an image | Container or image rects with no children; pixel entropy | Rect ≥ 40% of the width, ≥ 120pt tall, smooth gradient, nothing inside |
| `accent-overuse` | S | The accent colour everywhere instead of once or twice | Cluster the saturated fills of non-image nodes | Accent > 5% of the screen area, or on > 2 non-navigation elements. Tinted links and the selected tab don't count |
| `text-tint-sprawl` | S | Many near-identical tints of one hue for text | Median glyph colour per text node, clustered by ΔE < 5 | > 3 text tints on one screen |
| `template-palette` | S | A palette that matches a known generated look | Lightness and hue of the largest surface; the accent hue | Cream (L ≥ 90, hue 55–105°) with a clay accent (hue 15–55°); or near-black with one acid-green or vermilion accent. Pale grey-white with one blue accent counts only together with `card-kit` and `icon-tile-rows` |
| `type-size-sprawl` | D | Too many text sizes on one screen | Heights of single-line text nodes, clustered within 1pt | > 5 distinct sizes |
| `flat-type-steps` | D | Headings barely bigger than body text | Ratio between adjacent size clusters, and between headings and body | Any step < 1.25× |
| `tracked-caps-label` | D | Small uppercase labels as section titles or eyebrows | Labels with no lowercase letters, ≤ 4 words, no taller than body text | Any such label that is not a button and not a grouped-list header |
| `accent-word` | S | One word of a heading set apart by colour, weight or italic | Glyph colour clusters along x inside a heading rect | A minority span of 1–3 words |
| `centred-stack` | D | Everything stacked on the centre axis | Share of text and button nodes whose x-centre is within 2pt of the screen centre and which are narrower than 90% of the width | > 60% on a content screen |
| `spacing-rhythm` | D | The same gap everywhere, or uneven gaps inside one list | Vertical gaps between siblings, grouped by parent | Coefficient of variation < 0.1 over ≥ 6 gaps across sections; or row gaps that differ by > 2pt inside one list of equal rows |
| `heading-rhythm` | D | A heading sits as close to the content above as to its own content | For each heading: the gap above divided by the gap below | Ratio < 1.0. Note a ratio < 2.0 as close |
| `nested-cards` | S | A card inside a card | Filled or bordered surfaces at node bounds | One card surface inside another (an image inside a card is fine) |
| `cramped-box` | S | Text crammed against the inside of its card or pill | Distance from the container edge to the nearest text rect inside it | Side padding < max(8pt, half the text size), or top or bottom padding < 4pt |
| `radius-monoculture` | S | One corner radius on everything regardless of size, or everything a pill | Corner radius of each container from the pixel curve | ≥ 4 containers in ≥ 2 size classes share one radius (±1pt); or a full pill on a container taller than 56pt |
| `chrome-heavy` | D | Bars, banners and toolbars eat the screen | Heights of the nav bar, tab bar, toolbars, banners and sticky headers combined | > 30% of the screen height |
| `card-kit` | S | Every block a white rounded card with a 1pt grey border and a soft wide shadow, or a coloured stripe down its leading edge | A 1pt edge line plus a shadow falloff > 8pt; a 2–6pt saturated strip along one side | ≥ 3 cards with border plus wide shadow; any side stripe on a rounded card |
| `identical-card-grid` | D | A grid of equal tiles, each icon + heading + one line | Sibling groups with equal rects (±2pt) and the same child role sequence | ≥ 3 identical tiles |
| `stat-strip` | D | A row of 3–4 big numbers over one-word labels | Horizontally aligned groups, each a number taller than the label under it | Any on a main screen. Say so when it repeats on ≥ 2 screens |
| `icon-tile-rows` | S | A pale tinted rounded square behind the icon at the start of every row | The leading image of each list row, and the fill behind it | ≥ 80% of rows in a list of ≥ 4 all share one pale tint |
| `eyebrow-label` | D | A short label sitting right above a heading that announces it | A text node (≤ 4 words, smaller than the heading) ending ≤ 12pt above a heading; a pill chip above the title | Any. A list section header with no heading under it is fine |
| `badge-and-dot-sprawl` | D | NEW / PRO / BETA / AI pills, sparkle icons, decorative status dots | Short labels matching new, pro, beta, ai or hot; sparkle glyphs; round nodes ≤ 10pt in front of a label | > 1 badge per screen; any sparkle used to mean AI; any dot that shows no real status |
| `button-pileup` | D | Too many equal actions, or the same action twice | Buttons in one row or stack by size class; duplicate labels | ≥ 3 buttons of equal size in one group; any duplicate label; > 1 floating action button |
| `nav-misuse` | D | Website navigation in a phone | Tab count, tab labels, top-level navigation type | iOS tabs outside 2–5, Android outside 3–5; a verb tab (Create, Add, +); a drawer as the only top-level navigation; breadcrumbs |
| `icon-drift` | S | Icons in several sizes, stroke weights or colours | Icon-sized image nodes (≤ 32pt) per container: sizes from rects, stroke and colour from pixels | > 2 sizes among sibling icons, > 1 stroke weight, or > 2 colours |
| `ai-imagery` | J | Glossy 3D blobs, robots, brains, shape-assembled illustrations, text baked into images | Image nodes ≥ 25% of the screen width | Any |
| `stock-copy` | D | Hype words and stock lines | Labels, case-insensitive: seamless, effortless, supercharge, unlock your potential, next-level, elevate your, game-changer, world-class, cutting-edge, all-in-one, empower, revolutionize; a label starting "welcome back" | ≥ 1 |
| `template-punctuation` | D | Middle-dot meta strings, arrows glued to buttons, `!!`, a period ending a button label, "WORD — fragment" labels | Regex over labels | Any on a button; ≥ 2 middle-dot strings on one screen |
| `vague-cta` | D | The primary button doesn't say what happens | Label of the primary button | Submit, Click here, Tap here, OK or Go; "Continue" when nothing on the screen says what comes next |
| `invented-proof` | D | Round social proof and figures with nothing to back them | Labels like "10,000+ users", "trusted by", "3x faster", or a ± percentage with no period or baseline next to it | Any. Whether the figure is real is the owner's call |
| `echo-text` | D | Secondary text that repeats its title, or one string repeated in a container | Normalised label equality or containment between title and subtitle; repeats per parent | Any title echo; ≥ 3 repeats that are not list data |
| `frozen-entrance` | S | Entrance animations seen as content still faded or offset after the screen settles | Two captures after settle: nodes whose alpha or position still changes; text at reduced opacity | Any |
| `generic-screen` | J | The screen could belong to any app: hide the logo and it fits banking, fitness or to-do alike | Your verdict, citing the hits above | ≥ 3 of `template-palette`, `card-kit`, `icon-tile-rows`, `identical-card-grid`, `stat-strip`, `centred-stack`, or your judgement with the reason |
