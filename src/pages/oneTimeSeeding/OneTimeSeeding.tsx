import OneTimeSeedingSideBar from "../../components/sideBar/OneTimeSeedingSideBar";
import SideBarTemplate from "../../components/sideBar/SideBarTemplate";

const OneTimeSeeding = () => {
  return (
    <div>
      <div style={{ height: "calc(100vh - 20px)" }}>
        <SideBarTemplate SideBar={OneTimeSeedingSideBar} />
      </div>
    </div>
  );
};

export default OneTimeSeeding;
