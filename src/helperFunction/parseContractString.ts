export type ContractType = "OPTSTK" | "OPTIDX" | "FUTSTK" | "FUTIDX";

type OptionType = "CE" | "PE";

type ParsedOptionContract = {
  contractType: "OPTSTK" | "OPTIDX";
  symbol: string;
  expiryDate: string;
  optionType: OptionType;
  strikePrice: number;
};

type ParsedFutureContract = {
  contractType: "FUTSTK" | "FUTIDX";
  symbol: string;
  expiryDate: string;
};

// type ParsedContract = ParsedOptionContract | ParsedFutureContract;

export const parseOptionContractString = (
  contract: string,
): ParsedOptionContract | null => {
  // Option
  const optionMatch = contract.match(
    /^(OPTSTK|OPTIDX)(.+?)(\d{2}-[A-Z]{3}-\d{4})(CE|PE)([\d.]+)$/,
  );

  if (optionMatch) {
    const [, contractType, symbol, expiryDate, optionType, strikePrice] =
      optionMatch;

    return {
      contractType: contractType as "OPTSTK" | "OPTIDX",
      symbol,
      expiryDate,
      optionType: optionType as OptionType,
      strikePrice: Number(strikePrice),
    };
  }

  return null;
};

export const parseFutureContractString = (
  contract: string,
): ParsedFutureContract | null => {
  // Future
  const futureMatch = contract.match(
    /^(FUTSTK|FUTIDX)(.+?)(\d{2}-[A-Z]{3}-\d{4})$/,
  );

  if (futureMatch) {
    const [, contractType, symbol, expiryDate] = futureMatch;

    return {
      contractType: contractType as "FUTSTK" | "FUTIDX",
      symbol,
      expiryDate,
    };
  }

  return null;
};

// export const parseContractString = (
//   contract: string,
// ): ParsedContract | null => {
//   // Option
//   const optionMatch = contract.match(
//     /^(OPTSTK|OPTIDX)(.+?)(\d{2}-[A-Z]{3}-\d{4})(CE|PE)([\d.]+)$/,
//   );

//   if (optionMatch) {
//     const [, contractType, symbol, expiryDate, optionType, strikePrice] =
//       optionMatch;

//     return {
//       contractType: contractType as "OPTSTK" | "OPTIDX",
//       symbol,
//       expiryDate,
//       optionType: optionType as OptionType,
//       strikePrice: Number(strikePrice),
//     };
//   }

//   // Future
//   const futureMatch = contract.match(
//     /^(FUTSTK|FUTIDX)(.+?)(\d{2}-[A-Z]{3}-\d{4})$/,
//   );

//   if (futureMatch) {
//     const [, contractType, symbol, expiryDate] = futureMatch;

//     return {
//       contractType: contractType as "FUTSTK" | "FUTIDX",
//       symbol,
//       expiryDate,
//     };
//   }

//   return null;
// };
