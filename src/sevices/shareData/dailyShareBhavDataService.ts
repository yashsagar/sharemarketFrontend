import axios from "axios";
import { apis, getApi } from "../../const/apis";
import { DailyShareBhavDataUpdatePayload } from "../../types/shareMarket/dailyShareBhavDataUpdate";
import { parseError } from "../../helperFunction/parseError";

export const dailyShareBhavDataUpdate = async (
  payload: DailyShareBhavDataUpdatePayload[],
) => {
  try {
    const resonse = await axios.post(
      getApi(apis.shareMarket.dailyShareBhavdataUpdate),
      payload,
    );

    return { isSuccess: true, data: resonse.data };
  } catch (error) {
    const parsedError = parseError(error);
    return { isSuccess: true, error: parsedError };
  }
};
