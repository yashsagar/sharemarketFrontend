import axios from "axios";
import { apis, getApi } from "../../const/apis";
import { parseError } from "../../helperFunction/parseError";
import { OptionDataType } from "../../types/shareMarket/dailyOptionDataUpdate";

export const dailyOptionDataUpdate = async (payload: OptionDataType[]) => {
  try {
    const resonse = await axios.post(
      getApi(apis.shareMarket.dailyOptionDataUpdate),
      payload,
    );

    return { isSuccess: true, data: resonse.data };
  } catch (error) {
    const parsedError = parseError(error);
    return { isSuccess: true, error: parsedError };
  }
};
