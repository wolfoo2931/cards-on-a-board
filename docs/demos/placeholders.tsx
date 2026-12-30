import { useState } from 'react';
import { Board } from 'cards-on-a-board';

const initialBoard = {
  columns: [
    { id: 'todo', title: 'To do', cards: [{ id: 1, text: 'Buy milk' }, { id: 2, text: 'Water the plants' }] },
    { id: 'doing', title: 'Doing', cards: [{ id: 3, text: 'Call Grandma' }] },
    { id: 'done', title: 'Done', cards: [] },
  ],
};

export default function StyledBoard() {
  const [board, setBoard] = useState(initialBoard);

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
      renderCard={(_id, card) => <div className="card">{card.text}</div>}
      columnDragHandleClassName="column-title"
      columnPlaceholderClassName="my-column-placeholder"
      cardPlaceholderClassName="my-card-placeholder"
    />
  );
}
