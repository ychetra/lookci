# Research: interaction feedback (haptics, press, loading, outcome, sound)

Date: 2026-12-09. Scope: **feedback a mobile screen gives in response to a touch**: haptics, pressed and disabled states, loading, success and error messages, and sound. The question is where feedback helps, where it is missing, and where it is sprayed everywhere. A PNG cannot show a haptic or a sound, and most press states are gone before lookci captures. So this note also covers what lookci could measure from four inputs: the frame tree, the screenshot, a Maestro flow and the app source. It does not repeat the 35 rows of [anti-slop-design-catalog.md](anti-slop-design-catalog.md) (`frozen-entrance`, `button-pileup`, `vague-cta` and `stock-copy` are already there).

All wording below is ours. Every claim cites a primary source: official platform docs, API references or source code. Thresholds marked *(proposal)* are lookci's own starting numbers, not from a source.

## Sources

| Key | Source | Licence |
| --- | --- | --- |
| HIG | Apple Human Interface Guidelines and developer docs ([developer.apple.com](https://developer.apple.com/design/human-interface-guidelines/)) | Proprietary (Apple). Cite and paraphrase only |
| AND | Android developer docs ([developer.android.com](https://developer.android.com/develop/ui/views/haptics)) | Page text CC-BY 2.5, code samples Apache-2.0 (site footer). Paraphrase; attribute if quoted |
| AX | androidx source ([github.com/androidx/androidx](https://github.com/androidx/androidx)) | Apache-2.0 |
| FL | Flutter API docs and source, commit `c119375` ([github.com/flutter/flutter](https://github.com/flutter/flutter)) | BSD-3-Clause |
| EXPO | Expo docs ([docs.expo.dev](https://docs.expo.dev/versions/latest/sdk/haptics/)) | Docs repo MIT. Paraphrase |
| RN | React Native docs ([reactnative.dev](https://reactnative.dev/docs/pressable)) | Docs CC-BY-4.0. Paraphrase; attribute if quoted |
| MDN | MDN pages and browser-compat-data ([developer.mozilla.org](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/vibrate), [mdn/browser-compat-data](https://github.com/mdn/browser-compat-data)) | Page prose CC-BY-SA 2.5; BCD data CC0 |
| MAE | Maestro docs ([docs.maestro.dev](https://docs.maestro.dev/api-reference/commands/tapon)) | No licence stated. Cite only |
| IMP | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) @ `5086aca` | Apache-2.0 |
| HD | [heydamir/unslop](https://github.com/heydamir/unslop) @ `8091f22` | CC-BY-4.0 (attribution required if copied) |
| UA | [erkamyaman/unslop-anything](https://github.com/erkamyaman/unslop-anything) @ `0067bbb` | MIT |
| TS | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) @ `952435f` | MIT |
| HM | [Nutlope/hallmark](https://github.com/Nutlope/hallmark) @ `04977e1` | MIT |
| FD | [anthropics/skills](https://github.com/anthropics/skills) `skills/frontend-design` @ `c82f95b` | No SPDX; per-skill `LICENSE.txt`. Cite only |

## Q1. Haptics per platform

### When to use them, when not

| Platform | Use for | Avoid | Source |
| --- | --- | --- | --- |
| iOS | A clear cause-and-effect with an action; system patterns used for their documented meaning (notification success, warning or error; impact; selection change). Short haptics for discrete events. As a complement to visual and audio feedback, not a replacement | Overuse: the best haptics go unnoticed but are missed when off. Haptics with no causal link feel gratuitous. Haptics that disturb the camera, gyroscope or microphone | [HIG Playing haptics](https://developer.apple.com/design/human-interface-guidelines/playing-haptics) |
| Android | Notifying, confirming a state change after a user action (the button-press click is one of the listed cases), and occasional delight. Strength scaled to importance and frequency. Consistent with the system | "Less is more": too much vibration pushes people to turn all haptics off. Buzzy haptics for touch feedback; if the choice is buzzy or nothing, pick nothing. Legacy one-shot vibration | [Haptics principles](https://developer.android.com/develop/ui/views/haptics/haptics-principles) |
| Flutter | Same as the host platform; the API mirrors iOS categories (light, medium, heavy impact, selection click, success, warning, error) | Same as the host platform | [HapticFeedback](https://api.flutter.dev/flutter/services/HapticFeedback-class.html) |
| Expo / RN | `expo-haptics` for impact, notification and selection; `performAndroidHapticsAsync` on Android | RN `Vibration` for UI feedback: a fixed ~400 ms buzz on iOS, needs `VIBRATE` on Android, and the doc never calls it haptic feedback | [Expo Haptics](https://docs.expo.dev/versions/latest/sdk/haptics/), [RN Vibration](https://reactnative.dev/docs/vibration) |
| Web | Nothing dependable on phones: `navigator.vibrate` is not Baseline, needs sticky user activation and may be silenced by Silent or Do Not Disturb | Relying on it at all for iOS: Safari and Safari iOS never shipped it; Firefox Android returns `true` but does not vibrate | [MDN vibrate](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/vibrate), [BCD Navigator.json](https://github.com/mdn/browser-compat-data/blob/main/api/Navigator.json) |

### The APIs

| API | What it is | Notes | Source |
| --- | --- | --- | --- |
| iOS `UIFeedbackGenerator` | Abstract base; subclasses `UIImpactFeedbackGenerator`, `UISelectionFeedbackGenerator`, `UINotificationFeedbackGenerator`, `UICanvasFeedbackGenerator` | `prepare()` cuts latency before the event | [UIFeedbackGenerator](https://developer.apple.com/documentation/uikit/uifeedbackgenerator), [prepare()](https://developer.apple.com/documentation/uikit/uifeedbackgenerator/prepare()) |
| SwiftUI `.sensoryFeedback(_:trigger:)` | Plays feedback when the trigger value changes | `SensoryFeedback` is haptic and/or audio feedback | [sensoryFeedback](https://developer.apple.com/documentation/swiftui/view/sensoryfeedback(_:trigger:)), [SensoryFeedback](https://developer.apple.com/documentation/swiftui/sensoryfeedback) |
| Android `View.performHapticFeedback` + `HapticFeedbackConstants` | The recommended path; no `VIBRATE` permission | Constants include `CONFIRM`, `REJECT`, `LONG_PRESS`, `VIRTUAL_KEY`, `KEYBOARD_TAP`, `CLOCK_TICK`, `CONTEXT_CLICK`, `TOGGLE_ON/OFF`, `GESTURE_START/END`, `GESTURE_THRESHOLD_ACTIVATE/DEACTIVATE`, `SEGMENT_TICK`, `DRAG_START`, `NO_HAPTICS`. Older `Vibrator` one-shots and waveforms are strongly discouraged as too loud; a key click should be 10–20 ms | [Haptic feedback](https://developer.android.com/develop/ui/views/haptics/haptic-feedback), [HapticFeedbackConstants](https://developer.android.com/reference/android/view/HapticFeedbackConstants), [principles](https://developer.android.com/develop/ui/views/haptics/haptics-principles) |
| Compose `LocalHapticFeedback` + `HapticFeedbackType` | `LongPress`, `TextHandleMove` since 1.0; `Confirm`, `Reject`, `ContextClick`, `GestureEnd`, `GestureThresholdActivate`, `SegmentTick`, `SegmentFrequentTick`, `ToggleOn/Off`, `VirtualKey` since 1.8; `KeyboardTap` since 1.9 | | [HapticFeedbackType](https://developer.android.com/reference/kotlin/androidx/compose/ui/hapticfeedback/HapticFeedbackType) |
| Flutter `HapticFeedback` | `lightImpact`, `mediumImpact`, `heavyImpact`, `selectionClick`, `vibrate`, `successNotification`, `warningNotification`, `errorNotification` | On Android the engine maps each call to a `performHapticFeedback` constant (vibrate→`LONG_PRESS`, light→`VIRTUAL_KEY`, medium→`KEYBOARD_TAP`, heavy→`CONTEXT_CLICK`, selection→`CLOCK_TICK`, success→`CONFIRM`, error→`REJECT` on API 30+), so it honours the user setting | [HapticFeedback](https://api.flutter.dev/flutter/services/HapticFeedback-class.html), [PlatformPlugin.java](https://github.com/flutter/flutter/blob/c119375/engine/src/flutter/shell/platform/android/io/flutter/plugin/platform/PlatformPlugin.java) |
| Expo `expo-haptics` | `impactAsync` (Light, Medium, Heavy, Rigid, Soft), `notificationAsync`, `selectionAsync`, `performAndroidHapticsAsync` | On Android, `impactAsync` and `notificationAsync` go through the `Vibrator` (the doc calls this not recommended; the `VIBRATE` permission is added automatically); `performAndroidHapticsAsync` uses the view path without that permission. On web it uses the Vibration API | [Expo Haptics](https://docs.expo.dev/versions/latest/sdk/haptics/) |
| RN `Vibration` | `vibrate(pattern)` | iOS plays the system vibrate sound (~400 ms, duration fixed) | [RN Vibration](https://reactnative.dev/docs/vibration) |
| Web `navigator.vibrate` | `vibrate(pattern)` | See the table above | [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/vibrate) |

### System controls that already play haptics (a custom call doubles up)

| Platform | Built in | Source |
| --- | --- | --- |
| iOS | Standard toggles, sliders and pickers play Apple-designed haptics by default | [HIG Playing haptics](https://developer.apple.com/design/human-interface-guidelines/playing-haptics) |
| Android Views | Touch-and-hold plays a haptic when the long-click listener returns `true`; `hapticFeedbackEnabled=false` turns a view's off | [Haptic feedback](https://developer.android.com/develop/ui/views/haptics/haptic-feedback) |
| Compose | `combinedClickable(hapticFeedbackEnabled = true)` plays `HapticFeedbackType.LongPress` on long click | [Clickable.kt](https://github.com/androidx/androidx/blob/androidx-main/compose/foundation/foundation/src/commonMain/kotlin/androidx/compose/foundation/Clickable.kt) |
| Flutter Cupertino | `CupertinoSwitch` light impact on toggle (iOS), `CupertinoPicker` selection click per item, `CupertinoSlider` medium/selection at ends and divisions, `CupertinoSliverRefreshControl` medium impact on arm, `CupertinoContextMenu` heavy impact on open, `CupertinoActionSheet`/alert selection click on button change, the Cupertino scrollbar on drag | FL `packages/flutter/lib/src/cupertino/`: [switch.dart:661](https://github.com/flutter/flutter/blob/c119375/packages/flutter/lib/src/cupertino/switch.dart#L661), [picker.dart:276](https://github.com/flutter/flutter/blob/c119375/packages/flutter/lib/src/cupertino/picker.dart#L276), [slider.dart:264](https://github.com/flutter/flutter/blob/c119375/packages/flutter/lib/src/cupertino/slider.dart#L264), [refresh.dart:504](https://github.com/flutter/flutter/blob/c119375/packages/flutter/lib/src/cupertino/refresh.dart#L504), [context_menu.dart:399](https://github.com/flutter/flutter/blob/c119375/packages/flutter/lib/src/cupertino/context_menu.dart#L399), [dialog.dart:1642](https://github.com/flutter/flutter/blob/c119375/packages/flutter/lib/src/cupertino/dialog.dart#L1642), [scrollbar.dart:198](https://github.com/flutter/flutter/blob/c119375/packages/flutter/lib/src/cupertino/scrollbar.dart#L198) |
| Flutter Material | `InkWell` (`enableFeedback: true` by default) calls `Feedback.forTap` and `Feedback.forLongPress`: on Android a click sound and a long-press vibration; on iOS tap does nothing and long press plays a heavy impact. Date and time pickers vibrate on selection | [ink_well.dart:332](https://github.com/flutter/flutter/blob/c119375/packages/flutter/lib/src/material/ink_well.dart#L332), [feedback.dart](https://github.com/flutter/flutter/blob/c119375/packages/flutter/lib/src/widgets/feedback.dart), [date_picker.dart:2071](https://github.com/flutter/flutter/blob/c119375/packages/flutter/lib/src/material/date_picker.dart#L2071), [time_picker.dart:2927](https://github.com/flutter/flutter/blob/c119375/packages/flutter/lib/src/material/time_picker.dart#L2927) |
| Flutter widgets | Drag targets, text selection handles, selectable regions and tooltips trigger feedback | [drag_target.dart:455](https://github.com/flutter/flutter/blob/c119375/packages/flutter/lib/src/widgets/drag_target.dart#L455), [text_selection.dart:1495](https://github.com/flutter/flutter/blob/c119375/packages/flutter/lib/src/widgets/text_selection.dart#L1495), [raw_tooltip.dart:740](https://github.com/flutter/flutter/blob/c119375/packages/flutter/lib/src/widgets/raw_tooltip.dart#L740) |
| Android pull-to-refresh | `GESTURE_THRESHOLD_ACTIVATE/DEACTIVATE` exist for crossing the refresh threshold | [HapticFeedbackConstants](https://developer.android.com/reference/android/view/HapticFeedbackConstants) |

### User settings that turn haptics off

| Platform | Setting | What it covers | Source |
| --- | --- | --- | --- |
| iOS | Settings > Sounds & Haptics > System Haptics | Haptics for system controls and interactions. Whether third-party `UIFeedbackGenerator` calls also stop is **not verified** here | [iPhone User Guide](https://support.apple.com/guide/iphone/change-sounds-and-vibrations-iph07c867f28/ios) |
| iOS | Low Power Mode, camera active, dictation active | The Taptic Engine does nothing (Expo documents this for its iOS calls) | [Expo Haptics](https://docs.expo.dev/versions/latest/sdk/haptics/) |
| iOS (HIG) | Apps should let people turn off or mute haptics | A design rule, not an OS switch | [HIG Playing haptics](https://developer.apple.com/design/human-interface-guidelines/playing-haptics) |
| Android | Touch feedback (`Settings.System.HAPTIC_FEEDBACK_ENABLED`) | Every `performHapticFeedback` call respects it by default. `FLAG_IGNORE_GLOBAL_SETTING` was deprecated in API 33: only privileged apps may ignore it. Raw `Vibrator` calls are not tied to it | [Haptic feedback](https://developer.android.com/develop/ui/views/haptics/haptic-feedback), [HapticFeedbackConstants](https://developer.android.com/reference/android/view/HapticFeedbackConstants) |
| Web | Silent or Do Not Disturb may suppress vibration | Browser-dependent | [MDN vibrate](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/vibrate) |

**Takeaway:** a haptic routed through the platform's semantic API (`UIFeedbackGenerator`, `sensoryFeedback`, `performHapticFeedback`, Flutter `HapticFeedback`, `performAndroidHapticsAsync`) honours the user's switch on Android and fits the system vocabulary. A raw vibration (`Vibrator.vibrate`, RN `Vibration`, `navigator.vibrate`, Expo `impactAsync` on Android) is the buzzy path both platforms warn against.

## Q2. Other feedback

### Pressed states

- **Apple:** a custom button always needs a press state, or it feels unresponsive. System buttons have their interaction states built in. ([HIG Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons))
- **Material 3:** the pressed state layer is 10% of the content colour. Focus is also 10%, hover 8% and dragged 16%. The ripple alpha uses these values. ([StateLayerTokens.kt](https://github.com/androidx/androidx/blob/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/StateLayerTokens.kt), [Ripple.kt](https://github.com/androidx/androidx/blob/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/Ripple.kt))
- **React Native:**
  - `Pressable` gives a `pressed` flag to a style or children function. It also offers `android_ripple`.
  - The docs describe no default pressed visual, so a `Pressable` with a plain style gives no feedback. ([Pressable](https://reactnative.dev/docs/pressable))
  - The docs advise against `TouchableWithoutFeedback`: every pressable element should give visual feedback. ([TouchableWithoutFeedback](https://reactnative.dev/docs/touchablewithoutfeedback))
- **Flutter:** `InkWell` paints a splash and highlight; `GestureDetector` paints nothing. (See `ink_well.dart` above.)
- **Web:**
  - `:active` covers the press.
  - `-webkit-tap-highlight-color` is the browser's own tap flash. Setting it to `transparent` removes the only default feedback. ([:active](https://developer.mozilla.org/en-US/docs/Web/CSS/:active), [-webkit-tap-highlight-color](https://developer.mozilla.org/en-US/docs/Web/CSS/-webkit-tap-highlight-color); these pages were cited by URL and not re-read for this note)

### Disabled states

- **Apple:** if a command can't be carried out, explain why. ([HIG Feedback](https://developer.apple.com/design/human-interface-guidelines/feedback))
- **Material 3:**
  - Disabled content uses 38% opacity. ([StateLayerTokens.kt](https://github.com/androidx/androidx/blob/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/StateLayerTokens.kt))
  - A filled button's disabled container is 10% and its label 38%. ([FilledButtonTokens.kt](https://github.com/androidx/androidx/blob/androidx-main/compose/material3/material3/src/commonMain/kotlin/androidx/compose/material3/tokens/FilledButtonTokens.kt))
- **Maestro:** the hierarchy carries `enabled`, `selected`, `checked` and `focused`. The CLI hierarchy writes them all ([test/fixtures/maestro-hierarchy-cli-motion.json](../../test/fixtures/maestro-hierarchy-cli-motion.json)). The MCP `inspect_screen` omits the defaults, so `enabled:false` appears only on disabled nodes ([docs/09-spike-s2-android.md](../09-spike-s2-android.md)).
- **lookci today:** `src/maestro-hierarchy.ts` drops these fields, so the frame tree cannot tell a disabled button from an enabled one.

### Loading

- **Apple:**
  - Show something as soon as possible: placeholder text or graphics.
  - Use a progress indicator when a load takes more than a moment or two. ([HIG Loading](https://developer.apple.com/design/human-interface-guidelines/loading))
  - Prefer determinate progress, and keep indicators moving.
  - Avoid a vague label like "Loading".
  - Keep indicators in a consistent place, and allow cancel. ([HIG Progress indicators](https://developer.apple.com/design/human-interface-guidelines/progress-indicators))
  - A button can show an activity indicator for an action that doesn't finish at once, e.g. "Checkout" becomes "Checking out…". ([HIG Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons))
- **Timing thresholds:**
  - No official mobile source gives a millisecond number; Apple's is "a moment or two".
  - The only number in the skill sources is TS: show "Sending" after 300 ms (`references/system.md:186`). Treat it as a proposal.
- **Skeleton vs spinner:**
  - IMP asks for skeletons (`rule:product-components-skeleton-loading`, `skill/reference/operate.md:34`).
  - HM: a skeleton for content of known shape, a spinner only inside a button (`references/interaction-and-states.md:87`).
  - UA calls "a spinner for everything" a tell (`reference/tells.md:53`).
  - Apple says placeholder content, without naming skeletons.
- **lookci capture:**
  - Settle (spec §5) waits for 2 identical frames.
  - Spike S2 captured a blank loading screen as "stable" until the flow waited with `extendedWaitUntil: visible:` ([docs/09-spike-s2-android.md](../09-spike-s2-android.md); [extendedWaitUntil](https://docs.maestro.dev/api-reference/commands/extendedwaituntil), cited by URL).
  - So a loading state is capturable, but only by choosing when to capture.

### Success and error feedback

- **Apple:**
  - Confirm a significant completed action only sparingly. People expect success and need to hear mainly about failure.
  - Use alerts only for critical information.
  - Warn only before unexpected, irreversible data loss.
  - Put status into the UI itself. ([HIG Feedback](https://developer.apple.com/design/human-interface-guidelines/feedback))
- **Android:**
  - Snackbars are documented for an action confirmation with Undo, network status and data submission, including "saved". `SnackbarDuration.Short` is the default. ([Compose snackbar](https://developer.android.com/develop/ui/compose/components/snackbar))
  - In the foreground, consider a snackbar instead of a toast; from the background, use a notification. Since Android 12, toasts are capped at 2 lines and show the app icon. ([Toasts](https://developer.android.com/guide/topics/ui/notifiers/toasts))
  - Haptics: `CONFIRM` on a successful submit and `REJECT` on a failed one is the doc's own example. ([Haptic feedback](https://developer.android.com/develop/ui/views/haptics/haptic-feedback))
- **Optimistic UI:**
  - HM: update first, roll back on failure (`references/microinteractions.md:54`).
  - IMP: optimistic with rollback, and disable to stop a double submit (`skill/reference/harden.md:208-224`).
  - No platform doc covers it.

### Sound

- **Apple:**
  - In silent mode, nonessential sounds (key clicks, sound effects, audible feedback) should stay silent. Pick an audio category that respects the switch (Ambient, Solo Ambient).
  - Never carry important information by sound alone. ([HIG Playing audio](https://developer.apple.com/design/human-interface-guidelines/playing-audio))
  - Make all feedback available through more than one channel. ([HIG Feedback](https://developer.apple.com/design/human-interface-guidelines/feedback))
- **visionOS:** buttons play sound because the platform has no haptics. ([HIG Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons))
- **Flutter:** `Feedback.forTap` plays the Android system click by default through `InkWell`. ([feedback.dart](https://github.com/flutter/flutter/blob/c119375/packages/flutter/lib/src/widgets/feedback.dart))

## Q3. The six anti-slop sources

| Key | Haptics | Press | Disabled | Loading | Success / error | Sound | Motion as feedback |
| --- | --- | --- | --- | --- | --- | --- | --- |
| UA | **Both directions:** "haptics on everything, or none on moments that deserve confirmation" (`reference/tells.md:61`). iOS: `.sensoryFeedback`/`UIFeedbackGenerator` for confirmations and selection changes, not every tap (`ios.md:34`); the Simulator can't show haptics (`ios.md:42`). Android: `HapticFeedbackConstants`/`LocalHapticFeedback` for confirms and long press (`android.md:32`) | No pressed state on tappables (`reference/tells.md:51`); custom tab bars judged on pressed states (`:44`); `TouchableOpacity` default fade everywhere → `Pressable` with a real pressed style (`stacks.md:19`) | — | A spinner for everything, even known-shape content (`reference/tells.md:53`) | Happy path only (`reference/tells.md:52`); `Alert.alert` for everything (`stacks.md:20`); undo over confirm (`treatment.md:51`); snackbar with undo (`android.md:17`); toasts for errors the user must act on (`web.md:44`) | — | Detectors `entrance-everywhere`, `decorative-pulse`, `reduced-motion`; **no detector id for haptics or press** |
| IMP | Sound/haptic as delight (`skill/reference/delight.md:32`) | Touch feedback (`skill/reference/adapt.md:151`) | Disable to stop double submit (`harden.md:208-224`) | `rule:product-components-skeleton-loading` (`operate.md:34`); determinate progress (`clarify.md:57`) | `rule:product-components-all-states` (`operate.md:32`); no confirmation of success is a fault (`critique-rubric.md:123-124`, `:377`); redundant confirmations are a fault (`:350`); `rule:android-components-snackbar` (`android.md:39`); undo over confirm (`clarify.md:37`) | No sound without consent; respect mute (`delight.md:55`); opt-in only (`overdrive.md:116`) | `rule:product-motion-state-not-decoration` (`operate.md:42`); `antipatterns.json` has 62 rules, none on haptics or press |
| HD | None | A press is a tiny scale-down (`skills/unslop/SKILL.md:172`); active state is a small surface step with a hairline, not a glowing gradient (`:150`); `transition-all`/`hover:scale` replaced by a surface step and press scale (`references/signs.md:86`) | — | — | — | — | Remove looping `animate-pulse`/`ping` on non-live things (`SKILL.md:170`, `signs.md:85`); short feedback durations (`SKILL.md:174`) |
| HM | None | Missing `:active`/`:disabled` (gate 26b, `references/gates.md:149`); `:active translateY(1px)` (`patterns.md:10`) | Disabled uses three channels, opacity 0.55 (`interaction-and-states.md:13-16`); a disabled control says why (`:89`); disabled by opacity alone fails (gate 39a) | Skeleton for known shape, spinner only in a button (`interaction-and-states.md:87`) | Celebratory toast for a visible effect (gate 16, `gates.md:145`); "if the effect is visible, no toast; toasts are for failures and invisible effects" (`gates.md:193`); silent success (`microinteractions.md:8`); toasts 4–6 s, failures only (`:30`); "Copied" for 2.5 s (`:42`); optimistic update (`:54`) | — | — |
| TS | None | Switch knob stretches while pressed (`references/motion.md:84`) | — | "Sending" after 300 ms (`references/system.md:186`) | — | No sound (`effects-usage.md:161`, `sections-library.md:796`) | — |
| FD | None | — | — | — | Publish → "Published" toast as an example (`SKILL.md:67`) | — | — |

**Verdict: both.**

- **Missing is the common tell.** All the sources that cover states flag missing feedback: no pressed state (UA, HD, HM, Apple), happy path only (UA, IMP), and a disabled control that doesn't say why (HM, Apple).
- **Overuse is the second tell**, in three forms:
  - Confirmation toasts and alerts: HM gate 16, IMP rubric `:350`, UA `Alert.alert`, and Apple's "they only need to know when it doesn't".
  - Haptics: UA `tells.md:61`, Apple "avoid overusing", and Android "less is more".
  - Sound without opt-in: IMP, TS and Apple.
- **Haptics:**
  - UA is the only skill source that names haptics, and it names both directions.
  - Neither UA nor any other skill turns this into a detector.

## Q4. What lookci can measure

| Input | Can see | Cannot see | Notes |
| --- | --- | --- | --- |
| Frame tree (D) | Roles, labels and rects; button count per screen | Disabled, selected and checked state (dropped in `src/maestro-hierarchy.ts`); any haptic or sound | Keeping `enabled` from the Maestro hierarchy is a small change (see Q2 Disabled) and unlocks `disabled-no-reason` |
| Screenshot (S) | Spinners, skeletons, blank content areas, toast and snackbar bars if still on screen | Press highlights (gone before settle); haptics; sound | D9 turns animations off and Reduce Motion on; a transient toast or ripple is caught only if it is still up when 2 frames match (not tested) |
| Maestro flow (F) | Before/after hierarchy around a `tapOn`; whether anything changed; whether a loading frame comes before the content | A held press (`tapOn` is one tap; `longPressOn` is a long press, not a held one); haptics | Maestro already compares the hierarchy after a tap for `retryTapIfNoChange` ([tapOn](https://docs.maestro.dev/api-reference/commands/tapon)). `waitForAnimationToEnd` passes silently at its timeout (default 15000 ms) ([waitForAnimationToEnd](https://docs.maestro.dev/api-reference/commands/waitforanimationtoend)) |
| App source (C) | Haptic calls and their count; legacy vibration; press-state APIs; alert and toast calls; sound calls | Whether the haptic fires at run time, or how it feels | The only input that sees haptics at all. lookci reads no source today; a swarm agent could |

### Per-stack grep table (for a C-kind check)

| Stack | Haptic calls | Legacy or raw vibration | Press-state signal | Missing-press signal | Alert / toast / sound |
| --- | --- | --- | --- | --- | --- |
| SwiftUI | `.sensoryFeedback(` | `AudioServicesPlaySystemSound(kSystemSoundID_Vibrate` | `configuration.isPressed` in a `ButtonStyle` | `.onTapGesture` on a non-`Button` view with no pressed style | `.alert(`, `AVAudioPlayer`, `AudioServicesPlaySystemSound` |
| UIKit | `UIImpactFeedbackGenerator`, `UISelectionFeedbackGenerator`, `UINotificationFeedbackGenerator` | same | `isHighlighted`, `configurationUpdateHandler` | `UITapGestureRecognizer` on a plain `UIView` | `UIAlertController`, `AVAudioPlayer` |
| Compose | `LocalHapticFeedback.current.performHapticFeedback(` | `Vibrator`, `VibrationEffect.createOneShot` | default `clickable` (ripple) | `indication = null`, `clickable(... indication = null)` | `AlertDialog`, `Toast.makeText`, `SoundPool`, `MediaPlayer` |
| Android Views | `performHapticFeedback(` | `Vibrator.vibrate`, `createOneShot`, `createWaveform` | `?attr/selectableItemBackground`, state-list drawables | `setOnClickListener` on a view with no background selector | `AlertDialog.Builder`, `Toast.makeText`, `SoundPool` |
| Flutter | `HapticFeedback.` | `Vibration` plugins | `InkWell`, `ElevatedButton` etc. | `GestureDetector(onTap:` wrapping a visible control; `splashFactory: NoSplash` | `showDialog(`, `SnackBar(`, `enableFeedback`, `SystemSound.play`, `AudioPlayer` |
| React Native / Expo | `Haptics.impactAsync`, `notificationAsync`, `selectionAsync`, `performAndroidHapticsAsync` | `Vibration.vibrate` | `Pressable` with `style={({pressed})`, `android_ripple` | `TouchableWithoutFeedback`; `Pressable` with a plain style object | `Alert.alert(`, `ToastAndroid`, `expo-av`/`expo-audio` |
| Web | — | `navigator.vibrate` | `:active` | `-webkit-tap-highlight-color: transparent` with no `:active` rule | `alert(`, `new Audio(` |

Sources for the API names: the API tables in Q1 and Q2. Grep is a heuristic: a wrapper hook (`useHaptics()`) hides the call, so the check must follow one level of indirection or accept misses.

## Q5. Proposed rows

**Owner decision:** two new kinds.

- **C:** the app source, read by a swarm agent.
- **F:** a Maestro flow. It taps, then compares the hierarchy or the frames before and after.

lookci has neither today. Without them, only the D, S and J rows below apply. Every hit stays a `suggest`, as with the existing rows.

| id | kind | Tell | Measure | Flag when |
| --- | --- | --- | --- | --- |
| `haptic-spray` | C | A haptic on every tap, scroll tick or navigation, instead of on outcomes and selection changes | Count haptic calls (grep table) per file and per handler; note which handlers are plain navigation or every-press callbacks | > 1 haptic call site per 3 tap handlers in a file, or any haptic inside a generic button wrapper used app-wide *(proposal)* |
| `haptic-double` | C | A custom haptic on a control that already plays one: iOS toggle, slider or picker, a Compose `combinedClickable` long press, Cupertino switch, picker, slider, refresh or context menu, or a Material `InkWell` long press | Haptic call inside the change or long-press callback of a control from the Q1 "already play haptics" table | Any such call, unless that control's own haptics are turned off (`hapticFeedbackEnabled = false`, `enableFeedback: false`) |
| `haptic-raw-vibrate` | C | A raw vibration used as UI feedback: `Vibrator` one-shots, RN `Vibration.vibrate`, `navigator.vibrate`, Expo `impactAsync`/`notificationAsync` on an Android-only path | Grep the raw-vibration column | Any call in a tap, toggle or submit handler. Alarms, timers and incoming calls are fine |
| `haptic-silent-outcome` | J | A destructive or money-moving action, or a failed submit, ends with no feedback beyond the screen change, while the app uses haptics elsewhere | Source (C) shows haptic use in the app; the judge reads the submit and delete paths | The app has ≥ 1 haptic call, and a submit/delete/pay handler has neither a success nor an error haptic nor a visible message *(proposal)* |
| `press-state-missing` | C | A tappable custom control with no pressed visual | Grep the missing-press column per stack | Any match on a node that renders as a button or row, rather than a full-screen dismiss area or similar |
| `disabled-no-reason` | D | A disabled primary action with nothing on screen saying why | Needs `enabled` kept in the frame tree. Find nodes with role button and `enabled: false`; look for a text node within 48pt *(proposal)* | A disabled button with no helper, error or hint text nearby, on a screen with ≥ 1 empty required field or none at all |
| `spinner-for-known-shape` | S | A lone centred spinner where list or card content of known shape will appear | Pixels: a small rotating-indicator blob (≤ 48pt) near the centre; frame tree: no list or card children in the content area | A spinner is the only non-chrome element for a content area ≥ 50% of the screen *(proposal)*. A spinner inside a button is fine |
| `loading-blank` | F | A blank or near-blank frame before content, with no placeholder or indicator | Capture right after launch or navigation, before waiting, and again after `extendedWaitUntil` | The first frame's content area is a single flat colour for ≥ 90% of its area and has no indicator *(proposal)*, while the second has content |
| `dead-tap` | F | A tap on something that looks tappable changes nothing on screen | Hierarchy and frame hash before and after a `tapOn` on each role-button node, after settle | No change in hierarchy or pixels, and no navigation, for a node that is not disabled |
| `toast-for-visible-effect` | F | A success toast or snackbar repeating what the screen already shows (an item added, a toggle flipped, a row deleted without undo) | After a tap, diff the hierarchy: a new bottom bar with text plus a visible change elsewhere | The bar has no action (no Undo), its text is a success word (`saved`, `added`, `done`, `success`, `copied`) and the tapped change is visible *(proposal)* |
| `error-in-toast` | J | A failure the user must act on is shown only in a transient toast, not next to the field or action | Force an error in the flow (empty required field, offline); read the frames after | The only error text sits in a bottom bar that disappears; nothing next to the field or action |
| `alert-for-everything` | C | Modal alerts used for routine messages and confirmations | Count `Alert.alert`, `UIAlertController`, `.alert(`, `showDialog(`, `AlertDialog` per screen file; read their titles | > 2 alerts per screen file *(proposal)*, or any alert whose only button is OK on a success path |
| `sound-without-optin` | C | UI sounds that play without a setting, or ignore the silent switch | Grep sound APIs in tap handlers. iOS: audio session category. Flutter: `enableFeedback` left on with custom sounds | A sound in a tap handler with no matching setting, or a `.playback` session for UI sounds. The Flutter `InkWell` default click on Android is a platform idiom and doesn't count |

**Split: 13 rows; C 6, F 3, D 1, S 1, J 2.** The 9 C and F rows need the owner to adopt the new kinds. `disabled-no-reason` needs a frame-tree change. Only `spinner-for-known-shape` and the two J rows work on today's capture.

## Where sources disagree

- **Success toasts:**
  - Android's snackbar page lists telling the user a change saved.
  - HM says that if the effect is visible, there should be no toast (`gates.md:193`). Apple says people mostly need to hear about failure.
  - FD uses a "Published" toast as its own example.
- **What toasts are for:** the Android toasts page uses a "Sending message…" progress toast as its example. HM keeps toasts for failures and invisible effects only.
- **Disabled opacity:** HM uses 0.55. M3 uses 0.38 for content, and 0.1 for a filled button's container.
- **Spinner placement:**
  - HM allows a spinner only inside a button.
  - Apple allows an in-button activity indicator, plus a progress indicator for longer loads.
  - TS shows "Sending" after 300 ms.
  - IMP wants skeletons, while Apple speaks of placeholders and never says skeleton.
- **Haptics on button presses:**
  - Android lists the button-press click as a valid use, as long as it isn't buzzy.
  - UA says not on every tap, and Apple warns against overuse.
  - A crisp `VIRTUAL_KEY` on every button is acceptable on Android but would be spray by UA's reading.
- **Sound by default:**
  - Flutter's `InkWell` plays the Android click sound by default.
  - IMP and TS say no sound without opt-in.
  - Apple only requires that silent mode be respected.
- **Confirmation versus undo:** UA and IMP prefer undo over a confirm dialog. Apple still asks for a warning before an unexpected, irreversible loss. Both agree for reversible actions.

## What does not transfer from web to mobile

| Web practice | Why it doesn't carry over |
| --- | --- |
| `:active` and `-webkit-tap-highlight-color` as the press mechanism | Native stacks use `isPressed`, `isHighlighted`, ripple or `InkWell`. HM gate 26b's CSS test has no direct native equivalent |
| Hover states as feedback | No hover on touch. Already covered in the catalog's web-only table |
| `navigator.vibrate` | Unsupported on iOS Safari, and a no-op on Firefox Android (BCD) |
| `cursor: not-allowed` on disabled | No cursor. Disabled must show through the control itself plus a reason |
| Toasts in a screen corner | Mobile uses a bottom snackbar above the navigation bar, or an inline message. Android 12+ toasts are 2 lines and carry the app icon |
| HD's tiny press scale-down as the universal press | Platform defaults differ (iOS highlight or dim, M3 10% state layer plus ripple). A scale-down fits a custom control, but on a system button it is not the idiom |
| TS and HM millisecond timings for toasts and "Sending" | Platform docs give `SnackbarDuration.Short`/`Long` and "a moment or two", not milliseconds. Treat these as web lore unless the owner adopts them |

## Licence notes

- **No text copied.** This note quotes no source at length. Short phrases in quotation marks come from UA (MIT) and HM (MIT), both with paths. Everything else is paraphrase.
- **Apple and Maestro:** cite only.
- **Android docs and the RN docs:** need attribution if text is copied (CC-BY).
- **MDN prose:** CC-BY-SA. Copying it would make the copy share-alike.
- **HD:** CC-BY-4.0. Any copied wording needs attribution.
- **androidx and Flutter:** cited by path and line, not copied.
  - The M3 opacity numbers are facts taken from Apache-2.0 source.
  - The m3.material.io pages are JS-only and were not readable.

## Open questions

1. **Adopt kind C (app source)?** It is the only way to see haptics and sound. Six rows depend on it. The swarm agents already read repos, but lookci's CLI does not.
2. **Adopt kind F (flow interaction)?**
   - It would mean tapping each button-role node and diffing before and after. That gives `dead-tap`, `toast-for-visible-effect` and `loading-blank`.
   - The cost is run time, and taps that mutate state (deleting, sending).
   - Should F run only on an owner-listed allowlist of safe taps?
3. **Keep `enabled` (and `selected`, `checked`) in the frame tree?** Maestro already reports them, and `src/maestro-hierarchy.ts` drops them. This is a small, pure change, and it unlocks `disabled-no-reason`. Does it change the frame-tree format that baselines compare (D3, D11)?
4. **Haptic-spray threshold and stance.**
   - Android accepts a light click on button presses. UA and Apple say not on every tap.
   - Pick a rule: "outcomes and selection only", or "no raw vibration, light clicks allowed".
5. **Success-toast stance:** HM and Apple's "silent success when visible", or Android's "snackbar for saved"? This decides whether `toast-for-visible-effect` ships, and whether it is iOS-only.
