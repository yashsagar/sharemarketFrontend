export const routes = {
  oneTimeSeeding: {
    oneTimeSeeding: "/one-time-seeding",
    vix: "/one-time-seeding/vix",
  },
  dayToDayUpdate: {
    dayToDayUpdate: "/day-to-day-update",
    dailyIndexBhavDataUpdate: "/day-to-day-update/dailyIndexBhavDataUpdate",
    dailyShareBhavDataUpdate: "/day-to-day-update/dailyShareBhavDataUpdate",
    dailyOptionChainUpdate: "/day-to-day-update/dailyOptionChainUpdate",
    dailyFutureDataUpdate: "/day-to-day-update/dailyFutureDataUpdate",
  },
  charts: {
    charts: "/charts",
    vixs: "/charts/vixs",
    vixs1: "/charts/vixs1",
    vixs2: "/charts/vixs2",
  },
  manualUpdate: {
    manualUpdate: "/manual-update",
    vix: "/manual-update/vix",
  },
  comex: {
    comex: "/comex",
    naturalGas: "/comex/naturalGas",
    test1: "/comex/naturalGas/test1",
    test2: "/comex/naturalGas/test2",
    test3: "/comex/naturalGas/test3",
  },
} as const;
