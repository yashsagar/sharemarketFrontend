import { ChangeEvent, useMemo, useRef, useState } from "react";
import Breadcrumb from "../../components/breadCrumbs/BreadCrumb";
import Button from "../../components/input/Button";
import { toast } from "react-toastify";
import { getFutureHeaderName } from "../../const/stockMarket/headerMapping";
import { formatDate, getStringDate } from "../../helperFunction/dateRelated";
import Modal from "../../components/modal/Modal";
import DataTable from "../../components/dataTable/DataTable";
import service from "../../sevices";
import { ErrorCustom, CustomErrorType } from "../../helperFunction/customError";
import { FutureDataType } from "../../types/shareMarket/dailyFutureDataUpdate";
import { Dayjs } from "dayjs";
import { parseFutureContractString } from "../../helperFunction/parseContractString";
import CustomDatePicker from "../../components/input/CustomDatePicker";

const DailyFutureDataUpdate = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [openHeaderMappingModal, setOpenHeaderMappingModal] = useState(false);
  const [formattedData, setFormattedData] = useState<FutureDataType[]>([]);

  const [selectedDate, setSelectedDate] = useState<null | Dayjs>(null);
  const [isDataUploadLoading, setIsDataUploadLoading] = useState(false);

  const handleFileUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    try {
      const file = event.target.files?.[0];

      if (!file) return;

      if (file.type !== "text/csv") {
        toast.error(`File ${file.name} is not csv file`);
      }

      let dateObject: Date | null = null;

      if (file.name.trim().length === 12) {
        const dateString = file.name.slice(2, 8);
        dateObject = formatDate({
          date: dateString,
          inputType: "DDMMYY",
          outPutType: "dateObject",
        });
      }
      if (!dateObject) {
        if (!selectedDate) {
          toast.info("Date is not found please select the Date");
          return;
        } else {
          dateObject = selectedDate.toDate();
        }
      }

      const readPage = await file.text();
      const lines = readPage.trim().split("\n");

      const headers = lines[0]
        .split(",")
        .map((headerString) => headerString.trim());

      const headerIndexMap = headers.reduce((acc, heaader, index) => {
        const matchedHeaderName = getFutureHeaderName(heaader);

        if (matchedHeaderName) {
          acc.set(matchedHeaderName, index);
        }

        return acc;
      }, new Map());

      const payLoadData: FutureDataType[] = [];

      for (const lineData of lines.slice(1)) {
        const values = lineData.split(",");

        const contractString = values[headerIndexMap.get("contractString")];

        if (!contractString) {
          throw new ErrorCustom(`Invalid Contract String ${values}`);
        }

        const parsedContractObject = parseFutureContractString(contractString);

        if (!parsedContractObject) {
          throw new ErrorCustom(`Failed to parse Contract String ${values}`);
        }

        const expiryDateObject = formatDate({
          date: parsedContractObject.expiryDate,
          inputType: "DD-MMM-YYYY",
          outPutType: "dateObject",
        });

        if (!expiryDateObject) {
          throw new ErrorCustom(`Invalid Expairy date  ${values}`);
        }

        payLoadData.push({
          futureSymbol: parsedContractObject.contractType as
            | "FUTSTK"
            | "FUTIDX",
          symbol: parsedContractObject.symbol,
          expiryDate: expiryDateObject,
          stringExpiryDate: getStringDate(expiryDateObject),
          previousDayClose:
            Number(values[headerIndexMap.get("previousDayClose")]) || 0,
          open: Number(values[headerIndexMap.get("open")]) || 0,
          high: Number(values[headerIndexMap.get("high")]) || 0,
          low: Number(values[headerIndexMap.get("low")]) || 0,
          close: Number(values[headerIndexMap.get("close")]) || 0,

          settlementClose:
            Number(values[headerIndexMap.get("settlementClose")]) || 0,
          netchange: Number(values[headerIndexMap.get("netchange")]) || 0,
          OI: Number(values[headerIndexMap.get("OI")]) || 0,
          tradedQty: Number(values[headerIndexMap.get("tradedQty")]) || 0,
          tradedContract:
            Number(values[headerIndexMap.get("tradedContract")]) || 0,
          tradedValue: Number(values[headerIndexMap.get("notionalValue")]) || 0,
          date: dateObject,
          stringDate: getStringDate(dateObject),
        });
      }

      setFormattedData(payLoadData);
    } catch (error) {
      toast.error((error as Error | CustomErrorType).message);
    }
  };

  const handelSubmit = async () => {
    setIsDataUploadLoading(true);
    const response =
      await service.dailyFutureData.dailyFutureDataUpdate(formattedData);
    if (response.isSuccess) {
      toast.success("Data updated");
    } else {
      toast.error("Data update failed");
    }

    setIsDataUploadLoading(false);
  };

  const toggleHeaderMatchingModal = () => {
    setOpenHeaderMappingModal((prevState) => !prevState);
  };

  const columns = useMemo(
    () => [
      {
        path: "#",
        label: "#",
        width: "1% !important",
        content: (_rowData: FutureDataType, i: number) => {
          return <div>{i + 1}</div>;
        },
        sortable: false,
      },
      {
        path: "symbol",
        label: "Symbol",
      },
      {
        path: "expiryDate",
        label: "Expiry Date",
        content: (rowData: FutureDataType) => {
          return <div>{rowData.stringExpiryDate}</div>;
        },
      },

      {
        path: "previousDayClose",
        label: "Prev Close",
      },
      {
        path: "open",
        label: "Open",
      },
      {
        path: "high",
        label: "High",
      },
      {
        path: "low",
        label: "Low",
      },
      {
        path: "close",
        label: "Close",
      },
      {
        path: "settlementClose",
        label: "Settlement",
      },
      {
        path: "netchange",
        label: "Net Change",
      },
      {
        path: "OI",
        label: "OI",
      },
      {
        path: "tradedQty",
        label: "Traded Qty",
      },
      {
        path: "tradedContract",
        label: "Traded Contract",
      },

      {
        path: "tradedValue",
        label: "Traded Value",
      },
      {
        path: "date",
        label: "Date",
        content: (rowData: FutureDataType) => {
          return <div>{rowData.stringDate}</div>;
        },
      },
    ],
    [],
  );

  const handleSelectedDateChange = (date: Dayjs | null) => {
    setSelectedDate(date);
  };

  const handelClear = () => {
    setFormattedData([]);
  };

  return (
    <div>
      <Breadcrumb
        links={[
          { label: "Daily Future Date update", path: "/day-to-day-update" },
        ]}
      />

      <div>
        <div
          style={{
            display: "flex",
            gap: ".5rem",
            justifyContent: "space-between",
            // paddingRight: "1rem",
          }}
        >
          <div
            style={{
              display: "flex",
              gap: ".5rem",
            }}
          >
            <Button name="Header Mapping" onClick={toggleHeaderMatchingModal} />
            <CustomDatePicker
              value={selectedDate}
              onChange={handleSelectedDateChange}
            />
          </div>

          <div
            style={{
              display: "flex",
              gap: ".5rem",
            }}
          >
            <div>
              <Button name="Upload" onClick={handleFileUpload} />
              <input
                ref={fileInputRef}
                type="file"
                hidden
                onChange={handleFileChange}
              />
            </div>
            <Button
              name="Fetch"
              style={{
                maxHeight: "35px",
              }}
              onClick={() => {}}
            />
          </div>
        </div>

        <DataTable
          columns={columns}
          rows={formattedData}
          actionButton={
            formattedData.length > 0 ? (
              <div style={{ display: "flex", gap: ".5rem" }}>
                <Button
                  name="Submit"
                  onClick={handelSubmit}
                  isLoading={isDataUploadLoading}
                />
                <Button name="Clear" onClick={handelClear} />
              </div>
            ) : (
              <></>
            )
          }
          needStickyScroll
        />
      </div>

      <Modal
        openModal={openHeaderMappingModal}
        handleCloseModal={toggleHeaderMatchingModal}
        width={"50%"}
        height={"50%"}
      ></Modal>
    </div>
  );
};

export default DailyFutureDataUpdate;
