import moment from "moment";

export const parseDateString = ({
  dateString,
  timeDataFormate = null,
}: {
  dateString: string;
  timeDataFormate?: null | { dateFormat: string; timeFormat: string };
}) => {
  return moment
    .tz(dateString, "Asia/Kolkata")
    .format(
      (timeDataFormate?.dateFormat
        ? timeDataFormate?.dateFormat
        : "DD/MM/YYYY") +
        " " +
        (timeDataFormate?.timeFormat ? timeDataFormate?.timeFormat : "HH:mm a")
    );
};
