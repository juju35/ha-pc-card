# Changelog

## 1.1.7 - 2027-01-01

### Fixes
- **`animations: false`** stops everything that moves in the card: its transitions too, and what still moved outside the illustrated header. Its states and its buttons stay.

### Performance
- The JavaScript files of the release are minified: they are about a quarter smaller, so dashboards download and read them faster. Nothing else changes.

## 1.1.6 - 2026-12-27

### Fixes
- With the classic header (`illustration: false`), a page scrolled to its end no longer moves up when the card is drawn again.
- When a value changes, the card is updated in place instead of being written again: hover, focus, scroll and animations are kept.

## 1.1.5 - 2026-12-27

### Performance
- The card is no longer written again when an update changes nothing it shows, such as a sensor's last decimals.

## 1.1.4 - 2026-12-26

### Fixes
- The dashboard no longer jumps back up when the card is drawn again.

## 1.1.3 - 2026-12-13

### Fixes
- Mini card: `illustration: false` now applies to the collapsed view too. Only the expanded view honoured it: the collapsed card kept the illustrated header. It now shows the plain compact header — the CPU ring around the state badge, the title, the status and the CPU and RAM chips (which still follow `bar_tap_action`) — and the zoom button works as before.

## 1.1.2 - 2026-12-12

### Fixes
- **The cards no longer stay in English on the first opening of the app**: only English ships in the bundle, every other language is fetched when a card first needs it, and the cards are redrawn once it is in. That redraw only reached the cards attached to the page, while Home Assistant builds a view's cards and gives them their state before attaching them (one by one in the masonry view, and a cached view keeps them detached): a card drawn in English meanwhile kept English until the page was reloaded, whatever its `language` option. Every card and visual editor configured so far is now redrawn, attached or not; the language picked in Home Assistant's profile is fetched at start-up even when the page does not show it yet; and a language file that fails to load (a cold start, a network hiccup) is fetched again a few times, with a growing delay, instead of leaving English for good.
- **Buttons per the ha-* charter**: no filled button any more — the power buttons (Lock, Sleep, Restart, Shut down) are round outlined buttons with their icon in colour, Shut down outlined in red; Wake is outlined in green (the main action of a computer that is off); the confirmation's Cancel is neutral and its Shut down / Run button outlined in red, with an 18 px radius.

## 1.1.1 - 2026-12-10

### Fixes
- Status pill: placed again whenever the card's width changes, even by a fraction of a pixel. The width was rounded, so a card crossing a CSS breakpoint by a quarter of a pixel kept the old placement, the title cut beside the label.
- Status pill: a title or a label cut by less than a pixel is now seen — their whole widths are measured from their text (fractional), not from the whole-pixel scroll and client widths.

## 1.1.0 - 2026-11-29

### Features
- `bar_tap_action`: a tap on the CPU, GPU or RAM bar can run a Home Assistant action (`more-info`, `navigate`, `url`, `perform-action`, `toggle`, `none`), for all the bars or per role (`cpu`, `gpu`, `ram`) — e.g. press a HASS.Agent button that opens the Task Manager. The mini card's CPU and RAM chips follow it too. `confirmation` asks first at the top of the card, with its own text or a generic question (translated in every language). A long press still opens the sensor's history. Closes #14.

## 1.0.5 - 2026-11-27

### Fixes
- Tiles have the 10 px corner radius shared by the ha-* cards.

## 1.0.4 - 2026-11-25

### Fixes
- A session state of `Unlocked` (HASS.Agent `SessionState`) no longer shows the computer as locked: the card matched `lock` inside `unlocked`. Fixes #9.

## 1.0.3 - 2026-11-24

### Maintenance
- The card source is split into ES modules: `src/pc-card/` (entry `src/pc-card/index.js`), `src/shared/` (entry `src/shared/index.js`), cut at its sections, with the translations in one file per language (`i18n/<lang>.js`). `scripts/bundle.mjs` concatenates them back, in their original order, into the same single file and per-language files as before; the tests evaluate that bundle.

## 1.0.2 - 2026-11-22

### Performance
- Card picker: the previews are back (`preview: true`), and light. Each card's preview is drawn only once it scrolls into view of Home Assistant's card picker, which otherwise builds the preview of every card at once: until then it holds Home Assistant's state (no render, no history request, no animation). On a dashboard or in the card editor the card is drawn as before.

## 1.0.1 - 2026-11-22

### Performance
- Card picker: the cards no longer ask Home Assistant for a live preview (`preview: false` in `window.customCards`). The picker drew every card at once (history requests, animations), which made the list slow to open; it now shows each card's description instead.

## 1.0.0 - 2026-11-22

### Features
- First release: `pc-card` and `pc-mini-card`. The computer's state (on, locked, asleep, off), the signed-in user and the uptime; CPU, GPU and RAM as bars with their last 24 hours behind them, the clocks and temperatures; the disks with their free space; lock, sleep, restart and shut down (with a confirmation at the top of the card), wake by its button or by Wake on LAN; an illustrated desk whose screen and tower light follow the state. System Bridge, HASS.Agent, LNXlink and the Home Assistant app on a Mac, found on the computer's device.
