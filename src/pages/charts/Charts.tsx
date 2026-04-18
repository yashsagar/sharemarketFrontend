import SideBarTemplate from "../../components/sideBar/SideBarTemplate";
import ChartSideBar from "../../components/sideBar/ChartSideBar";

const Charts = () => {
  return (
    <div>
      <div style={{ height: "calc(100vh - 20px)" }}>
        <SideBarTemplate SideBar={ChartSideBar} />
      </div>
    </div>
  );
};

export default Charts;
