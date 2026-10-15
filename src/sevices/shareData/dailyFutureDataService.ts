import axios from "axios";
import { apis, getApi } from "../../const/apis";
import { parseError } from "../../helperFunction/parseError";
import { FutureDataType } from "../../types/shareMarket/dailyFutureDataUpdate";

export const dailyFutureDataUpdate = async (payload: FutureDataType[]) => {
  try {
    const resonse = await axios.post(
      getApi(apis.shareMarket.dailyFutureDataUpdate),
      payload,
    );

    return { isSuccess: true, data: resonse.data };
  } catch (error) {
    const parsedError = parseError(error);
    return { isSuccess: true, error: parsedError };
  }
};
