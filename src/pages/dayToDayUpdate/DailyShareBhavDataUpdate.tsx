import { useMemo, useRef, useState } from "react";
import Breadcrumb from "../../components/breadCrumbs/BreadCrumb";
import Button from "../../components/input/Button";
import { toast } from "react-toastify";
import { getBhavDataHeaderName } from "../../const/stockMarket/headerMapping";
import { BhavDataType } from "../../types/shareMarket/headerMapping";
import { getStringDate } from "../../helperFunction/dateRelated";
import DataTable from "../../components/dataTable/DataTable";
import Modal from "../../components/modal/Modal";
import service from "../../sevices";
import { DailyShareBhavDataUpdatePayload } from "../../types/shareMarket/dailyShareBhavDataUpdate";

const DailyShareBhavDataUpdate = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [openHeaderMappingModal, setOpenHeaderMappingModal] = useState(false);
  const [formattedData, setFormattedData] = useState<
    DailyShareBhavDataUpdatePayload[]
  >([]);

  const handleFileUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (file.type !== "text/csv") {
      toast.error(`File ${file.name} is not csv file`);
    }

    const readPage = await file.text();
    const lines = readPage.trim().split("\n");

    const headers = lines[0].split(",");

    const headerIndexMap = headers.reduce((acc, heaader, index) => {
      const matchedHeaderName = getBhavDataHeaderName(heaader.trim());

      if (matchedHeaderName) {
        acc.set(matchedHeaderName, index);
      }

      return acc;
    }, new Map());

    const payLoadData: (Omit<BhavDataType, "series"> & {
      stringDate: string;
    })[] = [];

    for (const lineData of lines.slice(1)) {
      const values = lineData.split(",");

      const dateObject = new Date(values[headerIndexMap.get("date")]);

      if (values[headerIndexMap.get("series")].trim() === "EQ") {
        payLoadData.push({
          symbol: values[headerIndexMap.get("symbol")].trim(),
          date: dateObject,
          stringDate: getStringDate(dateObject),
          prevClose: Number(values[headerIndexMap.get("prevClose")]),
          open: Number(values[headerIndexMap.get("open")]),
          high: Number(values[headerIndexMap.get("high")]),
          low: Number(values[headerIndexMap.get("low")]),
          close: Number(values[headerIndexMap.get("close")]),
          avragePrice: Number(values[headerIndexMap.get("avragePrice")]),
          tradedQty: Number(values[headerIndexMap.get("tradedQty")]),
          turnOverValue: Number(values[headerIndexMap.get("turnOverValue")]),
          noOfTrades: Number(values[headerIndexMap.get("noOfTrades")]),
          deliveryQty: Number(values[headerIndexMap.get("deliveryQty")]),
          deliveryPercentage: Number(
            values[headerIndexMap.get("deliveryPercentage")],
          ),
        });
      }
    }

    setFormattedData(payLoadData);
  };

  const handelSubmit = async () => {
    const response =
      await service.dailyShareBhavData.dailyShareBhavDataUpdate(formattedData);

    if (response.isSuccess) {
      toast.success("Data updated");
    } else {
      toast.error("Data update failed");
    }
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
        content: (_rowData: any, i: number) => {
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
        label: "date",
        content: (rowData: any) => {
          return <div>{rowData.stringDate}</div>;
        },
      },
      {
        path: "prevClose",
        label: "Prev Close",
      },
      {
        path: "open",
        label: "open",
      },
      {
        path: "high",
        label: "high",
      },
      {
        path: "low",
        label: "low",
      },
      {
        path: "close",
        label: "close",
      },
      {
        path: "avragePrice",
        label: "avragePrice",
      },
      {
        path: "tradedQty",
        label: "tradedQty",
      },
      {
        path: "turnOverValue",
        label: "turnOverValue",
      },
      {
        path: "noOfTrades",
        label: "noOfTrades",
      },
      {
        path: "deliveryQty",
        label: "deliveryQty",
      },
      {
        path: "deliveryPercentage",
        label: "deliveryPercentage",
      },
    ],
    [],
  );

  return (
    <div>
      <Breadcrumb
        links={[
          { label: "Daily Share Date update", path: "/day-to-day-update" },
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
          <div>
            <Button name="HeaderMapping" onClick={toggleHeaderMatchingModal} />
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

            <Button name="Fetch" onClick={() => {}} />
          </div>
        </div>

        <DataTable
          columns={columns}
          rows={formattedData}
          actionButton={
            formattedData.length > 0 ? (
              <Button name="Submit" onClick={handelSubmit} />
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

export default DailyShareBhavDataUpdate;
