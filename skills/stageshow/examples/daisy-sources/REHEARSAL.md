# Rehearsal: daisy-sources

The Daisy Assess AI assistant: a suggested question is sent, Thinking, the answer streams, two sources arrive in one grey shell, View opens the Statement of Environmental Effects in its own tab at page 4 with the passage highlighted. The assessment form behind stays put.

- **Gold copied:** `ai-chat` (question sent, Thinking, streaming with its height, sources last). The second window coming forward borrows the terminal satellite from `hero-demo`.
- **What changed:**
  - **Look:** the product's tokens (Geist, zinc inks, the dialog's #F4F4F5, white cards on 1px #09090B1A edges, radius 8 cards and 12 shell, 24px xs View buttons, lucide icons as the product uses).
  - **Layout:** pinned, bottom bleed at 800×680. The browser window holds the dialog: form column as filler, AI column real.
  - **Doc window:** the document's tab comes forward over the form's filler only.
  - **Playback:** plays once and the payoff holds; the poster is the payoff.
- **Real strings:** AI assistant and its four tabs, Ask about this assessment, the question, the answer, the two sources, View, the document's title and status, the 5.3 heading and the passage.

## Captured

- **Wide (800):**
  - poster (`--reduced`), contact sheets at 500ms, the Ask beat and the View beat at 100ms
  - `--gate` ends `rehearsal passed`
  - remaining candidate: `tight lines` in a `.ds-section` while the doc window covers the form (filler under a window)
- **Video:** CDP screencast at 2× through page zoom, encoded with ffmpeg to `daisy-sources.mp4` (1600×1360, 60fps, about 10.8s including a 2.5s end hold).

## Not checked or not shipped

- **No compact design.** A desktop window holding this chat is taller than wide at 358, which breaks the window-shape rule, and an AI-panel-only redesign made the framing checks treat the document window as the hero. This is a video for a desktop review, not a phone-column embed. At 390 the wide design is shrunk and `--gate` fails (`spills its slot`, `near aligned`). Both come from the shrink.
- **Dark theme, glass and other looks** were not filmed. The product is light only.
- **No loop.** It plays once, the way `ai-chat` does. There's no product-faithful reset with a visible cause (the chat doesn't clear itself).
- **Coverage:** sampling gaps under machine load make film's coverage `inconclusive`. Motion was also checked by eye on the 100ms sheets.
- **Fresh-eye review** (`review.md`) was not run by a second agent.

## v2: the product's Thinking, answer and sources

Read from the app: `src/components/ui/agent-orb.tsx` and `src/components/case/case-assistant.tsx`, plus `DEMO_THINKING_MS` in `src/data/demo-chat-answers.ts`.

- **Thinking:**
  - The real `thinking-orbs` 0.1.1 `ThinkingOrb` (copied from the app's `node_modules` into this skill's), at its 20px preset with `theme="auto"`.
  - Its caption sits 8px to the right in the muted ink.
  - It steps as `useAgentStatus` does: searching ("Searching the case documents…") at 0, solving ("Checking the planning controls…") at 900ms, composing ("Writing the answer…") at 1800ms.
  - The answer lands at 2200ms (`DEMO_THINKING_MS`).
- **Answer:** no longer streamed (the product doesn't stream). It arrives whole, using tailwindcss-animate's `enter` keyframes: opacity 0 and 0.5rem below, over 500ms `ease`.
- **Sources:** the same animation, 500ms behind, fill-mode backwards (`delay-500 fill-mode-backwards`). The orb is removed in the same frame the answer lands, as in the product.
- **Kept from v1:**
  - Every other beat and the framing.
  - The question still drops in as the empty state closes. The orb rides in the same block, so it arrives with the question instead of pushing the closing empty state.
- **Moved:** the cursor's rest point is now beside the form's header, because the old one ended up on the question after the answer pushed it up.
- **Gate:** passes. The remaining candidate is `jump: question y -267px at the answer`. That is the product's own behaviour: the answer is appended at full height to a bottom-anchored thread, so the thread moves up in one frame.
- **Caption size:** text-sm in the product, the same size as the answer. Here it is 13px, as all chat text on this stage is.
