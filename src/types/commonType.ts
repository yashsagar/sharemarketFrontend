import { NormalizedError } from "../helperFunction/parseError";

export type ColumnDef = {
  path: string;
  id?: string;
  label: string;
  nonExportable?: boolean;
  columnStyle?: React.CSSProperties;
  content?: (
    getDataReturnValue: any,
    rowData: any,
    index: number,
  ) => React.ReactNode;
  header?: () => React.ReactNode;
  getData?: (row: any, rowIndex?: number) => any;
  customSelect?: () => React.ReactNode;
  actionButton?: React.ReactNode;
  width?: string;
  sortable?: boolean;
};

export interface PrinterData {
  ipAddress: string;
  port: number | string;
  name?: string;
}

export type SuccessResult<T> = {
  isSuccess: true;
  data: T;
};

export type ErrorResult<E = any> = {
  isSuccess: false;
  error: NormalizedError<E>;
};

export type CustomAxiosReturn<
  SuccessPayLoad = unknown,
  ErrorPayLoad = any,
> = Promise<SuccessResult<SuccessPayLoad> | ErrorResult<ErrorPayLoad>>;

export type AutoCompleteChangeEvent = {
  target: {
    name?: string;
    value: any;
  };
};
