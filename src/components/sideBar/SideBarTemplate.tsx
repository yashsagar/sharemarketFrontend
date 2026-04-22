import { useEffect, useState, type FC } from "react";
import { Outlet } from "react-router-dom";
import { Drawer, useMediaQuery } from "@mui/material";
import Menu from "@mui/icons-material/Menu";
type Props = {
  SideBar: FC;
};

const SideBarTemplate: FC<Props> = ({ SideBar }) => {
  const [isSettingNavOpen, setIsSettingNavOpen] = useState(false);
  const [isDesktopNavOpen, setIsDesktopNavOpen] = useState(false);

  const isDesktopScreen = useMediaQuery(`(min-width:1150px)`);

  useEffect(() => {
    setIsDesktopNavOpen(isDesktopScreen);
  }, [isDesktopScreen]);

  return (
    <div style={{ height: "100%", display: "flex" }}>
      <button
        style={{
          padding: "10px 5px 5px",
          marginLeft: "3px",
          border: "none",
          display: isDesktopScreen ? "none" : "inline",
          position: "absolute",
        }}
        onClick={() => setIsSettingNavOpen(!isSettingNavOpen)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            setIsSettingNavOpen(!isSettingNavOpen);
          }
        }}
        tabIndex={0}
      >
        <Menu sx={{ color: "blue", border: "none", outline: "none" }} />
      </button>

      <Drawer
        open={isSettingNavOpen}
        onClose={() => {
          setIsSettingNavOpen(false);
        }}
      >
        <SideBar />
      </Drawer>

      <div
        style={{
          minWidth: "240px",
          maxWidth: "240px",
          display: isDesktopNavOpen ? "block" : "none",
        }}
      >
        <SideBar />
      </div>

      <div
        style={{
          paddingInline: isDesktopScreen ? "0px" : "3rem",
          flexGrow: 1,
        }}
      >
        <Outlet />
      </div>
    </div>
  );
};
export default SideBarTemplate;
