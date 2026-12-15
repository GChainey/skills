# Rehearsal: daisy-sources-dialog

This is v2 of `daisy-sources` (same look, the real ThinkingOrb, the same chat beats up to the View click) with one change: View opens the document in the app, as a dialog over the assessment. It mirrors Paper "G1 · Document tab: whole page, thumbnails" (Daisy Assess, page Dialogs · Surfaces, node 14DJ-0), read through the Paper MCP.

## The payoff

- **Overlay:** the product's `bg-black/50`, fading in over 200ms.
- **The dialog:**
  - Radius 12, white, the product's dialog shadow `0 24px 48px rgba(0,0,0,.18)`.
  - It enters from scale 0.96 and opacity 0 over 200ms with an ease-out curve (`cubic-bezier(0.23, 1, 0.32, 1)`), centred origin, no bounce.
  - On close it leaves the same way in 150ms.
- **Placement:** inset 40px at the sides and below both column headers. The dimmed "Assessment" and "AI assistant" headers and the edges of the source cards stay visible behind it.
- **Header** (single inset 11px, close to G1's 56px height):
  - name, and "Page 4 of 5"
  - the yellow chip "Cited passage · page 4"
  - Fit page / Fit width / 68%
  - a 32px ghost close X (in place of G1's Download)
- **Thumbnail rail:**
  - 5 thumbs drawn with G1's line bars
  - page 4 has a 2px ink ring and its yellow mark
- **Centre:** page 4 fitted whole on the grey. It has the running head, "5 Assessment", 5.1, 5.2 and 5.3 Rear setback, then the passage (in Arial, as in G1).
- **Highlight:** sweeps the two passage lines one at a time (380ms each, 220ms apart).
- **Close:** after a 2.6s hold the cursor closes the dialog, and the chat returns with the source card where it was.
- **Poster:** the document dialog open, the passage highlighted, the assessment dimmed behind.

## Captured

- **Wide (800):**
  - poster, contact sheet at 500ms
  - the open beat at 60ms and the close beat at 60ms
  - `--gate` ends `rehearsal passed`
  - remaining candidate: the product-faithful thread jump when the answer lands, as in v2
- **Video:** `.context/daisy-sources-dialog.mp4`, 1600×1360, 60fps, about 13s.

## Not checked

- **Page scale:** to fit the page whole at this stage size, its text is about 5.8px (about 11.6px in the 2× video). The highlight and headings read; body text is small.
- **View icon:** View keeps its arrow-up-right icon from v2. That icon suggests a new tab, which is wrong for this variant if it ships.
- **Same as v2:** no compact design, plays once, sampling gaps under load, no second-agent review.
