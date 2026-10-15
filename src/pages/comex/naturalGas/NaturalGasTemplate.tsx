import { FC } from "react";
import Breadcrumb from "../../../components/breadCrumbs/BreadCrumb";
import { routes } from "../../../const/routes";
import TabBar from "../../../components/TabBar/TabBar";

const NaturalGasTemplate: FC = () => {
  const links = [{ label: "comex", path: routes.comex.comex }];

  const TabItem = [
    {
      tabName: "NS Data Fetch",
      path: routes.comex.naturalGas,
    },
    {
      tabName: "test2",
      path: routes.comex.test2,
    },
    {
      tabName: "test3",
      path: routes.comex.test3,
    },
  ];

  return (
    <div>
      <div style={{ width: "100%" }}>
        <Breadcrumb links={links} />
      </div>

      <div>
        <TabBar tabs={TabItem} sx={{ marginTop: "-10px" }} />
      </div>
    </div>
  );
};

export default NaturalGasTemplate;
