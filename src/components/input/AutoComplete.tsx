import React, { CSSProperties } from "react";
import TextField from "@mui/material/TextField";
import Autocomplete, {
  AutocompleteRenderInputParams,
} from "@mui/material/Autocomplete";
import FormControl from "@mui/material/FormControl";
import FormHelperText from "@mui/material/FormHelperText";
import "./AutoComplete.css";
import { SxProps } from "@mui/material";

interface AutoCompleteProps {
  name?: string;
  value?: { id: string; label: string } | null | any;
  label?: string;
  onChange?: (
    event: React.SyntheticEvent,
    option: { id?: string; label?: string } | null
  ) => void;

  error?: string | boolean;
  required?: boolean;
  onBlur?: () => void;
  fullWidth?: boolean;
  disabled?: boolean;
  onInputChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  inputValue?: string;
  resetKey?: string;
  options: {
    id: string;
    label?: string;
    name?: string;
    routingName?: string;
  }[];
  getOptionLabel?: (option: {
    name: string;
    id: string;
    label: string;
  }) => string;
  includeInputInList?: boolean;
  renderInput?: (params: AutocompleteRenderInputParams) => React.ReactNode;
  multiple?: boolean;
  freeSolo?: boolean;
  style?: CSSProperties;
  getCustomOption?: any;
  size?: any;
  className?: any;
  onKeyPress?: any;
  placeholder?: string;
  sx?: SxProps;
}

const AutoComplete: React.FC<AutoCompleteProps> = ({
  name,
  value,
  label,
  onChange,
  options,
  error,
  required,
  onBlur = () => {},
  fullWidth,
  disabled = false,
  onInputChange = () => {},
  resetKey,
  getCustomOption,
  // getOptionLabel = (option) => option.label,
  // getOptionLabel = (option) => (option.label ? option.label : option.name),
  includeInputInList = true,
  placeholder = "",
  sx,
  renderInput = (params) => (
    <TextField
      {...params}
      label={label}
      style={{ minWidth: "200px", ...style }}
      error={Boolean(error)}
      value={value}
      onChange={onInputChange}
      variant="outlined"
      required={required}
      size="small"
      placeholder={placeholder}
      sx={sx}
    />
  ),
  multiple,
  freeSolo,
  style,
  ...rest
}) => {
  const searchOption = React.useCallback(() => {
    const found = options.find((f) => f.id === value);

    return found ? found : null;
  }, [options, value]);
  const getOptionLabel = React.useCallback(
    (option: any) => {
      if (!option) return "";
      let label = "";

      if (getCustomOption) {
        const customOption = getCustomOption(option);
        if (customOption && typeof customOption.label === "string") {
          label = customOption.label;
        }
      }

      return typeof label === "string" && label !== ""
        ? label
        : option.label && typeof option.label === "string"
        ? option.label
        : option.name && typeof option.name === "string"
        ? option.name
        : typeof option === "string"
        ? option
        : "";
    },
    [getCustomOption]
  );

  return (
    <div key={resetKey}>
      <FormControl fullWidth={fullWidth} error={Boolean(error)}>
        <Autocomplete
          freeSolo={freeSolo}
          multiple={multiple}
          {...rest}
          options={Array.isArray(options) ? options : []}
          value={
            value ? (typeof value === "string" ? searchOption() : value) : null
          }
          isOptionEqualToValue={(option, value) =>
            option.id === value.id || option._id === value.id
          }
          onChange={(event, option) => {
            onChange?.(
              {
                target: {
                  name,
                  value:
                    option?.id ??
                    (event.target as HTMLInputElement).value ??
                    "",
                },
              } as unknown as React.ChangeEvent<HTMLInputElement>,
              option
            );
          }}
          getOptionLabel={getOptionLabel}
          onBlur={onBlur}
          includeInputInList={includeInputInList}
          fullWidth={Boolean(fullWidth)}
          disabled={disabled}
          renderInput={renderInput}
          // new code added if it effect old code need to remove
          renderOption={(props, option) => (
            <li {...props} key={option.id || option._id || option.path}>
              {getOptionLabel(option)}
            </li>
          )}
        />
        {error && <FormHelperText>{error}</FormHelperText>}
      </FormControl>
    </div>
  );
};

export default AutoComplete;
