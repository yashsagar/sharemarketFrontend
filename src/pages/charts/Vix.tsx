import { FC } from "react";
import Breadcrumb from "../../components/breadCrumbs/BreadCrumb";

const Vix: FC = () => {
  const links = [{ label: "Charts", path: "/charts" }];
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
