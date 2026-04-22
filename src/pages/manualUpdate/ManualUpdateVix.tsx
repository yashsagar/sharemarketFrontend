import { FC, useCallback, useMemo, useState } from "react";
import { routes } from "../../const/routes";
import Breadcrumb from "../../components/breadCrumbs/BreadCrumb";
import DataTable from "../../components/dataTable/DataTable";
import { ColumnDef } from "../../types/commonType";
import { convertToIST } from "../../helperFunction/timeFormate";
import Button from "../../components/input/Button";
import { apis, getApi } from "../../const/apis";
import axios from "axios";
import { toast } from "react-toastify";
import CustomDatePicker from "../../components/input/CustomDatePicker";
import dayjs, { Dayjs } from "dayjs";
import { fetchJsontoDB } from "../../const/vix/vix";

const ManualUpdateVix: FC = () => {
  const [excelData, setExcelData] = useState<Record<string, string>[]>([]);

  const initialState = useCallback(
    () => ({
      startDate: dayjs().subtract(1, "day"),
      endDate: dayjs(),
    }),
    [],
  );

  const [date, setDate] = useState<{
    startDate: Dayjs;
    endDate: Dayjs;
  }>(initialState);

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

  const handleSaveBtn = async () => {
    if (excelData.length <= 0) {
      toast.error("No date there to save");
      return;
    }

    const url = getApi(apis.oneTimeSeeding.vix.base);

    try {
      if (url) {
        await axios<any>({
          url,
          method: "POST",
          data: excelData,
        });

        toast.success("Vix data update");
      }
    } catch (error) {
      toast.error((error as Error).message);
    }
  };

  const handleSetDate = (newValue: Dayjs | null, name: string | null) => {
    if (!name) {
      return;
    }

    setDate((prevState) => ({
      ...prevState,
      [name]: newValue,
    }));
  };

  const handleResetBtn = () => {
    setDate(() => initialState());
    setExcelData([]);
  };

  const BASE_URL = "https://www.nseindia.com/api/historicalOR/vixhistory";

  const handleFetchBtn = async () => {
    const from = date.startDate.format("DD-MM-YYYY");
    const to = date.endDate.format("DD-MM-YYYY");
    const NSEurl = `${BASE_URL}?from=${from}&to=${to}&csv=true`;

    const url = getApi(apis.getDataFromNse);

    if (!url) {
      return;
    }

    try {
      const response = await axios<any>({
        url,
        method: "POST",
        data: { url: NSEurl },
      });

      const data: Record<string, string>[] = response.data?.data || [];

      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const formattedData = data.map((doc) => {
        const formatedDoc: Record<string, string> = {};

        Object.keys(doc).map((key) => {
          const correctKey = fetchJsontoDB.get(key);

          if (correctKey) {
            formatedDoc[correctKey] = doc[key];
          }
        });

        return formatedDoc;
      });
      setExcelData(formattedData);

      toast.success("Fetch completed");
    } catch (error) {
      toast.error((error as Error).message);
    }
  };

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
            <CustomDatePicker
              label="Start Date"
              name="startDate"
              value={date.startDate}
              onChange={handleSetDate}
              maxDate={date.endDate || undefined}
            />
            <CustomDatePicker
              label="End Date"
              name="endDate"
              value={date.endDate}
              onChange={handleSetDate}
              minDate={date.startDate || undefined}
            />
            <Button
              name="Fetch"
              onClick={handleFetchBtn}
              variant="outlined"
              sx={{ minHeight: "35px" }}
            />
          </div>
          <div style={{ display: "flex", gap: ".25rem" }}>
            <Button
              name="Reset"
              onClick={handleResetBtn}
              variant="outlined"
              sx={{ minHeight: "35px" }}
            />
            <Button
              name="Save"
              onClick={handleSaveBtn}
              variant="outlined"
              sx={{ minHeight: "35px" }}
            />
          </div>
        </div>
        <DataTable rows={excelData} columns={columns} />
      </div>
    </div>
  );
};

export default ManualUpdateVix;
