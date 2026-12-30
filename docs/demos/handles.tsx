import { useState } from 'react';
import { Board } from 'cards-on-a-board';

const initialBoard = {
  columns: [
    { id: 'todo', title: 'To do', cards: [{ id: 1, text: 'Buy milk', likes: 0 }, { id: 2, text: 'Call Grandma', likes: 0 }] },
    { id: 'done', title: 'Done', cards: [{ id: 3, text: 'Water the plants', likes: 0 }] },
  ],
};

export default function BoardWithHandles() {
  const [board, setBoard] = useState(initialBoard);

  const like = (cardId: number) =>
    setBoard((current) => ({
      columns: current.columns.map((column) => ({
        ...column,
        cards: column.cards.map((card) => (card.id === cardId ? { ...card, likes: card.likes + 1 } : card)),
      })),
    }));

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
        <div className="card card-with-handle">
          <svg className="card-handle" width="12" height="20" viewBox="0 0 12 20">
            <circle cx="3" cy="4" r="1.5" /><circle cx="9" cy="4" r="1.5" />
            <circle cx="3" cy="10" r="1.5" /><circle cx="9" cy="10" r="1.5" />
            <circle cx="3" cy="16" r="1.5" /><circle cx="9" cy="16" r="1.5" />
          </svg>
          <div>
            {card.text}
            <button type="button" onClick={() => like(card.id)}>Like ({card.likes})</button>
          </div>
        </div>
      )}
      columnDragHandleClassName="column-title"
      cardDragHandleClassName="card-handle"
    />
  );
}
