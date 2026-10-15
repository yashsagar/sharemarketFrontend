import { Route } from "react-router-dom";
import { routes } from "../const/routes";
import DailyOptionChain from "../pages/dayToDayUpdate/DailyOptionChainUpdate";
import DayToDayUpdateTemplate from "../pages/dayToDayUpdate/DayToDayUpdateTemplate";
import DailyShareBhavDataUpdate from "../pages/dayToDayUpdate/DailyShareBhavDataUpdate";
import DailyIndexBhavDataUpdate from "../pages/dayToDayUpdate/DailyIndexBhavDataUpdate";
import DailyFutureDataUpdate from "../pages/dayToDayUpdate/DailyFutureDataUpdate";

export const DayToDayUpdateRoutes = (
  <Route
    path={routes.dayToDayUpdate.dayToDayUpdate}
    element={<DayToDayUpdateTemplate />}
  >
    <Route
      path={routes.dayToDayUpdate.dailyIndexBhavDataUpdate}
      element={<DailyIndexBhavDataUpdate />}
    />
    <Route
      path={routes.dayToDayUpdate.dailyShareBhavDataUpdate}
      element={<DailyShareBhavDataUpdate />}
    />
    <Route
      path={routes.dayToDayUpdate.dailyOptionChainUpdate}
      element={<DailyOptionChain />}
    />
    <Route
      path={routes.dayToDayUpdate.dailyFutureDataUpdate}
      element={<DailyFutureDataUpdate />}
    />
  </Route>
);
