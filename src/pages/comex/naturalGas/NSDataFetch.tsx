import { FC, useCallback, useState } from "react";
import CustomDatePicker from "../../../components/input/CustomDatePicker";
import dayjs, { Dayjs } from "dayjs";
import Button from "../../../components/input/Button";

const NSDataFetch: FC = () => {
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

  const handleSetDate = (newValue: Dayjs | null, name: string | null) => {
    if (!name) {
      return;
    }

    setDate((prevState) => ({
      ...prevState,
      [name]: newValue,
    }));
  };

  const handleFetchData = async () => {
    // const urlList = getNaturalOptionGasURL({
    //   startDate: date.startDate,
    //   endDate: date.endDate,
    // });
    // console.log(urlList[0]);
    // const data = getDataFromWebSite(urlList[0]);
  };

  return (
    <div>
      <div
        style={{
          marginTop: "10px",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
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
        </div>
        <Button name="Fetch Data" onClick={handleFetchData} />
      </div>
    </div>
  );
};

export default NSDataFetch;
