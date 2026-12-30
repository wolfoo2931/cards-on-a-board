export type Id = string | number;

export type CardData = {
  id: Id;
};

export type ColumnData = {
  id: Id;
  cards: CardData[];
};

export type BoardData = {
  columns: ColumnData[];
};
