export type StandardPagination = {
  searchText: string;
  currentPage: number;
  rowsPerPage: number;
  sortColumn: string;
  sortOrder: "asc" | "desc";
};
