# Columns and cards

## The data

A board is a list of columns, and a column has a list of cards. Only `id` and
`cards` are required. Everything else is up to you:

```ts
const board = {
  columns: [
    {
      id: 'todo',
      title: 'To do',
      cards: [{ id: 1, text: 'Buy milk', dueDate: '2027-01-15' }],
    },
  ],
};
```

Extra fields are kept when something is moved, on the board itself too.

### Ids

- Ids are strings or numbers, and keep their type.
- Column ids have to be unique on the board.
- Card ids have to be unique on the **whole board**, not only in their column.
- `1` and `'1'` count as the same id.

## Rendering a column

```tsx
<Board
  board={board}
  onChange={setBoard}
  renderColumn={({ column, children }) => (
    <section>
      <h2>{column.title}</h2>
      {children}
      <button onClick={() => addCard(column.id)}>Add card</button>
    </section>
  )}
/>
```

`children` holds the cards of the column. You have to render it, but you can put
it wherever you like.

A card can be dropped anywhere on the column, not only on the list of cards.
Empty columns therefore need some size. `styles.css` gives them a
[minimum](/guide/styling#minimum-size), which you can change.

## Rendering a card

```tsx
<Board
  board={board}
  onChange={setBoard}
  renderCard={(id, card) => <TaskCard task={card} />}
/>
```

If the board only holds ids and your cards live somewhere else, look them up by
the first argument:

```tsx
renderCard={(id) => <TaskCard task={tasks[id]} />}
```

### Hooks

`renderCard` and `renderColumn` are functions, not components, so they cannot use
hooks. Return a component which does:

```tsx
function TaskCard({ task }: { task: Task }) {
  const [isOpen, setIsOpen] = useState(false);
  // …
}
```

::: warning Local state of cards
React creates a card anew when it moves to another column, so state inside of the
card component is lost. State which has to survive a move belongs into the board
or into a store. Moving a card within its column keeps its state.
:::

## TypeScript

The types of your columns and cards are inferred from `board`. If a column starts
empty or fields are optional, spell the type out:

```tsx
type Task = { id: number; text: string; dueDate?: string };
type TaskBoard = { columns: { id: string; title: string; cards: Task[] }[] };

const [board, setBoard] = useState<TaskBoard>({ columns: [] });
```
