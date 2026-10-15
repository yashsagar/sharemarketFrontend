import { useMemo, useRef, useState } from "react";
import Breadcrumb from "../../components/breadCrumbs/BreadCrumb";
import Button from "../../components/input/Button";
import { toast } from "react-toastify";
import { getIndexHeaderName } from "../../const/stockMarket/headerMapping";
import { indexInfoList } from "../../const/stockMarket/indexBhavData";
import { formatDate, getStringDate } from "../../helperFunction/dateRelated";
import Modal from "../../components/modal/Modal";
import DataTable from "../../components/dataTable/DataTable";
import { DailyIndexBhavDataUpdatePayload } from "../../types/shareMarket/dailyIndexBhavDataUpdate";
import service from "../../sevices";
import { getNumber } from "../../helperFunction/numberReleated";
import { CustomErrorType, ErrorCustom } from "../../helperFunction/customError";

const DailyIndexBhavDataUpdate = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [openHeaderMappingModal, setOpenHeaderMappingModal] = useState(false);
  const [formattedData, setFormattedData] = useState<
    DailyIndexBhavDataUpdatePayload[]
  >([]);

  const handleFileUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    try {
      const file = event.target.files?.[0];

      if (!file) return;

      if (file.type !== "text/csv") {
        toast.error(`File ${file.name} is not csv file`);
      }

      const readPage = await file.text();
      const lines = readPage.trim().split("\n");

      const headers = lines[0].split(",");

      const headerIndexMap = headers.reduce((acc, heaader, index) => {
        const matchedHeaderName = getIndexHeaderName(heaader);

        if (matchedHeaderName) {
          acc.set(matchedHeaderName, index);
        }

        return acc;
      }, new Map());

      const indexDataMap = new Map(
        lines.slice(1).map((lineData) => {
          const values = lineData.split(",").map((value) => value.trim());

          const dateObject = formatDate({
            date: values[headerIndexMap.get("date")],
            outPutType: "dateObject",
          });

          if (!dateObject) {
            throw new ErrorCustom(`Invalid date data ${values}`);
          }

          return [
            values[headerIndexMap.get("name")],
            {
              name: values[headerIndexMap.get("name")],
              date: dateObject,
              stringDate: getStringDate(dateObject),
              open: getNumber(values[headerIndexMap.get("open")]) || 0,
              high: getNumber(values[headerIndexMap.get("high")]) || 0,
              low: getNumber(values[headerIndexMap.get("low")]) || 0,
              close: getNumber(values[headerIndexMap.get("close")]) || 0,
              changeValue:
                getNumber(values[headerIndexMap.get("changeValue")]) || 0,
              percentageOfChange:
                getNumber(values[headerIndexMap.get("percentageOfChange")]) ||
                0,
              tradedQty:
                getNumber(values[headerIndexMap.get("tradedQty")]) || 0,
              turnOverValue:
                getNumber(values[headerIndexMap.get("turnOverValue")]) || 0,
              PE: getNumber(values[headerIndexMap.get("PE")]) || 0,
              PB: getNumber(values[headerIndexMap.get("PB")]) || 0,
              dividentYield:
                getNumber(values[headerIndexMap.get("dividentYield")]) || 0,
            },
          ];
        }),
      );

      const payloadData = indexInfoList.reduce((acc, indexInfo) => {
        const indexData = indexDataMap.get(indexInfo.indexName);
        if (indexData) {
          acc.push({
            ...indexData,
            symbol: indexInfo.indexCode,
          });
        }

        return acc;
      }, [] as DailyIndexBhavDataUpdatePayload[]);

      setFormattedData(payloadData);
    } catch (error) {
      toast.error((error as Error | CustomErrorType).message);
    }
  };

  const handelSubmit = async () => {
    const response =
      await service.dailyIndexBhavData.dailyIndexBhavDataUpdate(formattedData);
    if (response.isSuccess) {
      toast.success("Data updated");
    } else {
      toast.error("Data update failed");
    }
  };
  const handelClear = () => {
    setFormattedData([]);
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
        path: "name",
        label: "name",
      },
      {
        path: "symbol",
        label: "symbol",
      },

      {
        path: "date",
        label: "date",
        content: (rowData: any) => {
          return <div>{rowData.stringDate}</div>;
        },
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
        path: "changeValue",
        label: "changeValue",
      },
      {
        path: "percentageOfChange",
        label: "%Change",
      },
      {
        path: "tradedQty",
        label: "tradedQty",
      },
      {
        path: "turnOverValue",
        label: "turnOverValue",
      },
    ],
    [],
  );

  return (
    <div>
      <Breadcrumb
        links={[
          { label: "Daily Index Date update", path: "/day-to-day-update" },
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
              <div style={{ display: "flex", gap: ".5rem" }}>
                <Button name="Submit" onClick={handelSubmit} />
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

export default DailyIndexBhavDataUpdate;
