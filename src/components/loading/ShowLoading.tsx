import CircularProgress from "@mui/material/CircularProgress";
import { Backdrop, SxProps, Theme } from "@mui/material";

interface ShowLoadingProps {
  isLoading?: boolean;
  sx?: SxProps<Theme>; // allow caller to override styles
  relative?: boolean;
  boxShadow?: boolean;
  size?: number | string;
}

// sx={{
//    backgroundColor: "rgba(0,0,0,0.15)",
//    boxShadow: "0 0 50px 20px rgba(0,0,0,0.2)",
// }}

const ShowLoading: React.FC<ShowLoadingProps> = ({
  isLoading = false,
  relative = false,
  boxShadow = false,
  size = 40,
  sx = {},
}) => {
  return (
    <Backdrop
      sx={{
        color: "#eee",
        zIndex: (theme) => theme.zIndex.drawer + 1,
        ...(relative
          ? {
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              bgcolor: "rgba(0,0,0,0.2)",
            }
          : {}),
        ...(boxShadow
          ? {
              boxShadow: "0 0 50px 20px rgba(0,0,0,0.4)",
            }
          : {}),
        ...sx,
      }}
      open={isLoading}
    >
      <CircularProgress color="inherit" size={size} />
    </Backdrop>
  );
};

export default ShowLoading;
