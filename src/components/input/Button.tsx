import { FC, ReactNode, useCallback } from "react";
import ButtonBase, { ButtonProps } from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import { styled, SxProps } from "@mui/material/styles";

type MyButtonProps = ButtonProps & {
  isLoading?: boolean;
  name: string;
  data?: unknown;
  icon?: ReactNode;
  sx?: SxProps;
  loadingCircleSize?: number;
  onClick: <Data = any>(
    event: React.MouseEvent<HTMLButtonElement>,
    data: Data,
  ) => void;
};

const StyledButton = styled(ButtonBase)(() => ({
  fontSize: "13px",
  textTransform: "none",
}));

const Button: FC<MyButtonProps> = ({
  isLoading = false,
  onClick,
  name,
  disabled,
  fullWidth = false,
  data,
  icon,
  color = "primary",
  type = "button",
  size = "medium",
  variant = "contained",
  sx,
  loadingCircleSize = 16,
  ...rest
}) => {
  const handleClick = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      if (!isLoading) {
        onClick?.(event, data);
      }
    },
    [onClick, isLoading, data],
  );

  return (
    <StyledButton
      fullWidth={fullWidth}
      onClick={handleClick}
      color={color}
      size={size}
      variant={variant}
      type={type}
      disabled={isLoading || disabled}
      sx={sx}
      startIcon={!isLoading ? icon : undefined}
      {...rest}
    >
      {isLoading ? (
        <>
          <CircularProgress
            size={loadingCircleSize}
            sx={{ marginRight: "8px", color: "inherit" }}
          />
          Loading...
        </>
      ) : (
        <span style={{ whiteSpace: "normal" }}>{name}</span>
      )}
    </StyledButton>
  );
};

export default Button;
