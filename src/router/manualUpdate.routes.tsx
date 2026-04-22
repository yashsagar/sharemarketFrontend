import { Route } from "react-router-dom";
import { routes } from "../const/routes";
import ManualUpdate from "../pages/manualUpdate/ManualUpdate";
import ManualUpdateVix from "../pages/manualUpdate/ManualUpdateVix";

export const ManualUpdateRoutes = (
  <Route path={routes.manualUpdate.manualUpdate} element={<ManualUpdate />}>
    <Route path="vix" element={<ManualUpdateVix />} />
  </Route>
);
