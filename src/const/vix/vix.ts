export const csvToDB = new Map([
  ["Date", "Date"],
  ["Open", "Open"],
  ["High", "High"],
  ["Low", "Low"],
  ["Close", "Close"],
  ["Prev.Close", "PrevClose"],
  ["Change", "Change"],
  ["%Change", "PercentChange"],
]);

export const fetchJsontoDB = new Map([
  ["EOD_TIMESTAMP", "Date"],
  ["EOD_OPEN_INDEX_VAL", "Open"],
  ["EOD_HIGH_INDEX_VAL", "High"],
  ["EOD_LOW_INDEX_VAL", "Low"],
  ["EOD_CLOSE_INDEX_VAL", "Close"],
  ["EOD_PREV_CLOSE", "PrevClose"],
  ["VIX_PTS_CHG", "Change"],
  ["VIX_PERC_CHG", "PercentChange"],
]);
//   ["EOD_INDEX_NAME": ] need to delete,
