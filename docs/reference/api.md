# API

```ts
import { Board } from 'cards-on-a-board';
import type {
  BoardData,
  BoardProps,
  CardData,
  CardRenderer,
  ColumnData,
  ColumnRenderer,
  Id,
} from 'cards-on-a-board';
```

## `<Board>`

| Prop | Type | Default |
| --- | --- | --- |
| [`board`](#board) | `B extends BoardData` | required |
| [`onChange`](#onchange) | `(board: B) => void` | required |
| [`renderColumn`](#rendercolumn) | `ColumnRenderer<B>` | renders only the cards |
| [`renderCard`](#rendercard) | `CardRenderer<B>` | renders the id |
| `className` | `string` | – |
| [`columnDragHandleClassName`](#columndraghandleclassname) | `string` | the whole column |
| [`cardDragHandleClassName`](#carddraghandleclassname) | `string` | the whole card |
| [`clickableElementClassName`](#clickableelementclassname) | `string` | – |
| `columnPlaceholderClassName` | `string` | – |
| `cardPlaceholderClassName` | `string` | – |

### `board`

The board to show. Column ids and card ids have to be unique on the board. See
[Columns and cards](/guide/columns-and-cards#ids).

### `onChange`

Called with the new board after a card or column was dropped in a different place.
See [Handling changes](/guide/changes).

### `renderColumn`

```ts
(props: { id: Id; column: Column; children: ReactNode }) => ReactNode
```

Renders a column. `column` is the entry of `board.columns`, and `children` are its
cards, which have to be rendered.

### `renderCard`

```ts
(id: Id, card: Card) => ReactNode
```

Renders a card. `card` is the entry of `column.cards`.

### `columnDragHandleClassName`

Columns can only be dragged by elements with this class. A value with several
classes, separated by spaces, matches elements which have all of them. This
applies to all three props of this kind.

### `cardDragHandleClassName`

Cards can only be dragged by elements with this class.

### `clickableElementClassName`

Elements with this class, and everything inside of them, never start a drag.

## Types

```ts
type Id = string | number;

type CardData = {
  id: Id;
};

type ColumnData = {
  id: Id;
  cards: CardData[];
};

type BoardData = {
  columns: ColumnData[];
};
```

These are the minimum. Your own types can have more fields:

```ts
type TaskBoard = {
  columns: { id: string; title: string; cards: Task[] }[];
};

const renderCard: CardRenderer<TaskBoard> = (id, task) => task.text;
```
