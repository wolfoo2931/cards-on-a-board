import { expect, test } from 'vitest';
import { moveCard, moveColumn } from '../src/move';

const board = {
  name: 'my board',
  columns: [
    { id: 'a.b:c', title: 'A', cards: [{ id: 1, text: 'one' }, { id: 2, text: 'two' }] },
    { id: 7, title: 'B', cards: [{ id: 'x', text: 'ex' }] },
  ],
};

test('moves a card to another column and keeps ids and extra fields', () => {
  expect(moveCard(board, '1', '7', 'x')).toEqual({
    name: 'my board',
    columns: [
      { id: 'a.b:c', title: 'A', cards: [{ id: 2, text: 'two' }] },
      { id: 7, title: 'B', cards: [{ id: 1, text: 'one' }, { id: 'x', text: 'ex' }] },
    ],
  });
});

test('moves a card to the end of its own column', () => {
  expect(moveCard(board, '1', 'a.b:c', null).columns[0].cards.map((c) => c.id)).toEqual([2, 1]);
});

test('moves a column', () => {
  expect(moveColumn(board, '7', 'a.b:c').columns).toEqual([board.columns[1], board.columns[0]]);
});

test('returns the same board if nothing changes', () => {
  expect(moveCard(board, '1', 'a.b:c', '2')).toBe(board);
  expect(moveCard(board, 'unknown', '7', null)).toBe(board);
  expect(moveColumn(board, '7', null)).toBe(board);
});
