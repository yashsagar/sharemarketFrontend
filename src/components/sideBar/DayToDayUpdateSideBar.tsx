import {
  List,
  ListItemButton,
  ListItemText,
  Collapse,
  ListSubheader,
} from "@mui/material";
import { useNavigate, NavLink, useLocation } from "react-router-dom";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import { routes } from "../../const/routes";
import "./sideBarActiveLink.css";

type BlockName = "default";
type subBlockName = "default";

export type Route = {
  to: string;
  label: string;
  block: BlockName;
  subBlock: null;
};

export type FormattedRoute = Omit<Route, "block"> & {
  block: BlockName;
};

export type NestedRoutes = {
  [M in BlockName]?: {
    [K in subBlockName]?: FormattedRoute[];
  };
};

const DayToDayUpdateSideBar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const initialOpenStates = useMemo(() => {
    return {};
  }, []);

  const [openStates, setOpenStates] =
    useState<Record<string, boolean>>(initialOpenStates);

  const availableRoutes: Route[] = useMemo(() => {
    return [
      // default block
      {
        to: routes.dayToDayUpdate.dailyIndexBhavDataUpdate,
        label: "Daily Index Bhavdata",
        block: "default",
        subBlock: null,
      },
      {
        to: routes.dayToDayUpdate.dailyShareBhavDataUpdate,
        label: "Daily share BhavData",
        block: "default",
        subBlock: null,
      },
      {
        to: routes.dayToDayUpdate.dailyOptionChainUpdate,
        label: "Daily Option Chain",
        block: "default",
        subBlock: null,
      },
      {
        to: routes.dayToDayUpdate.dailyFutureDataUpdate,
        label: "Daily Future Data",
        block: "default",
        subBlock: null,
      },
    ];
  }, []);

  // helper function start

  const createFormattedData = useCallback(
    (formattedObject: NestedRoutes, card: FormattedRoute): NestedRoutes => {
      const block = card.block;
      const subBlock = card.subBlock ?? "default";

      // Ensure block exists
      formattedObject[block] ??= {};

      // Ensure subBlock exists
      formattedObject[block][subBlock] ??= [];

      // Push card
      formattedObject[block][subBlock].push(card);

      return formattedObject;
    },
    [],
  );

  // helper function ends

  const roleBasedRoutes = useMemo<NestedRoutes>(() => {
    let formattedData: NestedRoutes = {};

    for (const route of availableRoutes) {
      const isBlockFieldArray: boolean =
        Array.isArray(route.block) && route.block.length > 0;

      const routes: FormattedRoute[] = [];

      if (isBlockFieldArray) {
        for (const blockName of route.block) {
          const block = blockName as BlockName;
          routes.push({
            ...route,
            block,
          });
        }
      } else {
        const block = route.block as BlockName;
        routes.push({
          ...route,
          block,
        });
      }

      formattedData = createFormattedData(formattedData, route);
    }

    return formattedData;
  }, [availableRoutes, createFormattedData]);

  const routeToSectionMap = useMemo<
    Record<string, (BlockName | subBlockName)[]>
  >(() => {
    return {
      [routes.comex.naturalGas]: ["default"],

      // Add other mappings here as needed
    };
  }, []);

  useEffect(() => {
    // Set selected link and expand the parent section if necessary
    const path: string = location.pathname;
    const sectionKey = routeToSectionMap[path];

    let newState: Record<string, boolean> | null = null;

    if (sectionKey && Array.isArray(sectionKey)) {
      for (const [index, tabName] of sectionKey.entries()) {
        if (index === 0) {
          newState = { [tabName]: true };
        } else if (index === 1) {
          newState = {
            [sectionKey[0]]: true,
            [`${sectionKey[0]} - ${tabName}`]: true,
          };
        }
      }
    }

    if (newState) {
      setOpenStates((prevState) => ({
        ...prevState,
        ...newState,
      }));
    } else {
      const savedOpenStates = JSON.parse(
        localStorage.getItem("dayToDayUpdate") ||
          JSON.stringify(initialOpenStates),
      );
      setOpenStates(savedOpenStates);
    }
  }, [location.pathname, routeToSectionMap, initialOpenStates]);

  useEffect(() => {
    // const previouslySelectedTab = localStorage.getItem(
    //   "dayToDayUpdatePrevSelected",
    // );
    // if (previouslySelectedTab) {
    //   navigate(previouslySelectedTab);
    // } else {
    //   navigate(availableRoutes[0].to);
    // }

    navigate(availableRoutes[0].to);
  }, [availableRoutes, navigate]);

  const handleToggle = (key: string) => {
    setOpenStates((prev) => {
      const newState = {
        ...prev,
        [key]: !prev[key],
      };
      localStorage.setItem("comex", JSON.stringify(newState));
      return newState;
    });
  };

  const createClassName = useCallback(
    (path: string) => {
      const currentPath = location.pathname;
      const regex = new RegExp(`${path}(\\/|$)`);
      return regex.test(currentPath) ? "active-link" : "";
    },
    [location.pathname],
  );

  const listsToDisplay = useMemo<React.ReactNode[]>(() => {
    const returnArray: React.ReactNode[] = [];

    for (const [key, card] of Object.entries(roleBasedRoutes)) {
      if (key === "default") {
        for (const routes of Object.values(card)) {
          for (const route of routes) {
            returnArray.push(
              <NavLink
                key={route.to}
                to={route.to}
                style={{
                  textDecoration: "none",
                  color: "black",
                  fontWeight: "bold",
                  fontSize: "14px",
                }}
                className={createClassName(route.to)}
              >
                <ListItemButton>
                  <ListItemText primary={route.label} />
                </ListItemButton>
              </NavLink>,
            );
          }
        }
      } else {
        returnArray.push(
          <div key={key}>
            <div
              style={{
                fontWeight: "bold",
                marginRight: "2px",
              }}
            >
              <ListItemButton sx={{ pl: 2 }} onClick={() => handleToggle(key)}>
                <ListItemText primary={key} />
                {openStates[key] ? <ExpandLess /> : <ExpandMore />}
              </ListItemButton>
            </div>

            <Collapse in={openStates[key]}>
              <List sx={{ pl: 2 }}>
                {Object.entries(card).map(([subKey, subCard]) => {
                  if (subKey === "default") {
                    return subCard?.map((defaultSubCard) => (
                      <NavLink
                        key={defaultSubCard.to}
                        to={defaultSubCard.to}
                        style={{
                          textDecoration: "none",
                          color: "black",
                          fontWeight: "bold",
                          fontSize: "14px",
                        }}
                        className={createClassName(defaultSubCard.to)}
                        // onClick={() => {
                        //   localStorage.setItem(
                        //     "dayToDayUpdatePrevSelected",
                        //     defaultSubCard.to,
                        //   );
                        // }}
                      >
                        <ListItemButton>
                          <ListItemText primary={defaultSubCard.label} />
                        </ListItemButton>
                      </NavLink>
                    ));
                  } else {
                    return (
                      <div key={subKey}>
                        <div
                          style={{
                            fontWeight: "bold",
                            marginRight: "2px",
                          }}
                        >
                          <ListItemButton
                            sx={{ pl: 2 }}
                            onClick={() => handleToggle(subKey)}
                          >
                            <ListItemText primary={subKey} />
                            {openStates[subKey] ? (
                              <ExpandLess />
                            ) : (
                              <ExpandMore />
                            )}
                          </ListItemButton>
                        </div>

                        <Collapse in={openStates[subKey]}>
                          <List sx={{ pl: 2 }}>
                            {subCard?.map((subSubCard) => {
                              return (
                                <NavLink
                                  key={subSubCard.to}
                                  to={subSubCard.to}
                                  style={{
                                    textDecoration: "none",
                                    color: "black",
                                    fontWeight: "bold",
                                    fontSize: "14px",
                                  }}
                                  className={createClassName(subSubCard.to)}
                                  // onClick={() => {
                                  //   localStorage.setItem(
                                  //     "dayToDayUpdatePrevSelected",
                                  //     subSubCard.to,
                                  //   );
                                  // }}
                                >
                                  <ListItemButton>
                                    <ListItemText primary={subSubCard.label} />
                                  </ListItemButton>
                                </NavLink>
                              );
                            })}
                          </List>
                        </Collapse>
                      </div>
                    );
                  }
                })}
              </List>
            </Collapse>
          </div>,
        );
      }
    }

    return returnArray;
  }, [openStates, roleBasedRoutes, createClassName]);

  return (
    <div
      style={{
        position: "sticky",
        top: "0",
        height: "100%",
        maxWidth: "250px",
        minWidth: "200px",
        overflowY: "scroll",
        backgroundColor: "white",
        fontSize: "14px",
      }}
    >
      <div
        style={{
          paddingTop: ".5rem",
          width: "100%",
        }}
      >
        <List
          sx={{
            width: "100%",
            maxWidth: 560,
            bgcolor: "background.paper",
          }}
          component="nav"
          aria-labelledby="nested-list-subheader"
          subheader={
            <ListSubheader component="div" id="nested-list-subheader">
              Day To Day Update
            </ListSubheader>
          }
        >
          {listsToDisplay}
        </List>
      </div>
    </div>
  );
};

export default DayToDayUpdateSideBar;
