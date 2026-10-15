import dayjs, { Dayjs } from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

dayjs.extend(utc);
dayjs.extend(timezone);

type InputDate = {
  startDate: Dayjs | Date | string;
  endDate: Dayjs | Date | string;
};

// const monthMap = [
//   ["Jan", "JAN"], //0
//   ["Feb", "FEB"], //1
//   ["Mar", "MAR"], //2
//   ["Apr", "APR"], //3
//   ["May", "MAY"], //4
//   ["Jun", "JUN"], //5
//   ["Jul", "JUL"], //6
//   ["Aug", "AUG"], //7
//   ["Sep", "SEP"], //8
//   ["Oct", "OCT"], //9
//   ["Nov", "NOV"], //10
//   ["Dec", "DEC"], //11
// ] as const;
// export type MonthString = (typeof monthMap)[number][number];

const monthMapObject: Record<number, string[]> = {
  0: ["Jan", "JAN"],
  1: ["Feb", "FEB"],
  2: ["Mar", "MAR"],
  3: ["Apr", "APR"],
  4: ["May", "MAY"],
  5: ["Jun", "JUN"],
  6: ["Jul", "JUL"],
  7: ["Aug", "AUG"],
  8: ["Sep", "SEP"],
  9: ["Oct", "OCT"],
  10: ["Nov", "NOV"],
  11: ["Dec", "DEC"],
};

const getMonthNumber = (dateString: string): number | null => {
  for (const [key, monthstringArray] of Object.entries(monthMapObject)) {
    if (monthstringArray.includes(dateString)) {
      return Number(key);
    }
  }

  return null;
};

type InputType =
  | "YYYYDDMM"
  | "YYYY-DD-MM"
  | "YYYY/DD/MM"
  | "DD-MM-YYYY"
  | "DD-Mmm-YYYY"
  | "dayjs"
  | "DD-MMM-YYYY"
  | "DDMMYY";

export function formatDate(options: {
  date: Date | string;
  inputType?: InputType;
  outPutType?: "YYYYDDMM";
}): string | null;

export function formatDate(options: {
  date: Date | string;
  inputType?: InputType;
  outPutType?: "dateObject";
}): Date | null;

export function formatDate({
  date,
  inputType = "DD-MM-YYYY",
  outPutType = "YYYYDDMM",
}: {
  date: Date | string;
  inputType?: InputType;
  outPutType?: "YYYYDDMM" | "dateObject";
}) {
  let dateObject: null | Date = typeof date === "string" ? null : date;

  if (!dateObject) {
    switch (inputType) {
      case "DD-MM-YYYY": {
        const [day, month, year] = (date as string).split("-");

        dateObject = new Date(Number(year), Number(month) - 1, Number(day));
        break;
      }
      case "DD-MMM-YYYY":
      case "DD-Mmm-YYYY": {
        const [day, month, year] = (date as string).split("-");

        const monthNumber = getMonthNumber(month);
        if (monthNumber) {
          dateObject = new Date(Number(year), monthNumber, Number(day));
        } else {
          // if month string is not match this block will trigger
          return null;
        }

        break;
      }
      case "DDMMYY": {
        const day = (date as string).slice(0, 2);
        const month = (date as string).slice(2, 4);
        const year = (date as string).slice(4, 6);

        dateObject = new Date(
          Number(`20${year}`),
          Number(month) - 1,
          Number(day),
        );

        break;
      }
      default:
        dateObject = new Date(date);
    }
  }

  switch (outPutType) {
    case "dateObject": {
      return dateObject;
    }

    default: {
      //YYYYDDMM
      return (
        dateObject.getFullYear().toString() +
        String(dateObject.getMonth() + 1).padStart(2, "0") +
        String(dateObject.getDate()).padStart(2, "0")
      );
    }
  }
}

export const convertToIST = (
  date: string | Date,
  format: string = "DD/MM/YYYY hh:mm A",
  timeZone: string = "Asia/Kolkata",
): string => {
  if (!date) return "";

  let formattedDate;

  if (date instanceof Date) {
    // ✅ Date object
    formattedDate = dayjs(date).tz(timeZone);
  } else {
    // ✅ UTC string
    formattedDate = dayjs.utc(date).tz(timeZone);
  }

  return formattedDate.format(format);
};

export const getDateList = ({ startDate, endDate }: InputDate): string[] => {
  const dates: string[] = [];

  let currentDate = dayjs(startDate);
  const lastDate = dayjs(endDate);

  while (
    currentDate.isBefore(lastDate) ||
    currentDate.isSame(lastDate, "day")
  ) {
    dates.push(currentDate.format("YYYYMMDD"));

    currentDate = currentDate.add(1, "day");
  }

  return dates;
};

export const getStringDate = (date: Date): string => {
  return (
    date.getFullYear().toString() +
    String(date.getMonth() + 1).padStart(2, "0") +
    String(date.getDate()).padStart(2, "0")
  );
};
