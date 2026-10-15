import axios from "axios";
import { apis, getApi } from "../const/apis";
import { toast } from "react-toastify";

export const getDataFromWebSite = async (fetchUrl: string) => {
  if (!fetchUrl) {
    toast.error("Invalid give URL");
    return;
  }

  const backEndUrl = getApi(apis.getDataFromNse) as string;

  return await axios<any>({
    url: backEndUrl,
    method: "POST",
    data: { url: fetchUrl },
  });
};
