# cards-on-a-board

A small React component for boards with draggable columns and cards.

You give it the board as plain data and tell it how to render a column and a
card. It takes care of the dragging, and hands you the new board when something
was moved.

## Try it {#demo}

Drag the cards, or a column by its title. **Board data** shows what the
component passed to `onChange`.

<LiveBoard demo="basic">

<<< @/demos/basic.tsx

</LiveBoard>

## What you get

- **Mouse and touch.** Escape cancels a drag.
- **Your markup and your styles.** The component only brings the layout of the
  columns and a marker for the place where something will land.
- **Your data.** Columns and cards can have any fields besides `id`, and keep
  them when they are moved. The types carry through to your render functions.
- **No dependencies** besides React 18 or 19.

## What it does not do

- Columns and cards cannot be moved with the keyboard. See
  [Accessibility](/accessibility) for how to offer another way.
- The page does not scroll by itself when you drag to its edge.
- There is no virtualization. Every card is rendered.

[**Getting started →**](/guide/getting-started)
