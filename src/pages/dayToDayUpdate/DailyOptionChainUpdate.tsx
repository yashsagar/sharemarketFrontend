import { ChangeEvent, useMemo, useRef, useState } from "react";
import Breadcrumb from "../../components/breadCrumbs/BreadCrumb";
import Button from "../../components/input/Button";
import { toast } from "react-toastify";
import { formatDate, getStringDate } from "../../helperFunction/dateRelated";
import DataTable from "../../components/dataTable/DataTable";
import Modal from "../../components/modal/Modal";
import service from "../../sevices";
import { getOptionHeaderName } from "../../const/stockMarket/headerMapping";
import { OptionDataType } from "../../types/shareMarket/dailyOptionDataUpdate";
import { CustomErrorType, ErrorCustom } from "../../helperFunction/customError";
import { parseOptionContractString } from "../../helperFunction/parseContractString";
import CustomDatePicker from "../../components/input/CustomDatePicker";
import { Dayjs } from "dayjs";

const DailyOptionChainUpdate = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [openHeaderMappingModal, setOpenHeaderMappingModal] = useState(false);
  const [formattedData, setFormattedData] = useState<OptionDataType[]>([]);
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
        const matchedHeaderName = getOptionHeaderName(heaader);

        if (matchedHeaderName) {
          acc.set(matchedHeaderName, index);
        }

        return acc;
      }, new Map());

      const payLoadData: OptionDataType[] = [];

      for (const lineData of lines.slice(1)) {
        const values = lineData.split(",");

        const contractString = values[headerIndexMap.get("contractString")];

        if (!contractString) {
          throw new ErrorCustom(`Invalid Contract String ${values}`);
        }

        const parsedContractObject = parseOptionContractString(contractString);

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

        const OI = Number(values[headerIndexMap.get("OI")]) || 0;
        const closePrice = Number(values[headerIndexMap.get("close")]) || 0;

        payLoadData.push({
          optionSymbol: parsedContractObject.contractType as
            | "OPTSTK"
            | "OPTIDX",
          symbol: parsedContractObject.symbol,
          expiryDate: expiryDateObject,
          stringExpiryDate: getStringDate(expiryDateObject),
          optionType: parsedContractObject.optionType,
          strikePrice: Number(parsedContractObject.strikePrice) || 0,
          previousDayClose:
            Number(values[headerIndexMap.get("previousDayClose")]) || 0,
          open: Number(values[headerIndexMap.get("open")]) || 0,
          high: Number(values[headerIndexMap.get("high")]) || 0,
          low: Number(values[headerIndexMap.get("low")]) || 0,
          close: closePrice,

          settlementClose:
            Number(values[headerIndexMap.get("settlementClose")]) || 0,
          netchange: Number(values[headerIndexMap.get("netchange")]) || 0,
          OI: OI,
          tradedQty: Number(values[headerIndexMap.get("tradedQty")]) || 0,
          tradedContract:
            Number(values[headerIndexMap.get("tradedContract")]) || 0,
          underlingPrice:
            Number(values[headerIndexMap.get("underlingPrice")]) || 0,
          notionalValue:
            Number(values[headerIndexMap.get("notionalValue")]) || 0,
          premiumTradedValue:
            Number(values[headerIndexMap.get("premiumTradedValue")]) || 0,

          totalOptionValue: OI * closePrice,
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
      await service.dailyOptionData.dailyOptionDataUpdate(formattedData);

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
        content: (_rowData: OptionDataType, i: number) => {
          return <div>{i + 1}</div>;
        },
        sortable: false,
      },
      {
        path: "symbol",
        label: "Symbol",
      },
      {
        path: "date",
        label: "Date",
        content: (rowData: OptionDataType) => {
          return <div>{rowData.stringDate}</div>;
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
        path: "underlingPrice",
        label: "Underlying Price",
      },
      {
        path: "notionalValue",
        label: "Notional Value",
      },
      {
        path: "premiumTradedValue",
        label: "Premium Traded Value",
      },
      {
        path: "expiryDate",
        label: "Expiry Date",
        content: (rowData: OptionDataType) => {
          return <div>{rowData.stringExpiryDate}</div>;
        },
      },
      {
        path: "optionType",
        label: "Option Type",
      },
      {
        path: "strikePrice",
        label: "Strike Price",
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
          { label: "Daily Option Date update", path: "/day-to-day-update" },
        ]}
      />

      <div>
        <div
          style={{
            display: "flex",
            gap: ".5rem",
            justifyContent: "space-between",
            // paddingRight: ".5rem",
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

export default DailyOptionChainUpdate;
