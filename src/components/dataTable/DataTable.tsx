import React, { FC, useState, MouseEvent, useMemo } from "react";
import {
  TableContainer,
  TableHead,
  Table,
  TableBody,
  TableRow,
  TableCell,
  TablePagination,
  TableSortLabel,
  Checkbox,
  Menu,
  FormControlLabel,
  Typography,
} from "@mui/material";
import { ColumnDef } from "../../types/commonType";
import TextInput from "../input/TextInput";
import DownloadDataInExcel from "../excel/DownloadDataInExcel";
import "./dataTable.css";
import StickyContainer from "../stickyContainer/StickyContainer";
import { StandardPagination } from "../../types/pagination";

interface Row {
  [key: string]: any;
}

interface CustomTableProps {
  columns?: ColumnDef[];
  rows: Row[];
  totalRows?: number;
  currentPage?: number;
  rowsPerPage?: number;
  onRowClick?: (row: Row) => void;
  onPageChange?: (newPage: number) => void;
  onRowsPerPageChange?: (newRowsPerPage: number) => void;
  sortColumn?: string;
  sortOrder?: "desc" | "asc";
  onSort?: (column: string, order: "desc" | "asc") => void;
  actionButton?: React.ReactNode;
  hiddenColumns?: { [key: string]: boolean } | [] | any;
  manageColumns?: (column: string, checked: boolean) => void;
  searchedVal?: string;
  setSearchedVal?: (value: string) => void;
  onSelected?: (id: string, checked: boolean) => void;
  downloadFileName?: string;
  removablePdfColumns?: string[];
  downloadData?: any;
  showDownload?: boolean;
  rowsPerPageOptions?: number[];
  showPagination?: boolean;
  footerContent?: boolean | React.ReactNode;
  getRowStyles?: (row: Row) => any;
  loadingCircleSize?: number | string;
  showSearch?: boolean;
  needSearchClearBtn?: boolean;
  offSetWidth?: {
    withSideBar?: number | null;
    withOutSideBar?: number | null;
    left?: number | null;
  } | null;
  isDownloadAllowed?: boolean;
  needStickyScroll?: boolean;
  customSelectAll?: () => Promise<
    { isSuccess: false } | { isSuccess: true; ids: string[] }
  >;
}

const initialPaginationValue: StandardPagination = {
  searchText: "",
  currentPage: 0,
  rowsPerPage: 10,
  sortColumn: "",
  sortOrder: "desc",
};

const DataTable: FC<CustomTableProps> = ({
  rows = [],
  columns = [],
  // onPageChange,
  // onRowsPerPageChange,
  // sortColumn,
  // sortOrder,
  // onSort,
  // totalRows = 0,
  // currentPage = 0,
  // rowsPerPage = 10,
  onRowClick,
  actionButton,
  hiddenColumns = [],
  manageColumns,
  searchedVal,
  setSearchedVal,
  onSelected,
  downloadFileName,
  removablePdfColumns = [],
  downloadData,
  showDownload = true,
  showPagination = true,
  footerContent = false,
  rowsPerPageOptions = [5, 10, 20, 50],
  getRowStyles = () => undefined,
  // loadingCircleSize = 30,
  showSearch = true,
  needSearchClearBtn = false,
  isDownloadAllowed = true,
  needStickyScroll = true,
  offSetWidth = null,
  // customSelectAll,
}) => {
  const [paginationInfo, setPaginationInfo] = useState(initialPaginationValue);

  const [hidddenMenuElement, setHidddenMenuElement] =
    useState<null | HTMLElement>(null);
  const [selectedRows, setSelectedRows] = useState<any>([]);

  const handleChangePage = (
    _event: React.MouseEvent<HTMLButtonElement> | null,
    newPage: number,
  ) => {
    // onPageChange?.(newPage);

    setPaginationInfo((prevState) => ({
      ...prevState,
      currentPage: newPage,
    }));
  };

  const handleSelectAll = (event: React.ChangeEvent<HTMLInputElement>) => {
    const isChecked = event.target.checked;

    const selectableRows = rows?.filter((row) => {
      const isRowDisabled = getRowStyles ? getRowStyles(row) : false;
      return !isRowDisabled;
    });
    if (isChecked) {
      setSelectedRows(selectableRows);
      const selectedIds: any = selectableRows?.map((row: any) => row.id);
      onSelected?.(selectedIds, isChecked);
    } else {
      setSelectedRows([]);
      const selectedIds: any = rows?.map((row: any) => row.id);
      onSelected?.(selectedIds, isChecked);
    }
  };

  const handleRowClick = (row: Row) => {
    if (onRowClick) {
      onRowClick(row);
    }
  };

  const handleRowCheckboxChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    rowData: Row,
  ) => {
    const isChecked = event.target.checked;
    if (isChecked) {
      setSelectedRows((prevSelected: any) => [...prevSelected, rowData]);
    } else {
      setSelectedRows((prevSelected: any[]) =>
        prevSelected.filter((row: { id: any }) => row.id !== rowData.id),
      );
    }
    onSelected?.(rowData.id, isChecked);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    // onRowsPerPageChange?.(newRowsPerPage);
    const newRowsPerPage = parseInt(event.target.value, 10);

    setPaginationInfo((prevState) => ({
      ...prevState,
      rowsPerPage: newRowsPerPage,
    }));
  };

  const handleSort = (sorlColumName: string) => {
    setPaginationInfo((prevState) => {
      const newSortOrder =
        prevState.sortColumn === sorlColumName && prevState.sortOrder === "desc"
          ? "asc"
          : "desc";

      return {
        ...prevState,
        sortColumn: sorlColumName,
        sortOrder: newSortOrder,
      };
    });
    // onSort?.(columnId, newSortOrder);
  };

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    setHidddenMenuElement(event.currentTarget);
  };

  const handleClose = () => {
    setHidddenMenuElement(null);
  };

  //getContent function
  const getContent = (column: any, row: any, rowIndex: number) => {
    // If column has content function
    if (column.content) {
      const value = column.getData ? column.getData(row, rowIndex) : null;
      return column.content(row, rowIndex, value);
    }
  };

  const slicesedRowData = useMemo(() => {
    const stratIndex = paginationInfo.currentPage * paginationInfo.rowsPerPage;
    const endIndex = stratIndex + paginationInfo.rowsPerPage;

    return rows.slice(stratIndex, endIndex);
  }, [paginationInfo.currentPage, paginationInfo.rowsPerPage, rows]);

  return (
    <div
      style={{
        marginTop: ".75rem",
        width: "100%",
      }}
    >
      <StickyContainer
        offSetWidth={offSetWidth}
        needStickyScroll={needStickyScroll}
      >
        <div
          style={{
            display: "flex",
            alignItems: "end",
            maxHeight: "35px",
            gap: ".5rem",
          }}
        >
          <div>
            {showSearch && (
              <TextInput
                name="Search"
                label="Search"
                value={searchedVal}
                onChange={(e) => setSearchedVal?.(e.target.value)}
                needInputClear={needSearchClearBtn}
              />
            )}
          </div>
          <div
            className="d-flex"
            style={{
              marginLeft: "auto",
              maxHeight: "35px",
            }}
          >
            {actionButton}
          </div>

          <div>
            {showDownload && (
              <DownloadDataInExcel
                columns={columns}
                data={rows || []}
                filename={downloadFileName}
                removableColumns={removablePdfColumns}
                hiddenColumns={hiddenColumns}
                downloadData={downloadData}
                isDownloadAllowed={isDownloadAllowed}
              />
            )}
          </div>
        </div>
      </StickyContainer>

      <div
        style={{
          position: "relative",
          marginRight: rows?.length === 0 ? "0px" : "18px",
        }}
      >
        <TableContainer sx={{ userSelect: "text" }}>
          <div style={{ marginTop: ".25rem" }}>
            <div className="flex-grow-1 bd-highlight">
              <Table className="mt-4">
                <TableHead className="border1">
                  {rows?.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={columns?.length}
                        align="center"
                        style={{
                          border: "1px solid #d0d0d0",
                          backgroundColor: "#f5f5f5", //Optional: to distinguish the "No data found" cell
                        }}
                      >
                        No Data Found
                      </TableCell>
                    </TableRow>
                  ) : (
                    <TableRow>
                      {columns
                        ?.filter(
                          (column: any) =>
                            !hiddenColumns[column.path] &&
                            column.dataKey !== "#",
                        )
                        .map((column) => (
                          <TableCell
                            key={column.path}
                            style={{
                              border: "none",
                              borderRight: "1px solid #e0e0e0",
                            }}
                          >
                            {column.header ? (
                              column.header()
                            ) : (
                              <Typography
                                variant="body1"
                                style={{
                                  fontWeight: "bold",
                                  fontSize: "12px",
                                  textAlign: "center",
                                }}
                              >
                                {column.path === "select" ? (
                                  <Checkbox
                                    checked={
                                      selectedRows.length === rows?.length
                                    }
                                    onChange={handleSelectAll}
                                  />
                                ) : column.path === "customSelect" &&
                                  column.customSelect ? (
                                  column.customSelect()
                                ) : (
                                  <TableSortLabel
                                    active={
                                      paginationInfo.sortColumn === column.path
                                    }
                                    direction={
                                      paginationInfo.sortColumn === column.path
                                        ? paginationInfo.sortOrder
                                        : "asc"
                                    }
                                    onClick={() => handleSort(column.path)}
                                    disabled={
                                      column.sortable === undefined
                                        ? false
                                        : !column.sortable
                                    }
                                  >
                                    {column.label}
                                  </TableSortLabel>
                                )}
                              </Typography>
                            )}
                          </TableCell>
                        ))}
                    </TableRow>
                  )}
                </TableHead>
                <TableBody>
                  {slicesedRowData.map((row, rowIndex) => (
                    <TableRow
                      key={row.id ?? rowIndex}
                      style={{
                        border: "1px solid #e0e0e0",
                        height: "28px",
                        cursor: onRowClick ? "pointer" : "auto",
                        backgroundColor: getRowStyles
                          ? getRowStyles(row)
                          : undefined,
                      }}
                      onClick={(event) => {
                        const target = event.target as HTMLElement;
                        if (target.id === "selectionRow") {
                          return;
                        }
                        handleRowClick(row);
                      }}
                    >
                      {columns
                        .filter((column) => !hiddenColumns[column.path])
                        .map((column) => (
                          <TableCell
                            key={column.path}
                            style={{
                              border: "none",
                              borderRight: "1px solid #e0e0e0",
                              ...column.columnStyle,
                              textAlign: "center",
                              fontSize: "12px",
                              opacity: getRowStyles(row) ? 0.5 : 1,
                            }}
                          >
                            {column.path === "select" ? (
                              <Checkbox
                                id="selectionRow"
                                sx={{ width: "100%", height: "100%" }}
                                checked={selectedRows.includes(row)}
                                onChange={(event) => {
                                  handleRowCheckboxChange(event, row);
                                }}
                                disableRipple
                              />
                            ) : column.content ? (
                              getContent(column, row, rowIndex)
                            ) : (
                              row[column.path]
                            )}
                          </TableCell>
                        ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <div
              className="tableColBtn"
              style={{
                fontSize: "13px",
                display: rows?.length === 0 ? "none" : "block",
                position: "absolute",
                top: 4,
                right: -18,
                zIndex: 1,
              }}
            >
              <span onClick={handleClick}>{"Columns"}</span>
            </div>

            {/* hidden cloumn select UI */}
            <Menu
              style={{ width: "200px" }}
              id="basic-menu"
              anchorEl={hidddenMenuElement}
              open={Boolean(hidddenMenuElement)}
              onClose={handleClose}
            >
              {columns?.map((column) => (
                <FormControlLabel
                  key={column.path}
                  control={
                    <Checkbox
                      style={{ margin: "10px" }}
                      checked={!hiddenColumns[column.path]}
                      onChange={(e) =>
                        manageColumns?.(column.path, e.target.checked)
                      }
                      name={column.path}
                    />
                  }
                  label={column.label}
                />
              ))}
            </Menu>
          </div>
        </TableContainer>
      </div>
      <StickyContainer
        offSetWidth={offSetWidth}
        needStickyScroll={needStickyScroll}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
            minWidth: "fit-content",
          }}
        >
          {!!footerContent && footerContent}
          {showPagination && (
            <div
              style={{
                display: "flex",
                width: "fit-content",
                marginLeft: "auto",
                alignItems: "center",
                height: "100%",
              }}
            >
              <TablePagination
                rowsPerPageOptions={rowsPerPageOptions}
                style={{ border: "none" }}
                count={rows.length || 0}
                rowsPerPage={paginationInfo.rowsPerPage}
                page={paginationInfo.currentPage}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
              />
            </div>
          )}
        </div>
      </StickyContainer>
    </div>
  );
};

export default DataTable;

// import React, { FC, useState, useEffect, MouseEvent } from "react";
// import {
//   TableContainer,
//   TableHead,
//   Table,
//   TableBody,
//   TableRow,
//   TableCell,
//   TablePagination,
//   TableSortLabel,
//   Checkbox,
//   Menu,
//   FormControlLabel,
//   Typography,
// } from "@mui/material";
// import * as XLSX from "xlsx";
// import { ColumnDef } from "../../types/commonType";
// import TextInput from "../input/TextInput";
// import "./dataTable.css";
// import { toast } from "react-toastify";
// import ExcelDownload from "../excel/ExcelDownload";

// interface Row {
//   [key: string]: any;
// }

// interface CustomTableProps {
//   columns?: ColumnDef[];
//   rows?: Row[];
//   totalRows?: number;
//   currentPage?: number;
//   rowsPerPage?: number;
//   onRowClick?: (row: Row) => void;
//   onPageChange?: (newPage: number) => void;
//   onRowsPerPageChange?: (newRowsPerPage: number) => void;
//   sortColumn?: string;
//   sortOrder?: "desc" | "asc";
//   onSort?: (column: string, order: "desc" | "asc") => void;
//   actionButton?: React.ReactNode;
//   hiddenColumns?: { [key: string]: boolean } | [] | any;
//   manageColumns?: (column: string, checked: boolean) => void;
//   searchedVal?: string;
//   setSearchedVal?: (value: string) => void;
//   onSelected?: (id: string, checked: boolean) => void;
//   downloadFileName?: string;
//   removablePdfColumns?: string[];
//   downloadData?: any;
//   showDownload?: boolean;
//   rowsPerPageOptions?: number[];
//   showPagination?: boolean;
//   footerContent?: boolean | React.ReactNode;
//   getRowStyles?: (row: Row) => any;
//   loadingCircleSize?: number | string;
//   showSearch?: boolean;
//   downloadType?: "default" | "excelOnly";
//   needSearchClearBtn?: boolean;
//   isDownloadAllowed?: boolean;
// }

// const DataTable: FC<CustomTableProps> = ({
//   rows,
//   columns = [],
//   totalRows = 0,
//   currentPage = 0,
//   rowsPerPage = 10,
//   onPageChange,
//   onRowsPerPageChange,
//   sortColumn,
//   sortOrder,
//   onSort,
//   onRowClick,
//   actionButton,
//   hiddenColumns = [],
//   manageColumns,
//   searchedVal,
//   setSearchedVal,
//   onSelected,
//   downloadFileName,
//   removablePdfColumns = [],
//   downloadData,
//   showDownload = true,
//   showPagination = true,
//   footerContent = false,
//   rowsPerPageOptions = [5, 10, 20, 50],
//   getRowStyles = () => undefined,
//   loadingCircleSize = 30,
//   showSearch = true,
//   downloadType = "default",
//   needSearchClearBtn = false,
//   isDownloadAllowed = true,
// }) => {
//   const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
//   const [selectedRows, setSelectedRows] = useState<any>([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [currentSortColumn, setCurrentSortColumn] = useState(sortColumn);
//   const [currentSortOrder, setCurrentSortOrder] = useState(sortOrder);

//   const handleChangePage = (_event: unknown, newPage: number) => {
//     onPageChange?.(newPage);
//   };

//   const handleSelectAll = (event: React.ChangeEvent<HTMLInputElement>) => {
//     const isChecked = event.target.checked;

//     const selectableRows = rows?.filter((row) => {
//       const isRowDisabled = getRowStyles ? getRowStyles(row) : false;
//       return !isRowDisabled;
//     });
//     if (isChecked) {
//       setSelectedRows(selectableRows);
//       const selectedIds: any = selectableRows?.map((row: any) => row.id);
//       onSelected?.(selectedIds, isChecked);
//     } else {
//       setSelectedRows([]);
//       const selectedIds: any = rows?.map((row: any) => row.id);
//       onSelected?.(selectedIds, isChecked);
//     }
//   };

//   const handleRowClick = (row: Row) => {
//     if (onRowClick) {
//       onRowClick(row);
//     }
//   };

//   const handleRowCheckboxChange = (
//     event: React.ChangeEvent<HTMLInputElement>,
//     rowData: Row,
//   ) => {
//     const isChecked = event.target.checked;
//     if (isChecked) {
//       setSelectedRows((prevSelected: any) => [...prevSelected, rowData]);
//     } else {
//       setSelectedRows((prevSelected: any[]) =>
//         prevSelected.filter((row: { id: any }) => row.id !== rowData.id),
//       );
//     }
//     onSelected?.(rowData.id, isChecked);
//   };

//   const handleChangeRowsPerPage = (
//     event: React.ChangeEvent<HTMLInputElement>,
//   ) => {
//     const newRowsPerPage = parseInt(event.target.value, 10);
//     onRowsPerPageChange?.(newRowsPerPage);
//   };

//   const downloadExcel = async (data: Row[]) => {
//     const excludedKeys = [
//       "id",
//       "updatedAt",
//       "isDeleted",
//       "_v",
//       "customSelect",
//       ...dontAddToDownload,
//     ];

//     // Filter visible columns based on conditions
//     const visibleColumns = columns?.filter(
//       (column) =>
//         !column.nonExportable &&
//         !excludedKeys.includes(column.path) &&
//         !hiddenColumns[column.path],
//     );

//     //conver object map

//     const modifyHeaderNameMap = new Map(Object.entries(modifyHeaderName));

//     const formattedData = data.map((rowData, index) => {
//       const formattedRowData: any = {};

//       visibleColumns.forEach((column: ColumnDef) => {
//         const key = column.path;
//         const heading =
//           modifyHeaderNameMap.get(key) || column.label || transformHeader(key);

//         if (heading === "#") {
//           formattedRowData[heading] = (index + 1).toString();
//         }
//         if (column.getData) {
//           formattedRowData[heading] = column.getData(rowData, index) ?? "-";
//         } else {
//           formattedRowData[heading] = rowData[key] ?? "-";
//         }
//       });

//       return formattedRowData;
//     });

//     const workSheet = XLSX.utils.json_to_sheet(formattedData);
//     const workBook = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(workBook, workSheet, "data");
//     XLSX.write(workBook, { bookType: "xlsx", type: "binary" });
//     XLSX.writeFile(workBook, `${downloadFileName}.xlsx`);
//   };

//   const transformHeader = (key: string) => {
//     return key
//       .replace(/([A-Z])/g, " $1")
//       .replace(/^./, (str) => str.toUpperCase());
//   };

//   const handleSort = (columnId: string) => {
//     const newSortOrder =
//       currentSortColumn === columnId && currentSortOrder === "desc"
//         ? "asc"
//         : "desc";

//     setCurrentSortColumn(columnId);
//     setCurrentSortOrder(newSortOrder);
//     onSort?.(columnId, newSortOrder);
//   };

//   useEffect(() => {
//     setSelectedRows([]);
//   }, [rows]);

//   const handleClick = (event: MouseEvent<HTMLElement>) => {
//     setAnchorEl(event.currentTarget);
//   };

//   const handleClose = () => {
//     setAnchorEl(null);
//   };

//   //getContent function
//   const getContent = (column: any, row: any, rowIndex: number) => {
//     // If column has content function
//     if (column.content) {
//       const value = column.getData ? column.getData(row, rowIndex) : null;

//       const content = column.content(value, row, rowIndex);
//       return content;

//       // return column.content(value, row, rowIndex);
//     }
//   };

//   return (
//     <div>
//       <div
//         style={{
//           display: "flex",
//           alignItems: "end",
//           maxHeight: "35px",
//           gap: ".5rem",
//           marginBottom: ".25rem",
//           marginTop: ".5rem",
//         }}
//       >
//         <div>
//           {showSearch && (
//             <TextInput
//               name="Search"
//               label="Search"
//               value={searchedVal}
//               onChange={(e) => setSearchedVal?.(e.target.value)}
//             />
//           )}
//         </div>
//         <div
//           className="d-flex"
//           style={{
//             marginLeft: "auto",
//             maxHeight: "35px",
//           }}
//         >
//           {actionButton}
//         </div>

//         <div>
//           {showDownload && (
//             <ExcelDownload
//               columns={columns}
//               data={rows || []}
//               filename={downloadFileName}
//               removableColumns={removablePdfColumns}
//               hiddenColumns={hiddenColumns}
//               downloadData={downloadData}
//               isDownloadAllowed={isDownloadAllowed}
//             />
//           )}
//         </div>
//       </div>

//       <div
//         style={{
//           position: "relative",
//           marginRight: rows?.length === 0 ? "0px" : "18px",
//         }}
//       >
//         <TableContainer sx={{ userSelect: "text" }}>
//           <div>
//             <div className="flex-grow-1 bd-highlight">
//               <Table className="mt-4">
//                 <TableHead className="border1">
//                   {rows?.length === 0 ? (
//                     <TableRow>
//                       <TableCell
//                         colSpan={columns?.length}
//                         align="center"
//                         style={{
//                           border: "1px solid #d0d0d0",
//                           backgroundColor: "#f5f5f5", // Optional: to distinguish the "No data found" cell
//                         }}
//                       >
//                         No Data Found
//                       </TableCell>
//                     </TableRow>
//                   ) : (
//                     <TableRow>
//                       {columns
//                         ?.filter(
//                           (column: any) =>
//                             !hiddenColumns[column.path] &&
//                             column.dataKey !== "#",
//                         )
//                         .map((column) => (
//                           <TableCell
//                             key={column.path}
//                             style={{
//                               border: "none",
//                               borderRight: "1px solid #e0e0e0",
//                             }}
//                           >
//                             {column.header ? (
//                               column.header()
//                             ) : (
//                               <Typography
//                                 variant="body1"
//                                 style={{
//                                   fontWeight: "bold",
//                                   fontSize: "12px",
//                                   textAlign: "center",
//                                 }}
//                               >
//                                 {column.path === "select" ? (
//                                   <Checkbox
//                                     checked={
//                                       selectedRows.length === rows?.length
//                                     }
//                                     onChange={handleSelectAll}
//                                   />
//                                 ) : column.path === "customSelect" &&
//                                   column.customSelect ? (
//                                   column.customSelect()
//                                 ) : (
//                                   <TableSortLabel
//                                     active={currentSortColumn === column.path}
//                                     direction={
//                                       currentSortColumn === column.path
//                                         ? currentSortOrder
//                                         : "asc"
//                                     }
//                                     onClick={() => handleSort(column.path)}
//                                     disabled={
//                                       column.sortable === undefined
//                                         ? false
//                                         : !column.sortable
//                                     }
//                                   >
//                                     {column.label}
//                                   </TableSortLabel>
//                                 )}
//                               </Typography>
//                             )}
//                           </TableCell>
//                         ))}
//                     </TableRow>
//                   )}
//                 </TableHead>
//                 <TableBody>
//                   {rows?.map((row, rowIndex) => (
//                     <TableRow
//                       key={row.id ?? rowIndex} // Adjust with your row identifier
//                       style={{
//                         border: "1px solid #e0e0e0",
//                         height: "28px",
//                         cursor: onRowClick ? "pointer" : "auto",
//                         backgroundColor: getRowStyles
//                           ? getRowStyles(row)
//                           : undefined,
//                       }}
//                       onClick={(event) => {
//                         const target = event.target as HTMLElement;
//                         if (target.id === "selectionRow") {
//                           return;
//                         }
//                         handleRowClick(row);
//                       }}
//                     >
//                       {columns
//                         .filter((column) => !hiddenColumns[column.path])
//                         .map((column) => (
//                           <TableCell
//                             key={column.path}
//                             style={{
//                               border: "none",
//                               borderRight: "1px solid #e0e0e0",
//                               ...column.columnStyle,
//                               textAlign: "center",
//                               fontSize: "12px",
//                               opacity: getRowStyles(row) ? 0.5 : 1,
//                             }}
//                           >
//                             {column.path === "select" ? (
//                               <Checkbox
//                                 id="selectionRow"
//                                 sx={{ width: "100%", height: "100%" }}
//                                 checked={selectedRows.includes(row)}
//                                 onChange={(event) => {
//                                   handleRowCheckboxChange(event, row);
//                                 }}
//                                 disableRipple
//                               />
//                             ) : column.content ? (
//                               getContent(column, row, rowIndex)
//                             ) : (
//                               row[column.path]
//                             )}
//                           </TableCell>
//                         ))}
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>
//             </div>

//             <div
//               className="tableColBtn"
//               style={{
//                 fontSize: "13px",
//                 display: rows?.length === 0 ? "none" : "block",
//                 position: "absolute",
//                 top: 0,
//                 right: -18,
//                 zIndex: 1,
//               }}
//             >
//               <span onClick={handleClick}>{"Columns"}</span>
//             </div>
//             <Menu
//               style={{ width: "200px" }}
//               id="basic-menu"
//               anchorEl={anchorEl}
//               open={Boolean(anchorEl)}
//               onClose={handleClose}
//             >
//               {columns?.map((column) => (
//                 <FormControlLabel
//                   key={column.path}
//                   control={
//                     <Checkbox
//                       style={{ margin: "10px" }}
//                       checked={!hiddenColumns[column.path]}
//                       onChange={(e) =>
//                         manageColumns?.(column.path, e.target.checked)
//                       }
//                       name={column.path}
//                     />
//                   }
//                   label={column.label}
//                 />
//               ))}
//             </Menu>
//           </div>
//         </TableContainer>
//       </div>

//       <div
//         style={{
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//           width: "100%",
//           // maxWidth: maxWidth,
//           // if you are using table is non sidebar pages
//           // use offset props of this component to adjust
//           // offSetWidth={{ withSideBar: 60, withOutSideBar: 60 }}
//         }}
//       >
//         {!!footerContent && footerContent}
//         <div
//           style={{
//             display: showPagination ? "flex" : "none",
//             width: "fit-content",
//             marginLeft: "auto",
//             alignItems: "center",
//             height: "100%",
//           }}
//         >
//           <TablePagination
//             component="div"
//             rowsPerPageOptions={rowsPerPageOptions}
//             style={{ border: "none" }}
//             count={totalRows}
//             rowsPerPage={rowsPerPage}
//             page={currentPage}
//             onPageChange={handleChangePage}
//             onRowsPerPageChange={handleChangeRowsPerPage}
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default DataTable;
