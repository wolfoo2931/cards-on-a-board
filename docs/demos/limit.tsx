import { useState } from 'react';
import { Board } from 'cards-on-a-board';

const initialBoard = {
  columns: [
    { id: 'todo', title: 'To do', limit: Infinity, cards: [{ id: 1, text: 'Buy milk' }, { id: 2, text: 'Call Grandma' }] },
    { id: 'doing', title: 'Doing', limit: 1, cards: [{ id: 3, text: 'Water the plants' }] },
  ],
};

export default function BoardWithLimit() {
  const [board, setBoard] = useState(initialBoard);

  function onChange(next: typeof board) {
    if (next.columns.some((column) => column.cards.length > column.limit)) {
      return; // the card goes back to where it was
    }

    setBoard(next);
  }

  return (
    <Board
      board={board}
      onChange={onChange}
      renderColumn={({ column, children }) => (
        <div className="column">
          <div className="column-title">
            {column.title}
            {column.limit < Infinity && <span>max. {column.limit}</span>}
          </div>
          {children}
        </div>
      )}
      renderCard={(_id, card) => <div className="card">{card.text}</div>}
      columnDragHandleClassName="column-title"
    />
  );
}
