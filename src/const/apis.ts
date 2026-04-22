import { toast } from "react-toastify";

const BASE_URL = "127.0.0.1";
const PORT = "8080";
const BASE_PARAMS = "api";
export const apis = {
  getDataFromNse: "/getDataFromNSE",
  baseVix: "/oneTimeSeeding/vix",
  oneTimeSeeding: {
    vix: {
      base: "/oneTimeSeeding/vix",
    },
  },
} as const;

export const getApi = (path: string) => {
  if (!path) {
    toast.error("Invalid URI");
    return null;
  }

  return `http://${BASE_URL}:${PORT}/${BASE_PARAMS}${path}`;
};
