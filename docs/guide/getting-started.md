# Getting started

## Install

```sh
npm install cards-on-a-board
```

React 18 or 19 has to be installed in your project. The package is published as
ES modules only and includes its TypeScript types.

## Import the styles

```ts
import 'cards-on-a-board/styles.css';
```

Import it once, anywhere in your application. It puts the columns next to each
other, makes the drop markers visible and gives columns a
[minimum size](/guide/styling#minimum-size), so that cards can be dropped on
narrow and empty ones. Apart from that, it does not style your columns and cards.

## Render a board

```tsx
import { useState } from 'react';
import { Board } from 'cards-on-a-board';

export function MyBoard() {
  const [board, setBoard] = useState({
    columns: [
      { id: 'todo', cards: [{ id: 1 }, { id: 2 }] },
      { id: 'done', cards: [{ id: 3 }] },
    ],
  });

  return <Board board={board} onChange={setBoard} />;
}
```

`Board` is a controlled component, like an `<input>` with `value` and
`onChange`. It never changes the board on its own: it calls `onChange` with the
new board, and shows the move once you pass that board back in.

Without render functions, a card shows its `id`. To show something useful,
continue with [Columns and cards](/guide/columns-and-cards).

## Next.js and server rendering

The component can be rendered on the server and is marked with `'use client'`.
Because you pass functions to it, the component that renders `Board` has to be a
client component as well:

```tsx
'use client';

import { Board } from 'cards-on-a-board';
```
