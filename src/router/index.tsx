import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router-dom";
import Home from "../pages/Home";
import { routes } from "../const/routes";
import DayToDayUpdate from "../pages/DayToDayUpdate";
import ManualUpdate from "../pages/ManualUpdate";
import OneTimeSeeding from "../pages/OneTimeSeeding";
import chartsRoutes from "./charts.routes";

const rootLevelRoutes = createRoutesFromElements(
  <Route path="/">
    <Route index element={<Home />} />
    <Route path={routes.dayToDayUpdate} element={<DayToDayUpdate />} />
    <Route path={routes.manualUpdate} element={<ManualUpdate />} />
    <Route path={routes.oneTimeSeeding} element={<OneTimeSeeding />} />
    {chartsRoutes}
  </Route>,
);

const router = createBrowserRouter(rootLevelRoutes);

export default router;
