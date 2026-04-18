import Breadcrumbs from "@mui/material/Breadcrumbs";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";
import { Link as RouterLink } from "react-router-dom";
import type { FC } from "react";

type Props = {
  links?: { label: string; path: string }[];
  wrapperStyle?: React.CSSProperties;
};

const Breadcrumb: FC<Props> = ({ links = [], wrapperStyle = {} }) => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        width: "100%",
        borderBottom: "1px solid #e0e0e0",
        marginBottom: "1rem",
        ...wrapperStyle,
      }}
    >
      {/* Left side */}
      <Link
        component={RouterLink}
        to="/"
        underline="hover"
        color="inherit"
        style={{ marginLeft: "1rem" }}
      >
        Home
      </Link>

      {/* Right side */}
      <Breadcrumbs aria-label="breadcrumb" sx={{ marginRight: "1rem" }}>
        {links.map((item, index) => {
          const isLast = index === links.length - 1;

          return isLast ? (
            <Typography key={index} color="text.primary">
              {item.label}
            </Typography>
          ) : (
            <Link
              key={index}
              component={RouterLink}
              to={item.path}
              underline="hover"
              color="inherit"
            >
              {item.label}
            </Link>
          );
        })}
      </Breadcrumbs>
    </div>
  );
};

export default Breadcrumb;
