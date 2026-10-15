import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router-dom";
import Home from "../pages/Home";
import { ChartsRoutes } from "./Charts.routes";
import { DayToDayUpdateRoutes } from "./DayToDayUpdate.routes";
import { ManualUpdateRoutes } from "./ManualUpdate.routes";
import { OneTimeSeedingRoutes } from "./OneTimeSeeding.routes";
import { ComexRoutes } from "./Comex.routes";

const rootLevelRoutes = createRoutesFromElements(
  <Route path="/">
    <Route index element={<Home />} />
    {OneTimeSeedingRoutes}
    {ManualUpdateRoutes}
    {DayToDayUpdateRoutes}
    {ChartsRoutes}
    {ComexRoutes}
  </Route>,
);

const router = createBrowserRouter(rootLevelRoutes);

export default router;
