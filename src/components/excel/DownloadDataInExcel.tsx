import { ReactNode, useState } from "react";
import * as XLSX from "xlsx";
import { IconButton, Tooltip } from "@mui/material";
import _ from "lodash";
import Button from "../input/Button";

interface Column {
  path?: string;
  label: string;
  getData?: (row: any, rowIndex?: number) => any; // Function to compute a value (for Excel export)
  content?: (rowData: any, index: number, getData: any) => ReactNode; // Function to render cell in UI (not used here)
  nonExportable?: boolean;
}

interface DownloadExcelProps {
  data: Record<string, any>[];
  columns: Column[];
  hiddenColumns?: { [key: string]: boolean } | [];
  filename?: string;
  removableColumns?: string[];
  FileDownloadIcon?: React.ElementType;
  buttonName?: string;
  downloadData?: () => Promise<any> | Record<string, any>[] | null;
  isDownloadAllowed?: boolean;
}

const DownloadDataInExcel: React.FC<DownloadExcelProps> = ({
  data,
  columns,
  hiddenColumns = [],
  filename = "export",
  removableColumns = [],
  FileDownloadIcon,
  buttonName = "Download",
  downloadData = null,
  isDownloadAllowed = true,
}) => {
  const excludedKeys = ["select", "_id", "action", "id", ...removableColumns];
  const [isLoading, setIsLoading] = useState(false);

  const handleDownload = async () => {
    const visibleColumns = columns.filter((col) => {
      // Always include serial number
      if (col.label === "#") return true;
      const key = col.path ?? col.label; // fallback to label if path is undefined

      let hiddenColumnValue: string[] = [];

      if (Array.isArray(hiddenColumns)) {
        hiddenColumnValue = hiddenColumns;
      } else if (_.isObject(hiddenColumns)) {
        Object.keys(hiddenColumns).forEach((item) => {
          if (hiddenColumns[item]) {
            hiddenColumnValue.push(item);
          }
        });
      }

      if (
        !col.nonExportable &&
        !hiddenColumnValue.includes(key) &&
        !excludedKeys.includes(key)
      )
        return true;
      return false;
    });

    let pagedData = data;

    if (typeof downloadData === "function") {
      setIsLoading(true);
      pagedData = (await downloadData()) || [];
      setIsLoading(false);
    } else if (Array.isArray(downloadData)) {
      pagedData = downloadData;
    }

    const newData = (pagedData.length ? pagedData : [{}]).map(
      (item, rowIndex) => {
        const newRow: Record<string, any> = {};
        visibleColumns.forEach((col) => {
          // Serial number
          if (col.label === "#") {
            newRow[col.label] = (rowIndex + 1).toString();
            return;
          }
          let value: any = "";
          // If column has getData function, use it to get formatted value
          if (col.getData) {
            value = col.getData(item, rowIndex);
          }
          //  Default use path value
          else if (col.path) {
            value = item[col.path] ?? "";
          }
          newRow[col.label] = value;
        });

        return newRow;
      },
    );

    const workSheet = XLSX.utils.json_to_sheet(newData);
    const maxWidth = 75;
    workSheet["!cols"] = Object.keys(newData[0]).map(() => ({ wpx: maxWidth }));
    const workBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workBook, workSheet, "Data");
    XLSX.writeFile(workBook, `${filename}.xlsx`);
  };

  return FileDownloadIcon ? (
    <Tooltip title="Download Excel" placement="top">
      <IconButton onClick={handleDownload}>
        <FileDownloadIcon color="primary" />
      </IconButton>
    </Tooltip>
  ) : (
    <span>
      <Button
        variant="outlined"
        name={buttonName}
        onClick={handleDownload}
        disabled={!isDownloadAllowed}
        isLoading={isLoading}
      />
    </span>
  );
};

export default DownloadDataInExcel;
