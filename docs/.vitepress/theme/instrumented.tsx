/**
 * What `cards-on-a-board` resolves to inside of the demos: the real component,
 * which additionally reports its board to the panel below the demo.
 */
import { createContext, useContext, useEffect } from 'react';
import { Board as RealBoard } from '../../../src/index';
import type { BoardData, BoardProps } from '../../../src/index';

export type * from '../../../src/index';

export const ReportContext = createContext<(board: BoardData) => void>(() => {});

export function Board<B extends BoardData>(props: BoardProps<B>) {
  const report = useContext(ReportContext);
  const { board } = props;

  useEffect(() => report(board), [report, board]);

  return <RealBoard {...props} />;
}
