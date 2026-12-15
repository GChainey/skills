---
name: sizzle-reel
description: "Make a sizzle reel of a feature: text in, demonstration next. An opener, then a short chapter card ('Leave comments for your agents') followed by a recorded demo of exactly that, repeated as often as the story needs, then the logo, the way Cursor shows a new feature. Length, shape and pace follow the goal for where it's going: scroll-stopping for X or LinkedIn, clear and never boring for an internal update. Built on html-recording: each demo is a real HTML recording with zooms that follow the mouse, laid out and tuned in Recording Studio's Reels view, exported as an MP4 for X, LinkedIn or YouTube, or as one HTML file for the web. Use when someone wants a sizzle reel, launch video, feature video, product teaser, 'show this feature like Cursor does', a reel for a case study, or a social post of a feature."
---

# Sizzle reels

A reel says what you can do, then shows it. Cursor's "New in Cursor: Annotate" is the reference
for the form:

| Scene | What it is | Typical length |
| --- | --- | --- |
| Opener | Logo, then the product in black and the feature in grey under it | ~3 s |
| Card | One sentence on white: what you can do. "Open your app in the browser" | ~2 s |
| Demo | The app in a window on a soft gradient, doing exactly what the card said. The camera pushes in on the action and follows the mouse | 4–8 s |
| … | Card, demo, card, demo, as many as the story needs | |
| Outro | The logo on black, optionally a link | ~2.5 s |

Hard cuts between scenes; all the motion is inside the demos.

**Length and beat count are outcomes, not rules.** Cursor's reel runs 43 s because that suits a
launch post on X; it isn't a target. Decide what the reel has to achieve for the people who'll
watch it, and let that set the length, shape, pace and number of beats.

## 0. Know where it's going and what it must do

Ask, if the user hasn't said: who watches this, where, and what should they know or do after?
Then pick the goal:

| Destination | The goal | What that means for the reel |
| --- | --- | --- |
| **X / Twitter** | Stop the scroll and get a repost or a click | Autoplays muted in a feed: the feature must be on screen in the first second or two, so keep the opener short or open on the best demo. Cards do the talking (no sound needed). Tight: cut every beat that isn't the best part; short reels get watched to the end and loop. 16:9 or 1:1 |
| **LinkedIn** | Look credible and be understood without sound | Same muted feed rules; a touch more context is fine (what problem this solves). 1:1 takes up more of the feed; 16:9 if it's also going on YouTube or the site |
| **Stories, Reels, TikTok, Shorts** | Hook instantly, keep thumbs from swiping | 9:16, record at phone size, fastest pace, fewest words per card |
| **Website hero or case study** | Show the craft, quietly | Loops silently, so it may not need an opener or outro; let demos breathe |
| **Internal / work** (Slack, Teams, a stakeholder update, a meeting) | **Clarity, and not boring.** People should understand the change, why it matters and what to look at, and want to watch to the end | Length is whatever it takes to make the point, no more. More beats are fine when each earns its place; a card can carry a bit more context ("Before: you had to…", "Why this matters"). Pace cards so people can read them. Still cut every wait, spinner and repeat |

"Not boring" is the same test everywhere: every scene moves the story on, no demo shows the same
thing twice, nothing on screen is waiting, and the viewer never has time to wonder why they're
still watching. If a beat fails that, cut it, whatever it does to the length.

It uses the **html-recording** skill and package for everything underneath (recording, editing,
the player). Use the npm package in a project (`npm i -D html-recording`, `npx html-recording …`),
or the skill's own copy for a one-off. Read that skill first if you haven't.

## 1. Write the beats first

Before recording anything, write the reel as text and show it to the user, with the destination
and goal on top so they can check you've read it right:

```
For:     Internal, the product team's Slack. Goal: they get multi-client in one watch
Opener:  New in DAISY / One app, every client
1. Pick a client from the sidebar
2. Every client keeps its own data
3. Open a state significant case
Outro:   enterpriseaigroup.com
```

The cards carry the whole story, so the copy matters most:

- **An instruction or a plain fact about what you can do**, never a slogan: "Leave comments for
  your agents", "Dial in your styles, live", "Check responsiveness".
- **Short enough to read in the time it's up.** Under seven words for social; internal cards can
  run a little longer when the extra words add context. Sentence case. No full stop, no
  exclamation mark, no emoji.
- **Each card is one thing the next demo shows.** If the demo would need two cards, it's two beats.
- **As many beats as the goal needs.** Social usually lands at three to five; an internal
  walkthrough can take more. If it starts to feel like a tutorial, cut or split it into two reels.
- The opener names the product and the feature; nothing else.

## 2. Record one take per beat

With html-recording: one clip per beat, each starting from where the user would be. Keep each to
what its card says, 3–8 seconds of real action, with a beat of stillness at each end so the cut
lands cleanly. Faster cursor glides (300–400 ms) read better in a reel than the default.

- 16:9 and 1:1 reels: record at a desktop size (1440 × 900).
- 9:16 (stories): record at a phone size (390 × 844), or the window ends up small in a tall frame.

Then add zooms that follow the mouse, in Recording Studio (**Zoom on clicks** does most of it) or
by writing `<name>.edit.json` (see html-recording's studio section). The reel plays each take
through its edit.

## 3. Lay out the reel

A reel is `<name>.reel.json` beside the takes it uses:

```json
{
  "version": 1,
  "shape": "16:9",
  "background": "dusk",
  "cards": "light",
  "brand": { "mark": null },
  "scenes": [
    { "id": "a", "type": "opener", "title": "New in DAISY", "sub": "One app, every client", "duration": 3000 },
    { "id": "b", "type": "card", "text": "Pick a client from the sidebar", "duration": 2000 },
    { "id": "c", "type": "demo", "take": "tenancy-switch.json", "from": 1200, "to": 7000 },
    { "id": "z", "type": "outro", "text": "enterpriseaigroup.com", "duration": 2500 }
  ]
}
```

- `shape`: `16:9` (X and LinkedIn posts, YouTube, a website hero), `1:1` (LinkedIn and Instagram
  feeds), `9:16` (Stories, Reels, TikTok, Shorts).
- `background` behind the demo windows: `dusk`, `sand`, `ink` or `brand`. `cards`: `light` or `dark`.
- `brand.mark`: a logo image URL or a path beside the reel; a plain mark otherwise.
- A demo's `take` is the recording's path relative to the reel; `from`/`to` are ms of the raw take;
  `window` (0.5–0.96) is its share of the width. Its length is the edited length of that part.

Or let the studio start it: **Reels → New reel** builds an opener, a card and a demo per take in
the folder, and an outro.

## 4. Hand it to the user in the studio

```bash
npx html-recording studio <folder>       # then Reels
```

They reorder scenes by dragging, edit card text in place, drag a scene's right edge on the
timeline to change its length (a demo's end in its take), pick the background, shape and card
style, and jump to **Edit the take** to change its zooms. Don't iterate on numbers in chat once the
studio is open.

## 5. Export

From the studio (**Export MP4**, **HTML**) or the command line:

```bash
npx html-recording reel <name>.reel.json --mp4 <name>.mp4      # needs ffmpeg
npx html-recording reel <name>.reel.json --single <name>.html
```

The MP4 is rendered frame by frame from the same player at full size (1920 × 1080 for 16:9), so it
matches the HTML exactly; a 35-second reel takes about a minute. The HTML file holds the player,
the reel, its takes and their assets, and opens from disk. On a site, the player is
`tools/player/reel.js` (`<html-reel src="name.reel.json" controls>`), beside
`rrweb-replay.min.js` and `edits.js`.

Before sending it on, watch it once end to end, or check frames: `ffmpeg -i name.mp4 -vf
"fps=1,scale=480:-1,tile=4x6" -frames:v 1 sheet.jpg`. Every card should be readable in its time,
every demo should show what its card says, and the reel should meet the goal you set in step 0:
would someone in that place, with that attention span, watch to the end and get it? If a stretch
drags, cut it rather than speed it up.
