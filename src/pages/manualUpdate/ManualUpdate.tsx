import ManualUpdateSideBar from "../../components/sideBar/ManualUpdateSideBar";
import SideBarTemplate from "../../components/sideBar/SideBarTemplate";

const ManualUpdate = () => {
  return (
    <div>
      <div style={{ height: "calc(100vh - 20px)" }}>
        <SideBarTemplate SideBar={ManualUpdateSideBar} />
      </div>
    </div>
  );
};

export default ManualUpdate;
