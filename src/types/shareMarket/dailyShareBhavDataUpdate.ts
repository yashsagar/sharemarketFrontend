import { BhavDataType } from "./headerMapping";

export type DailyShareBhavDataUpdatePayload = Omit<BhavDataType, "series"> & {
  stringDate: string;
};
