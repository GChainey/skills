# Rehearsal: daisy-sources-page

This is the case page with Properties docked as a full-height right column (case-shell.tsx and case-properties-sheet.tsx, checked against `.context/properties-full-height.png`), with its Chat tab open. The chat is not inside a dialog, so View opens the one document dialog (Paper G1) over the page. There's no dialog stacked on a dialog.

- **Built from:** `daisy-sources-dialog`. The real ThinkingOrb, its captions and timings (0/900/1800ms, answer at 2200ms, sources 500ms later), the answer and sources entry, and the document dialog's look and motion are all kept.
- **The page** (1120×820 stage, browser window inset 40):
  - nav rail (filler)
  - top bar, 56 tall: breadcrumb "Caseload › 7 Station Street, Guildford" and the pressed panel toggle
  - title "7 Station Street, Guildford NSW 2161" and a meta line of bars
  - underline tabs Status · All documents · RFI
  - the pill stepper, with real labels and a hugging pill width at this measure
  - the Assessment step card, as bars
- **The panel:**
  - 384 wide, full height
  - title row "Properties" + X, 56 tall, so its rule continues the top bar's line
  - segmented Summary · Activity · Chat · Documents, with Chat on
  - then the chat
- **Source cards:**
  - title 14/500, meta 12 in the secondary ink
  - the excerpt as a quote: 13/20 secondary ink, a 2px #FACC15 rule, 8px inset, clamped to 3 lines
  - then View (xs, no icon)
  - 16 padding, 4 under the title, 8 between the rest
- **Document dialog:** over the page and the panel, both dimmed. It has the name, Page 4 of 5, the Cited passage chip, Fit page / Fit width, a New tab outline button and the X, plus thumbnails, the whole page and the line-by-line highlight. Close returns to the chat.
- **Gate:** `--gate` ends `rehearsal passed` on the full run. The remaining candidates are two `near aligned` lines (the URL vs the breadcrumb, the Properties title vs the tab text) and the product-faithful thread jump when the answer lands.
- **Video:** `.context/daisy-sources-page.mp4`, 2240×1640, 60fps, about 13.6s.
- **Not checked:** no compact design; plays once; sampling gaps under load; no second-agent review. The stepper pills hug their labels rather than stretching as the product's do at 1280+, because this page column is narrower.

## Update: excerpt-first source cards

The cards now follow Paper, Dialogs · Surfaces, frame H, option E (node 14N1-0, values read through the Paper MCP).

- **Card:** 16 padding, white, 1px edge, radius 8, gap 8.
- **Excerpt:** leads at 14/20 in the foreground ink, in curly quotes, clamped to 4 lines. No rule, no italics.
- **Citation row:** "Statement of Environmental Effects · p. 4" or "Site Survey Plan · p. 1" (12/16, secondary, truncating, flex 1), with an xs outline View on the right.
- **Shell and timings:** both kept.
- **Gate:** passes.
