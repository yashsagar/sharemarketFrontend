export const isJsObject = (
  value: Record<string, boolean> | string[] | undefined
): value is Record<string, boolean> => {
  return value !== undefined && !Array.isArray(value);
};
