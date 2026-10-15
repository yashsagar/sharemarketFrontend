export const bhavdataHeader = {
  symbol: ["SYMBOL"],
  date: ["DATE1"],
  series: ["SERIES"],
  prevClose: ["PREV_CLOSE"],
  open: ["OPEN_PRICE"],
  high: ["HIGH_PRICE"],
  low: ["LOW_PRICE"],
  close: ["CLOSE_PRICE"],
  lastPrice: ["LAST_PRICE"],
  avragePrice: ["AVG_PRICE"],
  tradedQty: ["TTL_TRD_QNTY"],
  turnOverValue: ["TURNOVER_LACS"],
  noOfTrades: ["NO_OF_TRADES"],
  deliveryQty: ["DELIV_QTY"],
  deliveryPercentage: ["DELIV_PER"],
};

// healper function
export const getBhavDataHeaderName = (headerName: string) => {
  for (const [name, values] of Object.entries(bhavdataHeader)) {
    if (values.includes(headerName)) {
      return name;
    }
  }

  return null;
};

export const indexHeader = {
  name: ["Index Name"],
  date: ["Index Date"],
  open: ["Open Index Value"],
  high: ["High Index Value"],
  low: ["Low Index Value"],
  close: ["Closing Index Value"],
  changeValue: ["Points Change"],
  percentageOfChange: ["Change(%)"],
  tradedQty: ["Volume"],
  turnOverValue: ["Turnover (Rs. Cr.)"],
  PE: ["P/E"],
  PB: ["P/B"],
  dividentYield: ["Div Yield"],
};

export const getIndexHeaderName = (headerName: string) => {
  for (const [name, values] of Object.entries(indexHeader)) {
    if (values.includes(headerName.trim())) {
      return name;
    }
  }

  return null;
};

export const optionHeader = {
  contractString: ["CONTRACT_D"],
  previousDayClose: ["PREVIOUS_S"],
  open: ["OPEN_PRICE"],
  high: ["HIGH_PRICE"],
  low: ["LOW_PRICE"],
  close: ["CLOSE_PRIC"],
  settlementClose: ["SETTLEMENT"],
  netchange: ["NET_CHANGE"],
  OI: ["OI_NO_CON"],
  tradedQty: ["TRADED_QUA"],
  tradedContract: ["TRD_NO_CON"],
  underlingPrice: ["UNDRLNG_ST"],
  notionalValue: ["NOTIONAL_V"],
  premiumTradedValue: ["PREMIUM_TR"],
};

export const getOptionHeaderName = (headerName: string) => {
  for (const [name, values] of Object.entries(optionHeader)) {
    if (values.includes(headerName.trim())) {
      return name;
    }
  }

  return null;
};

export const futureHeader = {
  contractString: ["CONTRACT_D"],
  previousDayClose: ["PREVIOUS_S"],
  open: ["OPEN_PRICE"],
  high: ["HIGH_PRICE"],
  low: ["LOW_PRICE"],
  close: ["CLOSE_PRIC"],
  settlementClose: ["SETTLEMENT"],
  netchange: ["NET_CHANGE"],
  OI: ["OI_NO_CON"],
  tradedQty: ["TRADED_QUA"],
  tradedContract: ["TRD_NO_CON"],
  tradedValue: ["TRADED_VAL"],
};

export const getFutureHeaderName = (headerName: string) => {
  for (const [name, values] of Object.entries(futureHeader)) {
    if (values.includes(headerName.trim())) {
      return name;
    }
  }

  return null;
};
