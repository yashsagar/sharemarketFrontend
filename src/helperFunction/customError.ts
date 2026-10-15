// this is custom error create by yashwanth sagar j to use in services block
// this is class you can invoke with new key word
// new ErrorCustom() ==> with out any argument
// new ErrorCustom("test") ==> message argument
// new ErrorCustom("test", { type: "test type" }) ==> message + custom state argument

export type CustomErrorType = {
  statusCode?: number;
  name: string;
  type: string;
  payload: any;
  isCustom: boolean;
  message: string;
};

type CustomErrors = {
  statusCode?: number;
  name?: string;
  type?: string;
  payload?: any;
  isCustom?: boolean;
};

// my custom error with default value
export class ErrorCustom extends Error {
  statusCode: number;
  type: string;
  payload: any;
  isCustom?: boolean;

  constructor(
    message = "something went wrong",
    {
      statusCode = 400,
      name = "customError",
      type = "",
      payload = {},
      isCustom = true,
    }: CustomErrors = {},
  ) {
    super(message);
    this.name = name;
    this.statusCode = statusCode;
    this.type = type;
    this.payload = payload;
    this.isCustom = isCustom;
  }

  toJSON() {
    return {
      name: this.name,
      message: this.message,
      statusCode: this.statusCode,
      type: this.type,
      payload: this.payload,
      isCustom: this.isCustom,
    };
  }
}

export function isCustomError(error: unknown): error is ErrorCustom {
  return error instanceof ErrorCustom;
}
