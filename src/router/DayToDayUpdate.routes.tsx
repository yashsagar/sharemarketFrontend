import DayToDayUpdate from "../pages/dayToDayUpdate/DayToDayUpdate";
import { Route } from "react-router-dom";
import { routes } from "../const/routes";

export const DayToDayUpdateRoutes = (
  <Route
    path={routes.dayToDayUpdate.dayToDayUpdate}
    element={<DayToDayUpdate />}
  ></Route>
);
