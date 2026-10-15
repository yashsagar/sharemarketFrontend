import { Route } from "react-router-dom";
import { routes } from "../const/routes";
import ComexTemplate from "../pages/comex/ComexTemplate";
import NaturalGas from "../pages/comex/naturalGas/NaturalGasTemplate";
import NSDataFetch from "../pages/comex/naturalGas/NSDataFetch";

export const ComexRoutes = (
  <Route path={routes.comex.comex} element={<ComexTemplate />}>
    <Route path={routes.comex.naturalGas} element={<NaturalGas />}>
      <Route index element={<NSDataFetch />} />
      <Route path={routes.comex.test2} element={<p>test2</p>} />
      <Route path={routes.comex.test3} element={<p>test3</p>} />
    </Route>
  </Route>
);
