import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  SxProps,
  SelectChangeEvent,
} from "@mui/material";

type OptionType<T> = {
  label: string;
  value: T;
  isDisabled?: boolean;
};

type Props<T> = {
  label?: string;
  value: T | null;
  options: OptionType<T>[];
  onChange: (value: T | null) => void;
  fullWidth?: boolean;
  error?: string;
  sx?: SxProps;
};

const DropDown = <OnchangeValueType extends string = string>({
  label,
  value,
  options = [],
  onChange,
  fullWidth = false,
  error,
  sx = {},
}: Props<OnchangeValueType>) => {
  const handledOptionchnage = (event: SelectChangeEvent<string>) => {
    const value = event.target.value;

    if (value === "") {
      onChange(null);
    } else {
      onChange(value as OnchangeValueType);
    }
  };

  const labelId = label ? `${label}-label` : undefined;

  return (
    <FormControl
      error={!!error}
      sx={{
        maxHeight: "38px",
        minHeight: "38px",
        width: fullWidth ? "inherit" : "200px",
        ...sx,
      }}
    >
      {label && <InputLabel id={labelId}>{label}</InputLabel>}

      <Select
        value={value ?? ""}
        label={label}
        displayEmpty
        onChange={handledOptionchnage}
        sx={{
          height: "100%",
          width: "100%",
        }}
      >
        {/* Placeholder */}
        <MenuItem value="">&nbsp;</MenuItem>

        {/* Options */}
        {options.map((opt) => (
          <MenuItem
            key={String(opt.value)}
            value={opt.value}
            disabled={opt.isDisabled} // ✅ important
          >
            {opt.label}
          </MenuItem>
        ))}
      </Select>

      {error && <FormHelperText>{error}</FormHelperText>}
    </FormControl>
  );
};

export default DropDown;
