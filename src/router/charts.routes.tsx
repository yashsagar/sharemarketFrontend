import { Route } from "react-router-dom";
import Charts from "../pages/charts/Charts";
import { routes } from "../const/routes";
import Vix from "../pages/charts/Vix";

const chartsRoutes = (
  <Route path={routes.charts} element={<Charts />}>
    <Route path="vixs" element={<Vix />} />
    <Route path="vixs1" element={<p>Vixs1</p>} />
    <Route path="vixs2" element={<p>Vixs2</p>} />
  </Route>
);
export default chartsRoutes;
