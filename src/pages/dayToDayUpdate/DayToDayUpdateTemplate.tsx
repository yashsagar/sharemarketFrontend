import { FC } from "react";
import SideBarTemplate from "../../components/sideBar/SideBarTemplate";
import DayToDayUpdateSideBar from "../../components/sideBar/DayToDayUpdateSideBar";

const DayToDayUpdateTemplate: FC = () => {
  return (
    <div>
      <div style={{ height: "calc(100vh - 20px)" }}>
        <SideBarTemplate SideBar={DayToDayUpdateSideBar} />
      </div>
    </div>
  );
};

export default DayToDayUpdateTemplate;
