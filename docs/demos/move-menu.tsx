import { useState } from 'react';
import { Board } from 'cards-on-a-board';

const initialBoard = {
  columns: [
    { id: 'todo', title: 'To do', cards: [{ id: 1, text: 'Buy milk' }, { id: 2, text: 'Call Grandma' }] },
    { id: 'doing', title: 'Doing', cards: [{ id: 3, text: 'Water the plants' }] },
    { id: 'done', title: 'Done', cards: [] },
  ],
};

export default function BoardWithMoveMenu() {
  const [board, setBoard] = useState(initialBoard);

  const moveTo = (cardId: number, columnId: string) =>
    setBoard((current) => {
      const card = current.columns.flatMap(({ cards }) => cards).find(({ id }) => id === cardId)!;

      return {
        columns: current.columns.map((column) => {
          const others = column.cards.filter(({ id }) => id !== cardId);
          return { ...column, cards: column.id === columnId ? [...others, card] : others };
        }),
      };
    });

  return (
    <Board
      board={board}
      onChange={setBoard}
      renderColumn={({ column, children }) => (
        <div className="column">
          <div className="column-title">{column.title}</div>
          {children}
        </div>
      )}
      renderCard={(_id, card) => (
        <div className="card">
          {card.text}
          <select value="" aria-label={`Move "${card.text}"`} onChange={(event) => moveTo(card.id, event.target.value)}>
            <option value="" disabled>Move to…</option>
            {board.columns.map((column) => <option key={column.id} value={column.id}>{column.title}</option>)}
          </select>
        </div>
      )}
      columnDragHandleClassName="column-title"
    />
  );
}
