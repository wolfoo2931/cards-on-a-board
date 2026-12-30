# Accessibility

::: warning No keyboard support
Columns and cards can only be moved by dragging them with a mouse or a finger. For
people who cannot do that, your application has to offer another way.
:::

This matters for two criteria of the
[Web Content Accessibility Guidelines](https://www.w3.org/TR/WCAG22/):
[2.1.1 Keyboard](https://www.w3.org/TR/WCAG22/#keyboard) and
[2.5.7 Dragging Movements](https://www.w3.org/TR/WCAG22/#dragging-movements).

## Offer another way

The board is your own state, so anything can change it. A menu on each card covers
both criteria for moving cards between columns:

<LiveBoard demo="move-menu" :data="false">

<<< @/demos/move-menu.tsx

</LiveBoard>

The menu is a `select`, which never starts a drag. If people also need to reorder
cards within a column, or columns, offer the same for that, for example with
"Move up" and "Move down" buttons.

## What the component does

- It adds no roles and no labels. Whether a column is a `section` with a heading or
  a list is up to your `renderColumn`.
- The copy which follows the pointer is hidden from screen readers with
  `aria-hidden`.
- Moves are not announced. If your users need that, update a
  [live region](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions)
  in `onChange`.
- Nothing is animated, so there is nothing to turn off for people who prefer reduced
  motion.
- Escape cancels a drag.
