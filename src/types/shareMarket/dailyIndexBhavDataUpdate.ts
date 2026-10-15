export type DailyIndexBhavDataUpdatePayload = {
  name: string;
  date: Date;
  stringDate: string;
  open: number;
  high: number;
  low: number;
  close: number;
  changeValue: number;
  percentageOfChange: number;
  tradedQty: number;
  turnOverValue: number;
  PE: number;
  PB: number;
  dividentYield: number;
  symbol: string;
};
