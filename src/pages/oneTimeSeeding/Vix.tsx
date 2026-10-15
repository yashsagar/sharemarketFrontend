import { FC, useMemo, useState } from "react";
import { routes } from "../../const/routes";
import Breadcrumb from "../../components/breadCrumbs/BreadCrumb";
import ExcelUpload from "../../components/excel/ExcelUpload";
import DataTable from "../../components/dataTable/DataTable";
import { ColumnDef } from "../../types/commonType";
import Button from "../../components/input/Button";
import { apis, getApi } from "../../const/apis";
import axios from "axios";
import { toast } from "react-toastify";
import DropDown from "../../components/input/DropDown";
import { csvToDB, fetchJsontoDB } from "../../const/vix/vix";
import { convertToIST } from "../../helperFunction/dateRelated";

type HeadingType = "csvToDB" | "fetchJsontoDB";

const Vix: FC = () => {
  const [excelData, setExcelData] = useState<Record<string, any>[]>([]);
  const [headingType, setHeadingType] = useState<HeadingType | null>(null);
  const [headingObj, setHeadingObj] = useState<Record<string, string> | null>(
    null,
  );
  const [paginationInfo, setPaginationInfo] = useState({
    currentPage: 0,
    rowPerPage: 10,
  });

  const columns: ColumnDef[] = useMemo(
    () => [
      {
        path: "Date",
        label: "Date",
        getData: (rowData) => convertToIST(rowData.Date, "DD/MM/YYYY"),
        content: (date) => <p>{date}</p>,
      },
      {
        path: "Open",
        label: "Open",
      },
      {
        path: "High",
        label: "High",
      },
      {
        path: "Low",
        label: "Low",
      },
      {
        path: "Close",
        label: "Close",
      },
      {
        path: "Change",
        label: "Change",
      },
      {
        path: "PercentChange",
        label: "PercentChange",
      },
    ],
    [],
  );

  const options = useMemo(
    () => [
      {
        label: "CSV To DB",
        value: "csvToDB" as HeadingType,
      },
      {
        label: "Fetch Json To DB",
        value: "fetchJsontoDB" as HeadingType,
      },
    ],
    [],
  );

  const handleSaveBtn = async () => {
    if (excelData.length <= 0) {
      toast.error("No date there to save");
      return;
    }

    if (!headingObj) {
      toast.error("Select Header Type");
      return;
    }

    const url = getApi(apis.oneTimeSeeding.vix.base);

    let formattedData: Record<string, any>[] = excelData;

    if (headingType === "fetchJsontoDB") {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      formattedData = excelData.map(({ EOD_INDEX_NAME, ...rest }) => rest);
    }

    try {
      if (url) {
        await axios<any>({
          url,
          method: "POST",
          data: formattedData,
        });

        toast.success("Vix data update");
      }
    } catch (error) {
      toast.error((error as Error).message);
    }
  };

  const handleHeadinType = (value: HeadingType | null) => {
    setHeadingType(value);
    if (value) {
      setHeadingObj(
        value === "csvToDB"
          ? Object.fromEntries(csvToDB)
          : Object.fromEntries(fetchJsontoDB),
      );
    } else {
      setHeadingObj(null);
    }
  };

  const checkHeadeObjSelection = () => {
    if (headingObj) {
      return true;
    }
    toast.error("First select header type");
    return false;
  };

  const handlePageChange = (currentPage: number) => {
    setPaginationInfo((prevState) => ({
      ...prevState,
      currentPage,
    }));
  };
  const handleRowPerPageChange = (rowPerPage: number) => {
    setPaginationInfo({
      currentPage: 0,
      rowPerPage,
    });
  };

  const slicedData = useMemo(() => {
    if (excelData.length <= 0) return [];

    const startIndex = paginationInfo.currentPage * paginationInfo.rowPerPage;
    const endIndex = startIndex + paginationInfo.rowPerPage;

    return excelData.slice(startIndex, endIndex);
  }, [paginationInfo, excelData]);

  return (
    <div>
      <div style={{ width: "100%" }}>
        <Breadcrumb
          links={[{ label: "vix", path: routes.oneTimeSeeding.vix }]}
        />
      </div>

      <div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: ".25rem" }}>
            <ExcelUpload
              setData={setExcelData}
              dateFields={["Date"]}
              fieldNameChange={headingObj ?? {}}
              enableShowLoading
              preUploadFunction={checkHeadeObjSelection}
              allowedFiles="multiple"
            />
            <DropDown<HeadingType>
              value={headingType}
              options={options}
              onChange={handleHeadinType}
              label="Select Header Type"
            />
          </div>
          <Button
            name="Save"
            onClick={handleSaveBtn}
            variant="outlined"
            sx={{ minHeight: "35px" }}
          />
        </div>
        <DataTable
          rows={slicedData}
          columns={columns}
          totalRows={excelData.length}
          currentPage={paginationInfo.currentPage}
          rowsPerPage={paginationInfo.rowPerPage}
          onPageChange={handlePageChange}
          onRowsPerPageChange={handleRowPerPageChange}
        />
      </div>
    </div>
  );
};

export default Vix;
