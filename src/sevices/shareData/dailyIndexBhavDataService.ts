import axios from "axios";
import { apis, getApi } from "../../const/apis";
import { DailyIndexBhavDataUpdatePayload } from "../../types/shareMarket/dailyIndexBhavDataUpdate";
import { parseError } from "../../helperFunction/parseError";

export const dailyIndexBhavDataUpdate = async (
  payload: DailyIndexBhavDataUpdatePayload[],
) => {
  try {
    const resonse = await axios.post(
      getApi(apis.shareMarket.dailyIndexBhavDataUpdate),
      payload,
    );

    return { isSuccess: true, data: resonse.data };
  } catch (error) {
    const parsedError = parseError(error);
    return { isSuccess: true, error: parsedError };
  }
};
