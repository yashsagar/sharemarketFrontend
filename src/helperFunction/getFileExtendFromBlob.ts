export const getFileExtend = (
  file: Blob | File
): "png" | "jpeg" | "gif" | null => {
  switch (file.type) {
    case "image/png":
      return "png";
    case "image/jpeg":
      return "jpeg";
    case "image/gif":
      return "gif";
    default:
      return null;
  }
};
