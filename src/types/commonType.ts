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
