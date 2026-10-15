// sample
// https://www.cmegroup.com/CmeWS/mvc/Volume/Options/Details?productid=191&tradedate=20260508&expirationcode=M26&reporttype=P&isProtected&_t=1778405813930

import { Dayjs } from "dayjs";
import { getDateList } from "../../../helperFunction/dateRelated";

const optionProductIdList = ["191", "1352"];

// naturalGasAmericanOption: 191,
//   naturalGasEropeanOption: 1352,

const currentExpairyList = [
  "M26",
  "N26",
  "Q26",
  "U26",
  "V26",
  "X26",
  "Z26",
  "F27",
  "G27",
  "H27",
];

const BASEURL = "https://www.cmegroup.com/CmeWS/mvc/Volume/Options/Details?";
// const productid = "191";
// const tradedate = "20260508";
// const expirationcode = "M26";
// const COMMONEND = "reporttype=P&isProtected&_t=1778405813930";

type FNParameters = {
  startDate: Date | Dayjs;
  endDate: Date | Dayjs;
};

export const getNaturalOptionGasURL = (
  {
    startDate = new Date(),
    endDate = new Date(),
  }: FNParameters = {} as FNParameters,
): string[] => {
  const params = new URLSearchParams({
    reporttype: "P",
    isProtected: "",
    _t: Date.now().toString(),
  });

  const dateList = getDateList({
    startDate,
    endDate,
  });

  const urlList: string[] = [];

  for (const tradeDate of dateList) {
    for (const productid of optionProductIdList) {
      for (const expDate of currentExpairyList) {
        params.set("tradedate", tradeDate);
        params.set("expirationcode", expDate);
        params.set("productid", productid);

        urlList.push(`${BASEURL}${params.toString()}`);
      }
    }
  }

  return urlList;
};
