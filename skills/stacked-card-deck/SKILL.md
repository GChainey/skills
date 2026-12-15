---
name: stacked-card-deck
description: Reusable stacked-card deck component for dashboards, queues, triage stacks, approvals, and focused one-at-a-time review flows. Shows depth (the next two cards peeking behind the front card) so users sense a full queue without visual overwhelm. Use when building a dashboard inbox/triage widget, approval queue, onboarding/checklist deck, or Q&A/objections stack in any React, Next.js, or plain CSS project, or when asked for "stacked cards", "the objections card deck", or "one-at-a-time queue cards".
---

# Stacked Card Deck

A focused one-at-a-time card stack originally built for Enterprise AI's Objections Deck and generalised for **dashboards, triage queues, approvals, and guided review flows**.

The viewer sees **one active card** in full clarity while **up to two upcoming cards peek beneath it** (`data-pos="1"` and `"2"`), communicating "there are more items waiting, deal with this one first" without turning the screen into a noisy list.

## When to use it
- **Dashboard queues & triage widgets:** pending approvals, flagged exceptions, incoming reviews, or tasks where the user acts on one item at a time (`mode="queue"`).
- **Editorial / highlight decks:** buyer objections, customer quotes, key insights, or feature spotlights (`mode="cycle"`).
- **Avoid when:** users must compare multiple rows side-by-side, bulk-select, or scan/filter a table.

## Reusable files in this skill
Copy both files straight into any React/Next.js repo (zero external dependencies):
- [templates/StackedCardDeck.tsx](templates/StackedCardDeck.tsx) — generic TypeScript component (`<T>`) supporting both `mode="cycle"` (browse `1 / N`) and `mode="queue"` (act/dismiss front card to promote the next, with an `emptyState` slot).
- [templates/StackedCardDeck.module.css](templates/StackedCardDeck.module.css) — composite-only 60fps CSS Module with depth transforms, reduced-motion crossfade, and CSS custom property theming.

## Core mechanics (do not break these)
1. **Single CSS Grid cell (`grid-area: 1 / 1`)** with `transform-origin: 50% 100%` so cards scale down cleanly around their bottom edge.
2. **Five discrete positions (`data-pos`):**
   - `0` — front active card (`z-index: 3`, full opacity, interactive)
   - `1` — first peek (`z-index: 2`, `translateY(16px) scale(0.9306)`)
   - `2` — second peek (`z-index: 1`, `translateY(30px) scale(0.8611)`)
   - `out` — card that just left (`z-index: 4`, `translateX(-6%)`, `opacity: 0`, `pointer-events: none`)
   - `hidden` — remaining queued cards (`z-index: 0`, `opacity: 0`, `pointer-events: none`)
3. **Hide peeking card interiors:** `.deckCard:not([data-pos="0"], [data-pos="out"]) .cardInner > * { opacity: 0 }` prevents ghost text from cluttering the peeking edges.
4. **Composite-only motion:** animate only `transform` (`360ms cubic-bezier(0.77, 0, 0.175, 1)`) and `opacity` (`240ms ease`). Under `@media (prefers-reduced-motion: reduce)`, disable horizontal/vertical motion and crossfade instead.
5. **Accessibility:**
   - Every non-front card sets both `aria-hidden={!isFront}` and `inert={!isFront}` so keyboard focus never traps inside peeking cards.
   - `ArrowLeft` / `ArrowRight` step through cards when the deck has focus (in `cycle` mode).
   - Queue count (`1 / N` or `N remaining`) uses `aria-live="polite" aria-atomic="true"`.

## Theme tokens
Override any token on the deck wrapper (or inherit from your app's design system):

| Token | Grey (default) | Oatmeal | Dark Ink |
| --- | --- | --- | --- |
| `--deck-outer-bg` | `#FFFFFF` | `#FFFFFF` | `#141414` |
| `--deck-card-bg` | `#F2F3F5` | `#F0EEEA` | `#1C1C1C` |
| `--deck-border` | `#E4E6EA` | `#E5E1D9` | `#2A2A2A` |
| `--deck-ink` | `#0A0A0A` | `#0F0D0B` | `#FAFAFA` |
| `--deck-muted` | `#6B7280` | `#66635E` | `#A1A1AA` |
| `--deck-accent` | `#0A0A0A` | `#0F0D0B` | `#8EDFF9` |
| `--deck-on-accent` | `#FFFFFF` | `#FFFFFF` | `#0A0A0A` |
| `--deck-height` | `280px` | `280px` | `280px` |
| `--deck-radius` | `12px` | `12px` | `12px` |

## Dashboard usage example (`mode="queue"`)
```tsx
<StackedCardDeck
  label="Pending approvals"
  mode="queue"
  items={pendingApprovals}
  getKey={(item) => item.id}
  emptyState={<p>All caught up — zero items waiting.</p>}
  renderItem={(item, { advance }) => (
    <div className="flex h-full flex-col justify-between">
      <div>
        <span className="text-xs text-neutral-500">{item.category}</span>
        <h3 className="mt-1 text-xl font-medium">{item.title}</h3>
        <p className="mt-2 text-sm text-neutral-600">{item.summary}</p>
      </div>
      <div className="flex items-center gap-2 border-t pt-4">
        <button onClick={() => { approve(item.id); advance(); }}>Approve</button>
        <button onClick={() => { snooze(item.id); advance(); }}>Skip for now</button>
      </div>
    </div>
  )}
/>
```

## Browse / Q&A usage example (`mode="cycle"`)
```tsx
<StackedCardDeck
  label="Common questions"
  mode="cycle"
  items={faqs}
  getKey={(item) => item.id}
  renderItem={(item) => (
    <div className="flex h-full flex-col justify-between">
      <p className="text-2xl font-normal">{item.answer}</p>
      <p className="border-t pt-4 text-base text-neutral-500">&ldquo;{item.question}&rdquo;</p>
    </div>
  )}
/>
```
