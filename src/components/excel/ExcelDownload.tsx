import * as XLSX from "xlsx";
import { Button } from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import { FC } from "react";

type ExcelRow = Record<string, any>;

type Props = {
  data?: ExcelRow[];
};

const ExcelDownload: FC<Props> = ({ data = [] }) => {
  // 📤 Download Excel
  const handleDownload = () => {
    if (!data.length) return;

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");

    XLSX.writeFile(workbook, "data.xlsx");
  };

  return (
    <Button
      variant="contained"
      startIcon={<DownloadIcon />}
      onClick={handleDownload}
    >
      Download
    </Button>
  );
};

export default ExcelDownload;
