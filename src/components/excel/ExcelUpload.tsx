import * as XLSX from "xlsx";
import { Button } from "@mui/material";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import { FC, useState } from "react";
import ShowLoading from "../loading/ShowLoading";

type ExcelRow = Record<string, any>;

type Props = {
  setData: React.Dispatch<React.SetStateAction<ExcelRow[]>>;
  dateFields?: string[];
  fieldNameChange?: Record<string, string>;
  enableShowLoading?: boolean;
  preUploadFunction?: () => boolean;
  allowedFiles?: "single" | "multiple";
};

const ExcelUpload: FC<Props> = ({
  setData,
  dateFields = [],
  fieldNameChange = {},
  preUploadFunction,
  enableShowLoading = false,
  allowedFiles = "single",
}) => {
  const [isLoading, setIsLoading] = useState(false);

  // ✅ Excel serial → JS Date
  const excelDateToJSDate = (serial: number): Date => {
    const utc_days = Math.floor(serial - 25569);
    const utc_value = utc_days * 86400;
    return new Date(utc_value * 1000);
  };

  // 📥 Upload Excel
  const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    if (preUploadFunction && typeof preUploadFunction === "function") {
      if (!preUploadFunction()) {
        return;
      }
    }

    const files = event.target.files;
    if (!files || files.length === 0) return;

    setIsLoading(true);

    const dateFieldsSet = new Set(dateFields);
    const fieldNameChangeMap = new Map(Object.entries(fieldNameChange));

    const processFile = (file: File): Promise<ExcelRow[]> => {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = (e) => {
          const result = e.target?.result;
          if (!result) return resolve([]);

          const buffer = new Uint8Array(result as ArrayBuffer);
          const workbook = XLSX.read(buffer, { type: "array" });

          const sheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[sheetName];

          const jsonData: ExcelRow[] = XLSX.utils.sheet_to_json(worksheet, {
            raw: true,
          });

          const formattedData = jsonData.map((row) => {
            const newRow: ExcelRow = {};

            Object.keys(row).forEach((key) => {
              const value = row[key];
              const cleanKey = key.replace(/\s+/g, "");
              const mappedKey = fieldNameChangeMap.get(cleanKey) || cleanKey;

              if (dateFieldsSet.has(cleanKey)) {
                if (typeof value === "number") {
                  newRow[mappedKey] = excelDateToJSDate(value);
                } else {
                  newRow[mappedKey] = new Date(value);
                }
              } else {
                newRow[mappedKey] = value;
              }
            });

            return newRow;
          });

          resolve(formattedData);
        };

        reader.onerror = reject;

        reader.readAsArrayBuffer(file);
      });
    };

    try {
      let allData: ExcelRow[] = [];

      if (allowedFiles === "multiple") {
        const results = await Promise.all(Array.from(files).map(processFile));

        allData = results.flat(); // 🔥 merge all files
      } else {
        allData = await processFile(files[0]);
      }

      setData(allData);
    } catch (err) {
      console.error("File processing error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ position: "relative" }}>
      <Button
        variant="outlined"
        component="label"
        startIcon={<UploadFileIcon />}
        sx={{ whiteSpace: "nowrap" }}
      >
        Upload Excel
        <input
          type="file"
          hidden
          accept=".xlsx, .xls , .csv "
          multiple={allowedFiles === "multiple"}
          onChange={handleUpload}
        />
      </Button>
      <ShowLoading
        isLoading={enableShowLoading ? isLoading : false}
        relative
        sx={{
          backgroundColor: "rgba(0,0,0,0.15)",
          boxShadow: "0 0 50px 20px rgba(0,0,0,0.2)",
        }}
        size={30}
      />
    </div>
  );
};

export default ExcelUpload;
