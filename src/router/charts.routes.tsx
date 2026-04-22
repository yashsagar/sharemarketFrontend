import { Route } from "react-router-dom";
import Charts from "../pages/charts/Charts";
import { routes } from "../const/routes";
import Vix from "../pages/charts/Vix";

export const ChartsRoutes = (
  <Route path={routes.charts.charts} element={<Charts />}>
    <Route path="vixs" element={<Vix />} />
    <Route path="vixs1" element={<p>Vixs1</p>} />
    <Route path="vixs2" element={<p>Vixs2</p>} />
  </Route>
);
