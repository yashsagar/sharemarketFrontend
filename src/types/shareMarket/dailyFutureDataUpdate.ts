export type FutureDataType = {
  futureSymbol: "FUTSTK" | "FUTIDX";
  symbol: string;
  expiryDate: Date;
  stringExpiryDate: string;
  previousDayClose: number;
  open: number;
  high: number;
  low: number;
  close: number;
  settlementClose: number;
  netchange: number;
  OI: number;
  tradedQty: number;
  tradedContract: number;
  tradedValue: number;
  date: Date;
  stringDate: string;
};

export type FutureCSVHeaderFormat = {
  contractName: string;
  previousDayClose: number;
  open: number;
  high: number;
  low: number;
  close: number;
  settlementClose: number;
  netchange: number;
  OI: number;
  tradedQty: number;
  tradedContract: number;
  tradedValue: number;
};
