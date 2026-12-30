# Drag handles and clicks

By default, a card can be dragged by any part of it, and a column by any part
which is not a card. Usually you want to narrow that down, at least for columns.

Below, cards can only be dragged by the dots, and columns by their title:

<LiveBoard demo="handles">

<<< @/demos/handles.tsx

</LiveBoard>

## Choosing a handle

Give an element inside of the card or column a class, and pass the same class to
the board:

| Prop | Limits dragging of |
| --- | --- |
| `cardDragHandleClassName` | cards |
| `columnDragHandleClassName` | columns |

Class names of CSS modules work as well:

```tsx
<Board columnDragHandleClassName={styles.title} />
```

::: tip Set the column handle if you set the card handle
A press on a card which misses the card's handle counts as a press on the column.
Without `columnDragHandleClassName`, it drags the column.
:::

## Clicks

A press only becomes a drag after the pointer has moved by 5 pixels. Buttons,
links and `onClick` handlers on cards therefore work as usual, even if the whole
card can be dragged. The click after a drag is suppressed.

These never start a drag:

- `input`, `textarea`, `select` and editable elements
- elements with the class passed as `clickableElementClassName`, and everything
  inside of them

```tsx
<Board clickableElementClassName="no-drag" />
```

## Touch

Pressing a handle and moving the finger drags right away, there is no long press.
The page can therefore not be scrolled by swiping over a handle. If your cards
fill the screen on phones, set `cardDragHandleClassName` so that the rest of the
card stays scrollable.
