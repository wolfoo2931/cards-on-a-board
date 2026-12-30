# cards-on-a-board

A small React component for boards with draggable columns and cards. Works with mouse and touch, has no dependencies besides React, and leaves the look of columns and cards to you.

## Install

```sh
npm install cards-on-a-board
```

Requires React 18 or 19. The package is ESM only.

## Usage

```tsx
import { useState } from 'react';
import { Board } from 'cards-on-a-board';
import 'cards-on-a-board/styles.css';

function MyBoard() {
  const [board, setBoard] = useState({
    columns: [
      { id: 'todo', title: 'To do', cards: [{ id: 1, text: 'Buy milk' }] },
      { id: 'done', title: 'Done', cards: [{ id: 2, text: 'Call Grandma' }] },
    ],
  });

  return (
    <Board
      board={board}
      onChange={setBoard}
      renderColumn={({ column, children }) => (
        <section>
          <h2 className="column-title">{column.title}</h2>
          {children}
        </section>
      )}
      renderCard={(id, card) => <p>{card.text}</p>}
      columnDragHandleClassName="column-title"
    />
  );
}
```

`Board` is a controlled component: it calls `onChange` with the new board, and shows the move once you pass that board back in. Columns and cards can have any fields besides `id`; they are kept.

## Props

| Prop | Description |
| --- | --- |
| `board` | `{ columns: { id, cards: { id }[] }[] }`. Ids are strings or numbers. Column ids must be unique on the board, and so must card ids. `1` and `'1'` count as the same id. |
| `onChange(board)` | Called after a card or column was moved to a different place. |
| `renderColumn({ id, column, children })` | Renders a column. `children` are its cards and must be rendered. |
| `renderCard(id, card)` | Renders a card. |
| `className` | Class for the board element. |
| `columnDragHandleClassName` | Columns can only be dragged by elements with this class. Default: the whole column. |
| `cardDragHandleClassName` | Cards can only be dragged by elements with this class. Default: the whole card. |
| `clickableElementClassName` | Elements with this class never start a drag. |
| `columnPlaceholderClassName` | Class for the marker that shows where a column will land. |
| `cardPlaceholderClassName` | Class for the marker that shows where a card will land. |

Form fields never start a drag. Escape cancels one.

## Styling

The styles in `styles.css` have no specificity, so your own classes always win. The element that follows the pointer has the class `cards-on-a-board__overlay`.

## Limitations

- Cards and columns cannot be moved with the keyboard.
- The page does not scroll by itself when you drag to its edge.
- On touch devices, the page cannot be scrolled by swiping over a drag handle. If cards fill the screen, set `cardDragHandleClassName`.

The [docs](./docs/index.md) cover all of this in more detail, with live demos.

## Development

```sh
npm install
npm run dev        # example app
npm test
npm run typecheck
npm run build
npm run docs:dev   # documentation with live demos
```
