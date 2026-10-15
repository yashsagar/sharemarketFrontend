import { useMediaQuery } from "@mui/material";
import { FC, ReactNode } from "react";

type Props = {
  children: ReactNode;
  offSetWidth?: {
    withSideBar?: number | null;
    withOutSideBar?: number | null;
    left?: number | null;
  } | null;
  needStickyScroll?: boolean;
};

const StickyContainer: FC<Props> = ({
  children,
  offSetWidth = null,
  needStickyScroll = true,
}) => {
  const isBelow1150 = useMediaQuery("(max-width:1150px)");

  return needStickyScroll ? (
    <div
      style={{
        width: "100%",
        minWidth: "fit-content",
        maxWidth: isBelow1150
          ? ` calc(100vw - ${offSetWidth?.withOutSideBar ? `${offSetWidth?.withOutSideBar}px` : "70px"})`
          : ` calc(100vw - ${offSetWidth?.withSideBar ? `${offSetWidth?.withSideBar}px` : "240px"})`,
        position: "sticky",
        left: offSetWidth?.left ? offSetWidth?.left : 0,
        // border: "1px solid red",
      }}
    >
      {children}
    </div>
  ) : (
    children
  );
};

export default StickyContainer;
