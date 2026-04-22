import React, {
  ForwardedRef,
  forwardRef,
  ChangeEvent,
  KeyboardEvent,
  CSSProperties,
  RefObject,
} from "react";
import TextField, { TextFieldProps } from "@mui/material/TextField";

type Props = {
  name?: string;
  label?: string;
  error?: string | boolean | undefined;
  type?: string;
  hintText?: string;
  onKeyPress?: (event: KeyboardEvent<HTMLInputElement>) => void;
  required?: boolean;
  fullWidth?: boolean;
  onBlur?: () => void;
  disabled?: boolean;
  inputAdornment?: React.ReactNode; // Define inputAdornment prop
  className?: string;
  value?: string | number | any;
  endAdornment?: React.ReactNode;
  onInput?: (event: ChangeEvent<HTMLInputElement>) => void;
  multiline?: boolean;
  rows?: number;
  style?: CSSProperties;
  maxLength?: number;
  id?: any;
  placeholder?: any;
  inputRef?: any;
  helperText?: any;
  readOnly?: any;
  ref?: RefObject<HTMLInputElement>;
  isLoading?: any;
  needInputClear?: boolean;
} & TextFieldProps;

const TextInput = forwardRef(
  (props: Props, ref: ForwardedRef<HTMLInputElement | HTMLTextAreaElement>) => {
    const {
      name,
      label,
      error,
      type = "text",
      onKeyPress = () => {},
      required,
      fullWidth,
      onBlur = () => {},
      disabled,
      className,
      value,
      onChange,
      onInput,
      style,
      multiline,
      ...rest
    } = props;

    return (
      <TextField
        {...rest}
        className={className}
        style={{ minWidth: "200px", ...style }}
        label={label}
        size="small"
        multiline={multiline}
        name={name}
        fullWidth={fullWidth}
        onKeyDown={onKeyPress}
        disabled={Boolean(disabled)}
        onBlur={onBlur}
        type={type}
        error={Boolean(error)}
        required={required}
        onInput={onInput}
        helperText={typeof error === "string" ? error : rest.helperText}
        inputRef={ref}
        autoComplete="off"
        value={value}
        onChange={onChange}
      />
    );
  },
);

export default TextInput;
