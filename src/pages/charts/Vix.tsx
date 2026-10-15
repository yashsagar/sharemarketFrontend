import { FC } from "react";
import Breadcrumb from "../../components/breadCrumbs/BreadCrumb";
import { routes } from "../../const/routes";

const Vix: FC = () => {
  const links = [{ label: "Charts", path: routes.charts.charts }];
  return (
    <div>
      <div style={{ width: "100%" }}>
        <Breadcrumb links={links} />
      </div>

      <div>vix</div>
    </div>
  );
};

export default Vix;
