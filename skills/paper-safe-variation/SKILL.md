---
name: paper-safe-variation
description: MANDATORY before ANY Paper (paper.design / mcp__paper__* ) write, edit, restyle, move, replace, or delete. Whenever a request touches an existing Paper design — convert, change, update, redesign, "make a variation", "apply X to this", "do this in another section" — FIRST duplicate the user's current selection and make ALL changes on the copy. NEVER modify, restyle, replace content inside, move, or delete the user's original/selected nodes in place. Do NOT assume the user already duplicated it for you.
---

# Paper: always riff on a duplicate, never the user's original

The user's Paper designs are precious and there is **no reliable undo from the MCP side** — modifying an original in place is destructive and cannot be walked back. This has caused real harm before. Treat the user's existing nodes as read-only.

## The rule (do this every time)

For ANY Paper task that alters or riffs on an existing design:

1. `get_selection` (and `get_basic_info` if needed) to see exactly what the user has selected / is pointing at.
2. `duplicate_nodes` on that selection (or the artboard/frame it belongs to). Paper auto-places the copy in empty canvas space.
3. Make **every** edit on the DUPLICATE only. Use the `descendantIdMap` returned by `duplicate_nodes` to target cloned child nodes.
4. Leave the user's original selection **completely untouched**.

Never call `write_html` (replace mode), `update_styles`, `move_nodes`, `set_text_content`, or `delete_nodes` against the user's original nodes — only against your duplicate.

**Do not assume** a frame is a throwaway copy the user made for you, even if it looks duplicated. If you're not certain a node is yours to edit, duplicate first, then proceed (or ask).

New from-scratch designs (no existing design referenced) don't need a duplicate — just create on empty canvas.

## When the user wants CODE, not a design

If the intent is to **implement / build** a design in the product, work in the **code repository** — do not reproduce, mock, or "design" it in Paper. When unsure whether the user wants a Paper mockup or a real code implementation, ask before starting.
