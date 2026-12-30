import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Board } from '../src/index';
import '../src/styles.css';
import './example.css';

const initialBoard = {
  columns: [
    { id: 'todo', title: 'To do', cards: [{ id: 1, text: 'Buy milk' }, { id: 2, text: 'Water the plants' }, { id: 3, text: 'Call Grandma' }] },
    { id: 'doing', title: 'Doing', cards: [{ id: 4, text: 'Write the README' }] },
    { id: 'done', title: 'Done', cards: [] },
  ],
};

function Example() {
  const [board, setBoard] = useState(initialBoard);

  return (
    <Board
      board={board}
      onChange={setBoard}
      renderColumn={({ column, children }) => (
        <div className="column">
          <div className="title">{column.title}</div>
          {children}
        </div>
      )}
      renderCard={(_id, card) => <div className="card">{card.text}</div>}
      columnDragHandleClassName="title"
      cardPlaceholderClassName="cardPlaceholder"
    />
  );
}

createRoot(document.getElementById('root')!).render(<StrictMode><Example /></StrictMode>);
