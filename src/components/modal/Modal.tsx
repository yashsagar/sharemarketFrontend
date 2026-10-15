import { FC } from "react";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { IconButton } from "@mui/material";
import { Close as CloseIcon } from "@mui/icons-material";
import "./modal.css";
interface ModalProps {
  handleCloseModal?: (e?: any, reason?: any) => void;
  openModal?: boolean | any;
  title?: string;
  children?: any;
  width?: number | string;
  height?: number | string;
  showCloseIcon?: boolean;
  disableBackdropClick?: boolean;
}

const Modal: FC<ModalProps> = ({
  openModal,
  handleCloseModal,
  title,
  children,
  width,
  height,
  showCloseIcon = true,
  disableBackdropClick = false,
}) => {
  const handleDialogClose = (
    _event: object,
    reason: "backdropClick" | "escapeKeyDown",
  ) => {
    if (reason === "backdropClick" && disableBackdropClick) return;
    handleCloseModal?.();
  };
  return (
    <Dialog
      open={openModal}
      onClose={handleDialogClose}
      sx={{
        "& .MuiDialog-paper": {
          maxWidth: "none",
          width: width,
          height: height,
        },
      }}
    >
      <DialogTitle
        className="dialogTitle"
        style={{ fontSize: "16px", padding: "0", paddingInline: ".5rem" }}
      >
        <p>{title}</p>
      </DialogTitle>

      <DialogContent style={{ padding: "10px" }}>
        {showCloseIcon && (
          <IconButton
            edge="end"
            color="inherit"
            onClick={handleCloseModal}
            aria-label="close"
            sx={{ position: "absolute", right: 12, top: 5 }}
          >
            <CloseIcon className="whiteColor" />
          </IconButton>
        )}
        {children}
      </DialogContent>
    </Dialog>
  );
};

export default Modal;
