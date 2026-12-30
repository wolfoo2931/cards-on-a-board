'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import type { CSSProperties, MouseEvent as ReactMouseEvent, ReactNode, TouchEvent as ReactTouchEvent } from 'react';
import { moveCard, moveColumn, sameId } from './move.js';
import type { BoardData, Id } from './types.js';

export type ColumnRenderer<B extends BoardData = BoardData> = (props: {
  id: Id;
  column: B['columns'][number];
  /** The cards of the column. Has to be rendered somewhere in the column. */
  children: ReactNode;
}) => ReactNode;

export type CardRenderer<B extends BoardData = BoardData> = (
  id: Id,
  card: B['columns'][number]['cards'][number],
) => ReactNode;

export type BoardProps<B extends BoardData = BoardData> = {
  /** Column ids have to be unique on the board, and so do card ids. */
  board: B;
  /** Called with the new board after a card or column was moved. */
  onChange: (board: B) => void;
  renderColumn?: ColumnRenderer<B>;
  renderCard?: CardRenderer<B>;
  className?: string;
  /** Columns can only be dragged by elements with this class. Default: the whole column. */
  columnDragHandleClassName?: string;
  /** Cards can only be dragged by elements with this class. Default: the whole card. */
  cardDragHandleClassName?: string;
  /** Elements with this class never start a drag. */
  clickableElementClassName?: string;
  columnPlaceholderClassName?: string;
  cardPlaceholderClassName?: string;
};

type Point = { x: number; y: number };
type Dragged = { type: 'card' | 'column'; id: string; height: number };
/** `columnId` is only set for cards. `beforeId: null` means "at the end". */
type DropTarget = { columnId: string | null; beforeId: string | null };

/** Distance in px the pointer has to move before a press becomes a drag. */
const DRAG_THRESHOLD = 5;
const FORM_FIELDS = 'input, textarea, select, [contenteditable]:not([contenteditable="false"])';
const HIDDEN: CSSProperties = { display: 'none' };

const cx = (...names: (string | undefined)[]) => names.filter(Boolean).join(' ');

/** Like `closest`, but takes a `className` value, which may contain several classes. */
function closestWithClass(start: Element, className: string, root: Element): Element | null {
  const names = className.split(/\s+/).filter(Boolean);

  for (let el: Element | null = start; el && root.contains(el); el = el.parentElement) {
    const { classList } = el;

    if (names.length > 0 && names.every((name) => classList.contains(name))) {
      return el;
    }
  }

  return null;
}

/** Skips elements which belong to another board nested in this one. */
function closestOwn(start: Element, selector: string, root: Element): HTMLElement | null {
  const el = start.closest<HTMLElement>(selector);

  return el && el.closest('[data-board]') === root ? el : null;
}

function findDropTarget(root: Element, dragged: Dragged, center: Point): DropTarget | null {
  const columns = Array.from(root.querySelectorAll<HTMLElement>('[data-board-column]'))
    .filter((el) => el.closest('[data-board]') === root);

  if (dragged.type === 'column') {
    const others = columns.filter((el) => el.dataset.boardColumn !== dragged.id);
    const next = others.find((el) => {
      const rect = el.getBoundingClientRect();
      return rect.left + rect.width / 2 > center.x;
    });

    return others.length > 0 ? { columnId: null, beforeId: next?.dataset.boardColumn ?? null } : null;
  }

  const column = columns.find((el) => {
    const rect = el.getBoundingClientRect();
    return center.x >= rect.left && center.x <= rect.right && center.y >= rect.top && center.y <= rect.bottom;
  });

  if (!column) {
    return null;
  }

  const next = Array.from(column.querySelectorAll<HTMLElement>('[data-board-card]'))
    .filter((el) => el.closest('[data-board]') === root && el.dataset.boardCard !== dragged.id)
    .find((el) => {
      const rect = el.getBoundingClientRect();
      return rect.top + rect.height / 2 >= center.y;
    });

  return { columnId: column.dataset.boardColumn!, beforeId: next?.dataset.boardCard ?? null };
}

/** Creates the copy of the element which follows the pointer. */
function createOverlay(element: HTMLElement, rect: DOMRect) {
  const overlay = element.cloneNode(true) as HTMLElement;

  overlay.removeAttribute('data-board-card');
  overlay.removeAttribute('data-board-column');
  overlay.setAttribute('aria-hidden', 'true');
  overlay.classList.add('cards-on-a-board__overlay');
  Object.assign(overlay.style, {
    position: 'fixed',
    left: '0',
    top: '0',
    margin: '0',
    boxSizing: 'border-box',
    width: `${rect.width}px`,
    height: `${rect.height}px`,
    pointerEvents: 'none',
    zIndex: '9999',
  });

  // Next to the original, so that styles inherited from the column still apply.
  element.parentElement!.appendChild(overlay);

  // Not 0/0 if an ancestor with a transform is the containing block.
  const origin = overlay.getBoundingClientRect();

  return {
    moveTo: ({ x, y }: Point) => {
      overlay.style.transform = `translate(${x - origin.left}px, ${y - origin.top}px)`;
    },
    remove: () => overlay.remove(),
  };
}

/** The browser fires a click right after the mouseup which ends a drag. Nobody intended it. */
function swallowNextClick() {
  const swallow = (event: Event) => {
    event.preventDefault();
    event.stopPropagation();
  };

  window.addEventListener('click', swallow, { capture: true, once: true });
  setTimeout(() => window.removeEventListener('click', swallow, { capture: true }), 0);
}

export function Board<B extends BoardData>({
  board,
  onChange,
  renderColumn = ({ children }) => children,
  renderCard = (id) => id,
  className,
  columnDragHandleClassName,
  cardDragHandleClassName,
  clickableElementClassName,
  columnPlaceholderClassName,
  cardPlaceholderClassName,
}: BoardProps<B>) {
  const rootRef = useRef<HTMLDivElement>(null);
  const cancelRef = useRef<(() => void) | null>(null);
  const latest = useRef({ board, onChange });
  const [dragged, setDragged] = useState<Dragged | null>(null);
  const [target, setTarget] = useState<DropTarget | null>(null);

  useEffect(() => {
    latest.current = { board, onChange };
  });

  useEffect(() => () => cancelRef.current?.(), []);

  /** Returns the card or column which should be dragged if `el` is pressed. */
  function findDraggable(el: Element, root: Element): { type: Dragged['type']; element: HTMLElement } | null {
    if (el.closest(FORM_FIELDS) || (clickableElementClassName && closestWithClass(el, clickableElementClassName, root))) {
      return null;
    }

    const card = closestOwn(el, '[data-board-card]', root);
    if (card && (!cardDragHandleClassName || closestWithClass(el, cardDragHandleClassName, card))) {
      return { type: 'card', element: card };
    }

    const column = closestOwn(el, '[data-board-column]', root);
    if (column && (!columnDragHandleClassName || closestWithClass(el, columnDragHandleClassName, column))) {
      return { type: 'column', element: column };
    }

    return null;
  }

  /** Returns true if the press may become a drag. */
  function press(eventTarget: EventTarget, start: Point, touchId: number | null): boolean {
    const root = rootRef.current;

    // Events of portals bubble through React, but are not part of the board.
    if (!root || cancelRef.current || !(eventTarget instanceof Element) || !root.contains(eventTarget)) {
      return false;
    }

    const draggable = findDraggable(eventTarget, root);
    if (!draggable) {
      return false;
    }

    const { type, element } = draggable;
    const id = (type === 'card' ? element.dataset.boardCard : element.dataset.boardColumn)!;
    const listeners = new AbortController();
    let drag: { info: Dragged; rect: DOMRect; overlay: ReturnType<typeof createOverlay> } | null = null;
    let drop: DropTarget | null = null;

    const finish = () => {
      listeners.abort();
      cancelRef.current = null;
      drag?.overlay.remove();
      setDragged(null);
      setTarget(null);
    };

    const move = (point: Point) => {
      if (!drag) {
        if (Math.hypot(point.x - start.x, point.y - start.y) < DRAG_THRESHOLD) {
          return;
        }

        const rect = element.getBoundingClientRect();
        drag = { info: { type, id, height: rect.height }, rect, overlay: createOverlay(element, rect) };
        setDragged(drag.info);
      }

      const { info, rect, overlay } = drag;
      const left = rect.left + point.x - start.x;
      const top = rect.top + point.y - start.y;

      overlay.moveTo({ x: left, y: top });

      const next = findDropTarget(root, info, { x: left + rect.width / 2, y: top + rect.height / 2 });
      if (next?.columnId !== drop?.columnId || next?.beforeId !== drop?.beforeId) {
        drop = next;
        setTarget(next);
      }
    };

    const release = () => {
      const wasDragged = drag !== null;
      const finalDrop = drop;
      finish();

      if (!wasDragged) {
        return;
      }

      if (touchId === null) {
        swallowNextClick();
      }

      if (finalDrop) {
        const { board: current, onChange: notify } = latest.current;
        const changed = finalDrop.columnId === null
          ? moveColumn(current, id, finalDrop.beforeId)
          : moveCard(current, id, finalDrop.columnId, finalDrop.beforeId);

        if (changed !== current) {
          notify(changed);
        }
      }
    };

    const { signal } = listeners;

    if (touchId === null) {
      window.addEventListener('mousemove', (event) => {
        // The button was released where we could not see it.
        if (event.buttons === 0) {
          finish();
        } else {
          move({ x: event.clientX, y: event.clientY });
        }
      }, { signal });
      window.addEventListener('mouseup', release, { signal });
    } else {
      // Touch events always go to the element where the touch started. Listening
      // there works even if that element gets removed from the page meanwhile.
      const on = (name: 'touchmove' | 'touchend' | 'touchcancel', handler: (touch: Touch, event: TouchEvent) => void) => {
        eventTarget.addEventListener(name, (event) => {
          const touch = Array.from((event as TouchEvent).changedTouches).find((t) => t.identifier === touchId);
          if (touch) {
            handler(touch, event as TouchEvent);
          }
        }, { signal, passive: false });
      };

      on('touchmove', (touch, event) => {
        event.preventDefault(); // do not scroll
        move({ x: touch.clientX, y: touch.clientY });
      });
      on('touchend', release);
      on('touchcancel', finish);
    }

    window.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        if (drag && touchId === null) {
          window.addEventListener('mouseup', swallowNextClick, { once: true });
        }
        finish();
      }
    }, { signal });

    cancelRef.current = finish;
    return true;
  }

  function onMouseDown(event: ReactMouseEvent) {
    if (event.button === 0 && press(event.target, { x: event.clientX, y: event.clientY }, null)) {
      event.preventDefault(); // no text selection and no native drag of links and images
      event.stopPropagation();
    }
  }

  function onTouchStart(event: ReactTouchEvent) {
    const touch = event.changedTouches[0];

    if (event.touches.length === 1 && press(event.target, { x: touch.clientX, y: touch.clientY }, touch.identifier)) {
      event.stopPropagation();
    }
  }

  const isDragged = (type: Dragged['type'], id: Id) => dragged?.type === type && sameId(dragged.id, id);

  const cardPlaceholder = (
    <div
      key="placeholder"
      className={cx('cards-on-a-board__card-placeholder', cardPlaceholderClassName)}
      style={{ '--cards-on-a-board-card-height': `${dragged?.height ?? 0}px` } as CSSProperties}
    />
  );
  const columnPlaceholder = (
    <div key="placeholder" className={cx('cards-on-a-board__column-placeholder', columnPlaceholderClassName)} />
  );

  const showsColumnPlaceholder = (beforeId: Id | null) =>
    target !== null && target.columnId === null && isSameTarget(target.beforeId, beforeId);
  const showsCardPlaceholder = (columnId: Id, beforeId: Id | null) =>
    target !== null && target.columnId !== null && sameId(target.columnId, columnId) && isSameTarget(target.beforeId, beforeId);

  return (
    <div
      ref={rootRef}
      data-board=""
      className={cx('cards-on-a-board', className)}
      onMouseDown={onMouseDown}
      onTouchStart={onTouchStart}
    >
      {board.columns.map((column: B['columns'][number]) => (
        <Fragment key={`column-${column.id}`}>
          {showsColumnPlaceholder(column.id) && columnPlaceholder}
          <div
            data-board-column={column.id}
            className="cards-on-a-board__column"
            style={isDragged('column', column.id) ? HIDDEN : undefined}
          >
            {renderColumn({
              id: column.id,
              column,
              children: (
                <div className="cards-on-a-board__cards">
                  {column.cards.map((card) => (
                    <Fragment key={`card-${card.id}`}>
                      {showsCardPlaceholder(column.id, card.id) && cardPlaceholder}
                      <div
                        data-board-card={card.id}
                        className="cards-on-a-board__card"
                        style={isDragged('card', card.id) ? HIDDEN : undefined}
                      >
                        {renderCard(card.id, card)}
                      </div>
                    </Fragment>
                  ))}
                  {showsCardPlaceholder(column.id, null) && cardPlaceholder}
                </div>
              ),
            })}
          </div>
        </Fragment>
      ))}
      {showsColumnPlaceholder(null) && columnPlaceholder}
    </div>
  );
}

function isSameTarget(a: Id | null, b: Id | null) {
  return a === null || b === null ? a === b : sameId(a, b);
}
