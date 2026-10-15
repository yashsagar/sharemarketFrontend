import { useMemo } from "react";
import { isJsObject } from "../helperFunction/isJsObject";

type Column = {
  label: string;
  isDateColumn?: boolean;
  isImageColumn?: boolean;
  nonExportable?: boolean;
};

type HiddenColumns = string[] | Record<string, boolean>;

type UseColumnInfoMapProps = {
  columns: Column[];
  hiddenColumns?: HiddenColumns;
  removableColumns?: string[];
  addDefaultRemovableCol?: boolean;
};

export function useColumnInfoMap({
  columns,
  hiddenColumns,
  removableColumns,
  addDefaultRemovableCol = true,
}: UseColumnInfoMapProps) {
  return useMemo(() => {
    const columnsNotAddedToDownload = new Set<string>();
    const imageColumns = new Set<string>();
    const dateColumns = new Set<string>();

    if (Array.isArray(hiddenColumns) && hiddenColumns.length > 0) {
      for (const name of hiddenColumns) {
        columnsNotAddedToDownload.add(name);
      }
    } else if (isJsObject(hiddenColumns)) {
      Object.keys(hiddenColumns).forEach((columnName) => {
        if (hiddenColumns[columnName]) {
          columnsNotAddedToDownload.add(columnName);
        }
      });
    }

    if (Array.isArray(removableColumns) && removableColumns.length > 0) {
      for (const name of removableColumns) {
        columnsNotAddedToDownload.add(name);
      }
    }

    if (addDefaultRemovableCol) {
      columnsNotAddedToDownload.add("select");
      columnsNotAddedToDownload.add("_id");
      columnsNotAddedToDownload.add("action");
      columnsNotAddedToDownload.add("Actions");
      columnsNotAddedToDownload.add("id");
    }

    for (const column of columns) {
      if (column.isDateColumn) {
        dateColumns.add(column.label);
      }

      if (column.isImageColumn) {
        imageColumns.add(column.label);
      }
      if (column.nonExportable) {
        columnsNotAddedToDownload.add(column.label);
      }
    }

    return {
      columnsNotAddedToDownload,
      imageColumns,
      dateColumns,
    };
  }, [columns, hiddenColumns, removableColumns, addDefaultRemovableCol]);
}
