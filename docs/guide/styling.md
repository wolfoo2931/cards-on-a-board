# Styling

Columns and cards are your own markup, so style them as you like. For the parts
which the component renders, there are class name props:

| Prop | Element |
| --- | --- |
| `className` | the board |
| `cardPlaceholderClassName` | the marker for the place where a card will land |
| `columnPlaceholderClassName` | the marker for the place where a column will land |

The selectors in `styles.css` are wrapped in `:where()` and have no specificity.
Any class of yours wins, without `!important`.

## Placeholders

<LiveBoard demo="placeholders" :data="false">

<<< @/demos/placeholders.tsx

</LiveBoard>

```css
.my-card-placeholder {
  margin-bottom: 8px;
  border: 2px dashed #3451b2;
  border-radius: 6px;
  background: rgb(52 81 178 / 10%);
}

.my-column-placeholder {
  width: 160px;
  border-radius: 8px;
  background: rgb(52 81 178 / 20%);
}
```

The card placeholder is as tall as the dragged card. If you set a `height` of your
own, that height is available as `var(--cards-on-a-board-card-height)`.

## Gaps

The gap between columns is 32 pixels. Change it with a class on the board:

```css
.my-board {
  gap: 16px;
}
```

There is no gap between cards. Give your cards a margin, and give the placeholder
the same one, so that the cards do not jump.

## While dragging

What follows the pointer is a copy of the card or column. It is rendered next to
the original, so styles inherited from the column apply. It has the class
`cards-on-a-board__overlay`:

```css
.cards-on-a-board__overlay {
  opacity: 0.9;
  rotate: 2deg;
}
```

Do not set `transform` on it, as the component uses it for the position.

If a dragged card disappears behind other columns, your columns create
[stacking contexts](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_positioned_layout/Stacking_context),
for example with `transform`, `opacity` or `z-index`.

## The styles of the demos

All demos in these docs use this stylesheet:

<<< @/demos/demo.css
