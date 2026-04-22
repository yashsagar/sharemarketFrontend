import { Route } from "react-router-dom";
import { routes } from "../const/routes";

import OneTimeSeeding from "../pages/oneTimeSeeding/OneTimeSeeding";
import Vix from "../pages/oneTimeSeeding/Vix";

export const OneTimeSeedingRoutes = (
  <Route
    path={routes.oneTimeSeeding.oneTimeSeeding}
    element={<OneTimeSeeding />}
  >
    <Route path="vix" element={<Vix />} />
  </Route>
);
