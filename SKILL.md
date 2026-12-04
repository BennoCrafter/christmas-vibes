---
name: christmas-vibes
description: Adds a Christmas look to a project's UI: falling snow, a reindeer sleigh flying past, and a snowman who does tricks. Use when the user wants an app or site to feel festive, Christmassy, wintery or snowy, or types /christmas-vibes.
---

# Christmas vibes

Add three things to the project's UI:

1. **Falling snow**: a full-window overlay, drawn at 30 fps, with gentle wind and sway.
2. **Reindeer sleigh**: flies right to left about 6 s after start, then every minute or two.
3. **Snowman**: stands on the top edge of the main screen's most prominent card. A tap does a random trick (hop, tip hat, toss hat, flurry, call the sleigh, Christmas Eve countdown, chat); every tenth tap he melts and comes back. Pressing him shrinks him a little; a tap then does the trick. Holding him makes him squish and tremble harder; letting go sets off a snow explosion: a shockwave, then flakes thrown up that drift back down as snow. Everything is sized from his height, the sleigh included, so the reindeer always match him.

Nothing else: no settling snow, lights, music or themes, unless the user asks for them by name.

## References

The reference code is the source of truth for drawings, tuning numbers, behaviour and the snowman's Christmas lines. Port it rather than redesigning it.

`references/web/christmas.js` + `christmas.css`: vanilla, dependency-free, `mountChristmas({ snowmanHost, strings })` returns `{ destroy }`. `example.html` shows it running.

Anything rendering to the DOM uses it as is. For any other stack (SwiftUI, Compose, Flutter, a game engine), port its logic to that stack's drawing model, keeping the same drawings and numbers.

## Steps

### 1. Inspect

Read the project until you can name the exact file and spot for each of these:

- **Root**: where an app-wide overlay mounts (the root layout, `index.html`, or the native root view).
- **Snowman host**: the card or panel he stands on: wide, near the top of the main screen, with nothing directly above it. Note whether an ancestor clips overflow (`overflow: hidden`, a scroll view's top edge), since that would cut him off.
- **Strings**: the project's i18n system (`i18next`, `vue-i18n`, `Localizable.xcstrings`, a `lang/` folder…), or none.
- **Off switch**: the project's existing settings or preferences mechanism, or none.
- **Build and run**: the commands that build the project and launch it.

### 2. Ask

Ask one round with AskUserQuestion, all three questions at once:

1. **When it's active**, recommended option first:
   - *Date window + off switch* (recommended): on automatically 1 Dec to 6 Jan, a setting turns it off, and a date override previews other days.
   - *Date window only*: on and off by date.
   - *Toggle only*: off until the user turns it on.
2. **Snowman spot**: propose the host from step 1 by name (e.g. "on top of the Today card, right side"), plus one or two alternatives and "bottom-left corner of the window".
3. **Check the result**:
   - *Build + run with a screenshot* (recommended when a browser or simulator is available)
   - *Build only*
   - *Nothing*

### 3. Implement

Port the reference into the project in its own idiom: its language (TypeScript if the project uses it), file layout, naming and formatting.

- **Web frameworks**: keep the vanilla module and mount it once at the root, in the framework's lifecycle (React `useEffect` returning `destroy`, Vue `onMounted`/`onUnmounted`, Svelte `onMount`). Guard against server rendering, since the module needs `window`. Import the CSS the way the project imports global CSS.
- **Activation**: implement the user's choice. The off switch goes into the existing settings mechanism and its UI. Without one, use `localStorage` (or the platform's equivalent) plus the smallest visible control that fits the app. The date override is `?date=YYYY-MM-DD` on the web, or a launch argument on native platforms.
- **Strings**: every user-visible string (bubble lines, the snowman's accessibility label, the setting's label) goes through the project's i18n, with translations for every language the project already ships. With no i18n, use plain English.

These four are hard rules. Every port keeps all of them:

- **Reduce Motion**: with it on, snowfall, flurries and the sleigh stay off; the snowman stands still but still talks.
- **Paused when unseen**: nothing animates while the tab is hidden or the app is in the background (`requestAnimationFrame` already pauses; native needs the scene phase or app lifecycle).
- **30 fps cap**: on the steady snowfall. Only a flurry's few seconds may run at full frame rate, since fast flakes stutter at 30.
- **Taps pass through**: the overlays never take input (`pointer-events: none` or the platform's equivalent); only the snowman himself is hit-testable.

Step 3 is done when every file from step 1 has its change, the build passes, and each hard rule can be pointed to in the code.

### 4. Check and report

Check the way the user chose in step 2. With a screenshot, preview Christmas Eve via the date override, and confirm snow is falling, the snowman is standing on his host unclipped, and the page underneath still takes clicks.

Then list the files you changed, how to turn the look off, and how to preview another day.
