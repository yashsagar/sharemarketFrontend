import axios from "axios";

type CustomErrorResponse = {
  name: "customError";
  message: string;
  statusCode?: number;
  type?: string;
  payload?: any;
};

export type NormalizedError<PayloadType = any> = {
  name: string;
  message: string;
  statusCode: number;
  type: string;
  payload: PayloadType | null;
  isCustom: boolean;
};

// export type NormalizedError<
//   K extends Record<string, any> | undefined = undefined,
//   T extends K extends Record<string, any> ? keyof K : string =
//     K extends Record<string, any> ? keyof K : string
// > = {}

export const isNormalizedError = <PayloadType>(
  err: unknown,
): err is NormalizedError<PayloadType> => {
  return (
    typeof err === "object" &&
    err !== null &&
    "message" in err &&
    "statusCode" in err &&
    "isCustom" in err
  );
};

export function parseError<PayloadType>(
  err: unknown,
): NormalizedError<PayloadType> {
  // 0️⃣ Already normalized → return as-is
  if (isNormalizedError<PayloadType>(err)) {
    return err;
  }

  // 1️⃣ Axios error
  if (axios.isAxiosError<CustomErrorResponse>(err)) {
    const data = err.response?.data;

    // Custom backend error
    if (
      data &&
      typeof data === "object" &&
      data.name === "customError" &&
      typeof data.message === "string"
    ) {
      return {
        name: "customError",
        message: data.message,
        statusCode: data.statusCode ?? err.response?.status ?? 400,
        type: data.type ?? "",
        payload: data.payload,
        isCustom: true,
      };
    }

    // Generic Axios error
    return {
      name: "AxiosError",
      message: err.message,
      statusCode: err.response?.status ?? 500,
      type: "Axios",
      payload: null,
      isCustom: false,
    };
  }

  // 2️⃣ Standard JS Error
  if (err instanceof Error) {
    return {
      name: err.name,
      message: err.message,
      statusCode: 500,
      type: "Generic",
      payload: null,
      isCustom: false,
    };
  }

  // 3️⃣ Unknown value
  return {
    name: "UnknownError",
    message: "Something went wrong, Request failed",
    statusCode: 500,
    type: "Generic",
    payload: null,
    isCustom: false,
  };
}
