export type strikeData = {
  month: string;
  monthID: string;

  globex: string;
  openOutcry: string;
  totalVolume: string;
  blockVolume: string;

  efpVol: string;
  efrVol: string;
  eooVol: string;
  efsVol: string;

  subVol: string;
  pntVol: string;
  tasVol: string;

  deliveries: string;

  opnt: string;
  aon: string;

  atClose: string;
  change: string;

  strike: string;
  exercises: string;
};

export type TotalData = {
  month: string;
  monthID: string;

  globex: string;
  openOutcry: string;
  totalVolume: string;
  blockVolume: string;

  efpVol: string;
  efrVol: string;
  eooVol: string;
  efsVol: string;

  subVol: string;
  pntVol: string;
  tasVol: string;

  deliveries: string;

  opnt: string;
  aon: string;

  atClose: string;
  change: string;

  strike: string;
  exercises: string;
};

export type MonthData = {
  label: "Calls" | "Puts";
  month: string;
  monthID: string;
  strikeData: strikeData[];
  totalData: TotalData;
};

export type NGDataFetchResponse = {
  empty: boolean;
  monthData: MonthData[];
  updateTime: string;
};
