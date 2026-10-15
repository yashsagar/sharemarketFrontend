export const getNumber = (value: number | string): number | null => {
  const numberValue = Number(value);

  return Number.isNaN(numberValue) ? null : numberValue;
};
