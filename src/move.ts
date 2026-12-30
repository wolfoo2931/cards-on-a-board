import type { BoardData, Id } from './types.js';

export const sameId = (a: Id, b: Id) => String(a) === String(b);

/** Inserts `item` before the entry with the id `beforeId`, or at the end. */
function insertBefore<T extends { id: Id }>(items: T[], item: T, beforeId: Id | null): T[] {
  const index = beforeId === null ? -1 : items.findIndex(({ id }) => sameId(id, beforeId));

  return index === -1 ? [...items, item] : [...items.slice(0, index), item, ...items.slice(index)];
}

const sameOrder = (a: { id: Id }[], b: { id: Id }[]) =>
  a.length === b.length && a.every((item, i) => sameId(item.id, b[i].id));

/** Returns a new board, or the given one if the move does not change anything. */
export function moveColumn<B extends BoardData>(board: B, columnId: Id, beforeId: Id | null): B {
  const column = board.columns.find(({ id }) => sameId(id, columnId));

  if (!column) {
    return board;
  }

  const columns = insertBefore(board.columns.filter((c) => c !== column), column, beforeId);

  return sameOrder(columns, board.columns) ? board : { ...board, columns };
}

/** Returns a new board, or the given one if the move does not change anything. */
export function moveCard<B extends BoardData>(board: B, cardId: Id, toColumnId: Id, beforeId: Id | null): B {
  const source = board.columns.find(({ cards }) => cards.some(({ id }) => sameId(id, cardId)));
  const target = board.columns.find(({ id }) => sameId(id, toColumnId));
  const card = source?.cards.find(({ id }) => sameId(id, cardId));

  if (!source || !target || !card) {
    return board;
  }

  const columns = board.columns.map((column) => {
    if (column !== source && column !== target) {
      return column;
    }

    const rest = column.cards.filter((c) => c !== card);
    return { ...column, cards: column === target ? insertBefore(rest, card, beforeId) : rest };
  });

  const unchanged = columns.every((column, i) => sameOrder(column.cards, board.columns[i].cards));
  return unchanged ? board : { ...board, columns };
}
