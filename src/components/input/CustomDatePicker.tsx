import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { SxProps } from "@mui/material";
import { Dayjs } from "dayjs";

type Props = {
  label?: string;
  value: Dayjs | null;
  name?: string | null;
  onChange: (value: Dayjs | null, name: string | null) => void;
  format?: string;
  fullWidth?: boolean;
  error?: string;
  sx?: SxProps;
  minDate?: Dayjs;
  maxDate?: Dayjs;
};

const CustomDatePicker = ({
  label,
  value,
  name = null,
  onChange,
  format = "DD-MM-YYYY",
  fullWidth = false,
  error,
  minDate,
  maxDate,
  sx = {},
}: Props) => {
  return (
    <DatePicker
      label={label}
      value={value}
      onChange={(newValue) => onChange(newValue, name)}
      format={format}
      minDate={minDate}
      maxDate={maxDate}
      slotProps={{
        textField: {
          error: !!error,
          helperText: error,
          fullWidth,
          size: "small",
          sx: {
            width: fullWidth ? "100%" : "200px",
            "& .MuiOutlinedInput-root": {
              height: "38px",
            },
            ...sx,
          },
        },
      }}
    />
  );
};

export default CustomDatePicker;
