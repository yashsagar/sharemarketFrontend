import ExcelJS, { Worksheet } from "exceljs";
import { getFileExtend } from "./getFileExtendFromBlob";
import { parseDateString } from "./parseDateString";
import { ErrorCustom } from "./customError";

// helper function starts

const DEFAULT_COLUMN_WIDTH = 8.43;
const PIXELS_PER_WIDTH_UNIT = 7;

export const getColumnIndexFromPixels = (
  worksheet: Worksheet,
  pixelSize: number,
): number => {
  let remainingPixels = pixelSize;
  let columnIndex = 0;

  while (remainingPixels >= 0) {
    const width =
      worksheet.getColumn(columnIndex + 1).width ?? DEFAULT_COLUMN_WIDTH;

    const columnPixels = width * PIXELS_PER_WIDTH_UNIT;

    if (remainingPixels <= columnPixels) {
      // return columnIndex + remainingPixels / columnPixels;
      return columnIndex + 1;
    }

    remainingPixels -= columnPixels;
    columnIndex++;
  }

  return Math.round((pixelSize / PIXELS_PER_WIDTH_UNIT) * 100) / 100;
};

export const getExcelColumnLetter = (index: number): string => {
  let column = "";
  let n = index;

  while (n >= 0) {
    column = String.fromCodePoint((n % 26) + 65) + column;
    n = Math.floor(n / 26) - 1;
  }

  return column;
};

// helper function ends

// main function start
type VisibleColumns = {
  excelColumnIndex: number;
  excelColumnLetter: string;
  path?: string | undefined;
  label: string;
  getData?: ((row: any, rowIndex?: number | undefined) => any) | undefined;
  content?:
    | ((rowData: any, index: number, getData: any) => React.JSX.Element)
    | undefined;
  getImage?: (
    row: any,
    rowIndex?: number,
  ) => Promise<File | Blob | null> | null;
  nonExportable?: boolean;
  isDateColumn?: boolean;
  isImageColumn?: boolean;
}[];

interface DownloadExcelProps {
  data: Record<string, any>[];
  visibleColumns: VisibleColumns;
  downloadData?: (() => Promise<any> | Record<string, any>[] | null) | null;
  getImageForDownload?: () =>
    | { image: Promise<Blob | null>; name: string }[]
    | null;
  additionalDownloadInfo?: string | null;
  imageColumns?: Set<string> | null;
}

// don't modify this function for individual page this same function will be used on all table
export const excelDownloadHelperFn = async ({
  data,
  visibleColumns,
  downloadData = null,
  getImageForDownload,
  additionalDownloadInfo = null,
  imageColumns = null,
}: DownloadExcelProps) => {
  let pagedData = data;

  if (typeof downloadData === "function") {
    const data = await downloadData();
    if (!data) {
      throw new ErrorCustom("Download failed, please try again");
    } else if (Array.isArray(data) && data.length <= 0) {
      throw new ErrorCustom("Empty Data,No Entry for Excel", {
        type: "noToastMessage",
      });
    } else if (Array.isArray(data) && data.length > 0) {
      pagedData = data;
    }
  } else if (Array.isArray(downloadData)) {
    pagedData = downloadData;
  }

  if (Array.isArray(pagedData) && pagedData.length <= 0) {
    throw new ErrorCustom("Empty Data,No Entry for Excel", {
      type: "noToastMessage",
    });
    // since not data for excel stop the execution
  }

  const localImageColumns =
    imageColumns ??
    visibleColumns.reduce<Set<string>>((acc, columns) => {
      if (columns.isImageColumn) {
        acc.add(columns.label);
      }
      return acc;
    }, new Set());

  const productPageImageList: {
    columnIndex: number;
    rowIndex: number;
    image: Promise<Blob | File | null>;
    imageName: string;
  }[] = [];

  if (additionalDownloadInfo && getImageForDownload) {
    const images = getImageForDownload();

    if (
      images &&
      Array.isArray(images) &&
      images.length > 0 &&
      additionalDownloadInfo === "ProductPageDownload"
    ) {
      images.forEach((imageInfo, index) => {
        productPageImageList.push({
          columnIndex: index,
          rowIndex: 0,
          image: imageInfo.image,
          imageName: imageInfo.name,
        });
      });
    }
  }

  const imageArray: {
    columnIndex: number;
    rowIndex: number;
    image: Promise<Blob | File | null>;
  }[] = [];

  const newData = (pagedData.length ? pagedData : [{}]).map(
    (item, rowIndex) => {
      const newRow: Record<string, any> = {};

      for (const visibleColumn of visibleColumns) {
        let value: any = "";
        // don't modify this function for individual page, this same function will be used on all table,
        // use column fields "getData" and "content" to control custom field logic
        // Serial number
        if (visibleColumn.label === "#") {
          value = (rowIndex + 1).toString();
        } else if (visibleColumn.isDateColumn) {
          if (visibleColumn.path) {
            const dateString = item[visibleColumn.path];
            if (dateString) {
              value = parseDateString({ dateString: dateString });
            }
          }
        } else if (visibleColumn.isImageColumn) {
          if (visibleColumn.getImage) {
            const image = visibleColumn.getImage(item, rowIndex);
            if (image) {
              imageArray.push({
                columnIndex: visibleColumn.excelColumnIndex,
                rowIndex: rowIndex + 1,
                image,
              });
              value = "image";
            }
          }
        } else if (visibleColumn.getData) {
          value = visibleColumn.getData(item, rowIndex);
        }
        //  Default use path value
        else if (visibleColumn.path) {
          value = item[visibleColumn.path] ?? "";
        }

        newRow[visibleColumn.label] = value;
      }

      return newRow;
    },
  );

  const workbook = new ExcelJS.Workbook();

  const worksheet = workbook.addWorksheet("Data");

  worksheet.columns = visibleColumns.map((column) => ({
    header: column.label,
    key: column.label,
    width: column.label === "#" ? 5 : 15,
  }));

  if (additionalDownloadInfo === "ProductPageDownload") {
    worksheet.views = [
      {
        showGridLines: false,
      },
    ];
    worksheet.spliceRows(1, 0, [], []);
    worksheet.getRow(1).height = 130;

    const row = worksheet.getRow(2);

    row.alignment = {
      vertical: "top",
    };
    row.height = -30;
  }

  newData.forEach((row) => {
    const rowObject = worksheet.addRow(row);

    if (additionalDownloadInfo === "ProductPageDownload") {
      const headerRow = worksheet.getRow(3);

      headerRow.eachCell((cell) => {
        cell.font = { bold: true };
        cell.border = {
          top: { style: "thin", color: { argb: "FFE0E0E0" } },
          left: { style: "thin", color: { argb: "FFE0E0E0" } },
          bottom: { style: "thin", color: { argb: "FFE0E0E0" } },
          right: { style: "thin", color: { argb: "FFE0E0E0" } },
        };
      });

      rowObject.eachCell((cell) => {
        cell.border = {
          top: { style: "thin", color: { argb: "FFE0E0E0" } },
          left: { style: "thin", color: { argb: "FFE0E0E0" } },
          bottom: { style: "thin", color: { argb: "FFE0E0E0" } },
          right: { style: "thin", color: { argb: "FFE0E0E0" } },
        };
      });
    }

    if (
      localImageColumns.size > 0 &&
      [...localImageColumns].some((imageColumn) => row[imageColumn])
    ) {
      rowObject.height = 90;
    }
  });

  if (imageArray.length > 0) {
    for (const imageInfo of imageArray) {
      const image = await imageInfo.image;

      if (image) {
        const buffer = await image.arrayBuffer();
        const fileExtend = getFileExtend(image);

        if (buffer && fileExtend) {
          const imageId = workbook.addImage({
            buffer,
            extension: fileExtend,
          });

          worksheet.addImage(imageId, {
            tl: {
              col: imageInfo.columnIndex,
              row: imageInfo.rowIndex,
            },
            ext: {
              width: 80,
              height: 78,
            },
            editAs: "absolute",
          });
        }
      }
    }
  }

  if (productPageImageList.length > 0) {
    for (const [index, imageInfo] of productPageImageList.entries()) {
      const image = await imageInfo.image;
      const columnIndex = getColumnIndexFromPixels(worksheet, index * 300);

      if (image) {
        const buffer = await image.arrayBuffer();
        const fileExtend = getFileExtend(image);

        if (buffer && fileExtend) {
          const imageId = workbook.addImage({
            buffer,
            extension: fileExtend,
          });

          worksheet.addImage(imageId, {
            tl: {
              col: columnIndex,
              row: imageInfo.rowIndex,
            },
            ext: {
              width: 250,
              height: 170,
            },
            editAs: "absolute",
          });
        }

        worksheet.getCell(2, columnIndex + 1).value = imageInfo.imageName;
      }
    }
  }

  const buffer = await workbook.xlsx.writeBuffer();

  return new Blob([buffer]);
};

// main function ends
