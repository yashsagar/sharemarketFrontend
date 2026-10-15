const BASE_URL = "127.0.0.1";
const PORT = "8080";
const BASE_PARAMS = "api";
export const apis = {
  getDataFromNse: "/getDataFromNSE",
  baseVix: "/oneTimeSeeding/vix",
  oneTimeSeeding: {
    vix: {
      base: "/oneTimeSeeding/vix",
    },
  },
  shareMarket: {
    dailyShareBhavdataUpdate: "/shareMarket/dailyShareBhavdataUpdate",
    dailyIndexBhavDataUpdate: "/shareMarket/dailyIndexBhavDataUpdate",
    dailyOptionDataUpdate: "/shareMarket/dailyOptionDataUpdate",
    dailyFutureDataUpdate: "/shareMarket/dailyFutureDataUpdate",
  },
} as const;

export const getApi = (path: string) => {
  return `http://${BASE_URL}:${PORT}/${BASE_PARAMS}${path}`;
};
