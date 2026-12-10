# lookci default design rules

These are the tells of a generic, AI-made app screen. They apply to Flutter, SwiftUI, Compose, React Native and mobile web alike, because each rule is measured on what lookci captures for every stack: the screenshot (PNG) and the frame tree (role, label, rect in pt). The interaction feedback rules at the end also read the app source and the Maestro flows, because haptics and sound never show in a capture.

The design pass checks them **only when the app repo has no `<repo>-design` skill**. A repo design skill replaces this file. Sources and the reasoning behind each row: `docs/research/anti-slop-design-catalog.md` (D30).

## How to apply

1. **Kind** tells you what decides the rule:
   - **D** means the frame tree alone decides it. Count, and quote the count.
   - **S** means measure pixels inside or around node rects. Mask image and photo nodes first, so user content is not read as the app's palette.
   - **J** means judgement. Use the counts from the D and S rows as evidence.
   - **C** means read the app source with the grep table below. A grep hit is evidence, not proof: follow one wrapper (`useHaptics()`, a house `Button`) before you count it.
   - **F** means compare two captures of one flow with exactly one tap between them (read the flow file to find it). Use only taps the owner's flows already make: lookci never adds a tap, because a tap can delete, send or pay. No such pair means skip the row.
2. **Report every hit as `suggest`**, with the rule id, the rect and the measured value, for example `card-kit: 4 cards with 1pt border + 12pt shadow`. A default rule never fails a run and never becomes a fix task on its own.
3. **The direction comes first.** After the hits, add the line `no design skill: set a direction with lookci-design-grill`. Only once a direction exists is a fix chosen, through `lookci-design-options`.
4. **Thresholds are starting numbers.** Report a value close to a threshold as close, not as a hit.
5. **Exempt platform idioms.** A pattern the platform draws by default is not a tell. That covers iOS Settings-style tiles in many saturated colours, the selected tab tint, iOS large titles, Material 2 all-caps buttons, and grouped-list section headers. Exempt empty, login, onboarding and paywall screens from `centred-stack`.
6. **Don't repeat deterministic checks.** `lookci review` already covers contrast, tap targets, insets, clipping, overlap, emoji icons, placeholder copy and vague errors.

You are done when every row has been checked, and every hit has an id, a measured value, and a rect (or `file:line` for a C row).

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
| `badge-drift` | D | A count badge floats beside its icon instead of on it | Badge rect against its icon rect | Badge centre outside the icon's top-right corner (±4pt) |
| `late-limit` | D | A control lets you pick past a limit the app knows (stock, a max) and fails only after the tap | Tap the stepper or button up to the limit; read the next capture | An error after the tap while the control was still enabled |
| `row-jump` | D | Rows move when you use a control inside one | Row rects before and after a stepper or toggle tap that adds or removes no row | Any row shifts > 2pt |
| `hero-placeholder` | S | A shared-element transition flies a grey box instead of the photo | A capture mid-transition, forward and back | The flying rect is flat fill while both ends show an image |
| `generic-screen` | J | The screen could belong to any app: hide the logo and it fits banking, fitness or to-do alike | Your verdict, citing the hits above | ≥ 3 of `template-palette`, `card-kit`, `icon-tile-rows`, `identical-card-grid`, `stat-strip`, `centred-stack`, or your judgement with the reason |

## Interaction feedback rules

Missing feedback is the common tell: a tap that changes nothing, a blank wait, an error that vanishes. Overuse comes second: a buzz on every tap, a toast for what the screen already shows. Unless the repo's `<repo>-design` skill has a feedback map, hold the app to this policy:

- **Haptics through the platform's semantic API only**, for an outcome (success, error, a destructive action), a selection change, or a threshold crossed. A light click on an Android button is fine. Never raw vibration, and never a second haptic on a control that already plays one.
- **Every tappable thing shows a pressed state**, and every wait over a moment shows its shape (a skeleton) or an indicator.
- **No toast for an effect already on screen** unless it carries Undo. An error the user must act on sits next to its field or action.
- **Sound only behind a setting**, and it respects the silent switch.

Sources and the per-stack API list: `docs/research/interaction-feedback.md` (D31).

| Stack | Haptic calls | Raw vibration | Tap with no pressed state | Alert, toast, sound |
| --- | --- | --- | --- | --- |
| SwiftUI / UIKit | `.sensoryFeedback(`, `UI*FeedbackGenerator` | `kSystemSoundID_Vibrate` | `.onTapGesture` on a non-`Button` view; `UITapGestureRecognizer` on a plain view | `.alert(`, `UIAlertController`, `AVAudioPlayer`, `AudioServicesPlaySystemSound` |
| Compose / Views | `performHapticFeedback(` | `Vibrator`, `VibrationEffect.create*` | `indication = null`; `setOnClickListener` on a view with no selector background | `AlertDialog`, `Toast.makeText`, `SoundPool`, `MediaPlayer` |
| Flutter | `HapticFeedback.` | `vibration` plugins | `GestureDetector(onTap:` around a visible control; `NoSplash` | `showDialog(`, `SnackBar(`, `SystemSound.play`, audio players |
| React Native / Expo | `Haptics.*Async`, `performAndroidHapticsAsync` | `Vibration.vibrate`; `impactAsync` on an Android-only path | `TouchableWithoutFeedback`; `Pressable` with a plain style object | `Alert.alert(`, `ToastAndroid`, `expo-av`, `expo-audio` |
| Web | (none on iOS Safari) | `navigator.vibrate` | `-webkit-tap-highlight-color: transparent` with no `:active` rule | `alert(`, `new Audio(` |

Controls that already play a haptic: iOS `Toggle`, `Slider` and `Picker`; Cupertino switch, picker, slider, refresh and context menu; Compose `combinedClickable` long press; Flutter `InkWell` long press.

| id | kind | Tell | Measure | Flag when |
| --- | --- | --- | --- | --- |
| `haptic-spray` | C | A haptic on every tap, scroll tick or navigation instead of on outcomes | Haptic call sites per file against its tap handlers; haptics inside a shared button wrapper | > 1 haptic per 3 tap handlers in a file, or any haptic in a button wrapper used app-wide |
| `haptic-double` | C | A custom haptic on a control that already plays one | Haptic calls inside the change or long-press callback of a control from the list above | Any, unless that control's own haptic is turned off (`hapticFeedbackEnabled = false`, `enableFeedback: false`) |
| `haptic-raw-vibrate` | C | Raw vibration as UI feedback, skipping the user's haptics setting | The raw vibration column | Any call in a tap, toggle or submit handler. Alarms, timers and incoming calls are fine |
| `press-state-missing` | C | A tappable custom control with no pressed visual | The no-pressed-state column | Any match on something drawn as a button or row. A full-screen dismiss area is fine |
| `alert-for-everything` | C | Modal alerts for routine messages and confirmations | Alert calls per screen file, and their titles and buttons | > 2 alerts in one screen file, or any OK-only alert on a success path |
| `sound-without-optin` | C | UI sounds with no setting, or ignoring the silent switch | Sound calls in tap handlers; the iOS audio session category | A sound with no matching setting, or a `.playback` session for UI sounds. Android's default click sound is a platform idiom |
| `dead-tap` | F | A tap on something that looks tappable changes nothing | Frame tree and pixels of the two captures around a tap on a button, link or cell | No change in tree, pixels or screen |
| `loading-blank` | F | A blank frame before content, with no skeleton or indicator | A flow capture taken before its wait, against the one after | The first capture's content area is ≥ 90% one flat colour with no indicator, and the second has content |
| `toast-for-visible-effect` | F | A success toast or snackbar repeating what the screen already shows | Tree diff around the tap: a new bottom bar with text, plus a visible change elsewhere | The bar has no action (no Undo), says saved, added, done, success or copied, and the change is already visible |
| `spinner-for-known-shape` | S | A lone centred spinner where content of a known shape will appear | A small indicator (≤ 48pt) near the centre; no list or card nodes in the content area | The spinner is the only non-chrome element over ≥ 50% of the screen. A spinner inside a button is fine |
| `haptic-silent-outcome` | J | A delete, payment or failed submit ends silently while the app uses haptics elsewhere | C evidence of haptic use; the submit, delete and pay handlers | The app has ≥ 1 haptic, and such a handler has no success or error haptic and no visible message |
| `error-in-toast` | J | An error the user must fix shows only in a toast that disappears | The captures after a failing step in an existing flow | The only error text is a transient bottom bar; nothing sits next to the field or action |
