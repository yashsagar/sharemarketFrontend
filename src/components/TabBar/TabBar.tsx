import { SyntheticEvent, useMemo } from "react";
import { Tabs, Tab, Box, SxProps } from "@mui/material";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

type TabItem = {
  tabName: string;
  path: string;
  disabled?: boolean;
};

type Props = {
  tabs: TabItem[];
  sx?: SxProps;
  tabSx?: SxProps;
};

const a11yProps = (index: number) => {
  return {
    id: `custom-tab-${index}`,
    "aria-controls": `custom-tabpanel-${index}`,
  };
};

const TabBar = ({ tabs = [], sx = {}, tabSx = {} }: Props) => {
  const navigate = useNavigate();
  const location = useLocation();

  const value = location.state ?? 0;

  const tabsMap = useMemo(() => new Map(Object.entries(tabs)), [tabs]);

  const handleChange = (_event: SyntheticEvent, newValue: number) => {
    const tabInfo = tabsMap.get(newValue.toString());

    if (tabInfo?.path) {
      navigate(tabInfo.path, {
        state: newValue,
      });
    }
  };

  return (
    <Box sx={{ width: "100%", ...sx }}>
      {/* Tabs Header */}
      <Box
        sx={{
          borderBottom: 1,
          borderColor: "divider",
        }}
      >
        <Tabs value={value} onChange={handleChange}>
          {tabs.map((tab, index) => (
            <Tab
              key={index}
              label={tab.tabName}
              disabled={tab.disabled}
              sx={tabSx}
              {...a11yProps(index)}
            />
          ))}
        </Tabs>
      </Box>

      <Outlet />
    </Box>
  );
};

export default TabBar;
