---
name: quiet-canvas-ui
description: Use when designing or critiquing complex web apps, dashboards, workflows, or document-analysis UIs to avoid card soup, replace modal-heavy flows with quiet unified canvases, add 3-level traceability/trust interactions, and place brand without feeling like generic B2B.
---
# Quiet Canvas UI

Use this skill to design or critique complex work software so it feels calm, branded, and consumer-grade instead of generic card-heavy B2B SaaS.

## 1. Container escalation (weakest to strongest)
Always reach for the lightest container that creates hierarchy. Never default to wrapping every section or record in a bordered Card on a muted canvas ("card soup").

1. **Spacing** (whitespace and grouping)
2. **Hairline divider** (full-bleed 1px rule)
3. **Borderless section** (heading + content directly on the primary canvas)
4. **Card** (reserved strictly for a self-contained widget, hard boundary, or discrete physical-object artifact such as a real letter, document thumbnail, or standalone human comment)

## 2. Caseload & index views
- **Replace KPI card strips with one editorial triage line** set in type (for example: "7 items need attention: 3 overdue, 4 at risk"). Rank priority with typographic weight and selective color, not boxes.
- **Render records as hairline rows, never one Card each.** Group rows by action or urgency so the eye scans clean columns.
- **Lead with the human-meaningful title** (such as address or subject), followed by monospace ID, stage, a quiet visual progress/clock bar, owner avatar, and a next action revealed on hover.
- **Inspect without navigating away:** use an optional non-modal side preview panel (340 to 420px wide) separated by a hairline rule.

## 3. Non-dialog workflows
- **Never trap multi-step or context-dependent workflows inside modal dialogs.** If the user needs to cross-reference source documents, history, or other records while deciding, a modal breaks the workflow.
- **Container decision rule:**
  - **Modal dialog:** short confirmations, destructive actions, or single isolated inputs with zero external context needed.
  - **Non-modal drawer / side panel:** inspecting details or quick edits while keeping the primary list visible.
  - **Full-page unified canvas:** complex multi-document workflows, reviews, and drafting. Use a thin persistent header (stage stepper + key clock/status) and resizable panes separated by full-bleed hairlines. Collapse AI assistants to a quiet toggleable pane or floating trigger.

## 4. Traceability and trust (3-level progressive disclosure)
Unify human comments, RAG citations, and AI form/drafting suggestions under one consistent interaction grammar so users verify trust without losing flow:

1. **Level 1 (Inline cue):** A compact, quiet provenance mark right beside the claim, field, or sentence. Visually distinguish human raiser, source document citation, and AI suggestion without adding clutter.
2. **Level 2 (Hover peek):** Hovering reveals a rich, zero-click preview card with the exact quoted passage, document/page or person + timestamp, and enough surrounding context to verify most claims without clicking.
3. **Level 3 (Click to anchor, not navigate):** Clicking scrolls to and highlights the exact passage inside the linked document pane (or opens a non-modal peek if collapsed) while keeping cursor, draft, and form state completely intact.

## 5. Selective non-B2B brand placement
- **Warm ground over default zinc:** start with an intentional warm off-white or stone canvas rather than generic grey-on-white.
- **One signature accent, kept strictly separate from status:** never mix brand/action color with semantic warning/overdue/success colors.
- **Typographic voice and editorial numerals:** pair a clean UI sans with an intentional display/serif or monospace voice, and give the product's hero number (statutory days, balance, countdown) deliberate typographic treatment.
- **Physical-object metaphor:** let the single most important legal or creative output (such as a council letterhead letter or notebook page) be the one elevated physical object on a quiet desk canvas.
- **Concentrate brand in deliberate moments:** workspace switcher and tenant identity, empty states, completion moments, and primary outputs, while keeping day-to-day chrome quiet.

## 6. Review checklist before shipping a screen
- Count the borders: remove every outer wrapper box and per-row card border that does not mark a true discrete object.
- Check workflow containers: move any dialog that requires reading outside context into a split pane or full-page canvas.
- Verify traceability: confirm every AI output or human note supports inline cue -> hover peek -> in-flow click anchor.
- Audit color discipline: confirm brand accent never collides with status/alert colors.
