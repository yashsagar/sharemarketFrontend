import moment from "moment-timezone";

export const convertToIST = (
  date: string | Date,
  formate: string = "DD/MM/YYYY hh:mm A",
  timeZone: string = "Asia/Kolkata",
) => {
  if (!date) return "";

  let formatedDate;

  if (date instanceof Date) {
    // ✅ Date → convert properly
    formatedDate = moment(date).tz(timeZone);
  } else {
    // ✅ String → assume UTC (recommended)
    formatedDate = moment.utc(date).tz(timeZone);
  }

  return formatedDate.format(formate);
};
