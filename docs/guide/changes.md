# Handling changes

`onChange` is called once per move, when the card or column is dropped. It
receives the whole new board. It is not called if

- the card or column was dropped where it came from,
- a card was dropped outside of all columns, or
- the drag was cancelled with Escape or by the system.

The board you passed in is not modified. Columns which are not affected by a move
are the same objects as before, so they can be compared with `===`.

## Saving

```tsx
function onChange(next: TaskBoard) {
  setBoard(next);
  saveBoard(next);
}
```

If saving fails, set the previous board again:

```tsx
async function onChange(next: TaskBoard) {
  const previous = board;
  setBoard(next);

  try {
    await saveBoard(next);
  } catch {
    setBoard(previous);
  }
}
```

Set the new board before you wait for the server. Otherwise the card jumps back to
its old place until the server has answered.

## Rejecting a move

Do not update the board, and everything stays where it was. In this demo, "Doing"
takes one card at most:

<LiveBoard demo="limit">

<<< @/demos/limit.tsx

</LiveBoard>

## Changing the board yourself

Adding, removing or editing cards does not involve the component. Update your
state, and the board shows it:

```tsx
const addCard = (columnId: string, card: Task) =>
  setBoard((current) => ({
    ...current,
    columns: current.columns.map((column) =>
      column.id === columnId ? { ...column, cards: [...column.cards, card] } : column,
    ),
  }));
```

This is fine during a drag too. The move is applied to the board as it is at the
time of the drop.
