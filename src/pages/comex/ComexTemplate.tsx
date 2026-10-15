import { FC } from "react";
import SideBarTemplate from "../../components/sideBar/SideBarTemplate";
import ComexSideBar from "../../components/sideBar/ComexSideBar";

const ComexTemplate: FC = () => {
  return (
    <div>
      <div style={{ height: "calc(100vh - 20px)" }}>
        <SideBarTemplate SideBar={ComexSideBar} />
      </div>
    </div>
  );
};

export default ComexTemplate;
