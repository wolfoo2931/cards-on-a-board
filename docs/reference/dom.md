# DOM and CSS

The component renders this structure around your own markup:

```html
<div class="cards-on-a-board" data-board>
  <div class="cards-on-a-board__column" data-board-column="todo">
    <!-- renderColumn(), with this as children: -->
    <div class="cards-on-a-board__cards">
      <div class="cards-on-a-board__card" data-board-card="1">
        <!-- renderCard() -->
      </div>
    </div>
  </div>
</div>
```

The component finds columns and cards by their `data-board…` attributes. Do not set
these attributes in your own markup.

## During a drag

| Element | Where |
| --- | --- |
| `.cards-on-a-board__overlay` | The copy which follows the pointer, with `position: fixed`. In the same parent as the original. |
| `.cards-on-a-board__card-placeholder` | Between the cards of the column where the card will land. |
| `.cards-on-a-board__column-placeholder` | Between the columns. |

The original card or column stays in the page with `display: none`.

The overlay is a plain copy of the HTML. The content of a `<canvas>` and text typed
into uncontrolled form fields may be missing while dragging. The original is not
affected.

## CSS variables

| Variable | Set on | Value |
| --- | --- | --- |
| `--cards-on-a-board-card-height` | the card placeholder | The height of the dragged card. |

## The stylesheet

This is all of `cards-on-a-board/styles.css`:

<<< @/../src/styles.css
