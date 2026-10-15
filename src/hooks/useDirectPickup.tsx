import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../redux/rootReducer";
import { AppDispatch } from "../redux/store";
import { useCallback, useMemo } from "react";
import {
  DirectPickPagination,
  DirectPickupResponseData,
} from "../types/rack/directPickup";
import {
  updateSelectedId,
  updateTotalRow,
  updateData,
} from "../redux/reducer/pickUp/DirectPickUpTable";
import { updatePaginationWithFetchData } from "../redux/action/pickUp/DirectPickUpTable";

type SetType<P> = (payload: P | ((currentState: P) => P)) => void;

export const useData = () => {
  const dispatch: AppDispatch = useDispatch();

  const reduxData: DirectPickupResponseData[] = useSelector(
    (state: RootState) => state.directPickUpTableReducer?.directPickUp
  );

  const data = useMemo(() => {
    return reduxData ?? [];
  }, [reduxData]);

  const setData: SetType<DirectPickupResponseData[]> = useCallback(
    (
      payload:
        | DirectPickupResponseData[]
        | ((
            currentState: DirectPickupResponseData[]
          ) => DirectPickupResponseData[])
    ) => {
      const resolved = typeof payload === "function" ? payload(data) : payload;

      dispatch(updateData(resolved));
    },
    [dispatch, data]
  );

  return [data, setData] as const;
};
export const useSelectedIdsInfo = () => {
  const dispatch: AppDispatch = useDispatch();
  const reduxData: Record<string, DirectPickupResponseData> = useSelector(
    (state: RootState) => state.directPickUpTableReducer?.selectedIdsInfo
  );

  const mappedData = useMemo(() => {
    if (!reduxData) {
      return new Map();
    }
    return new Map(Object.entries(reduxData));
  }, [reduxData]);

  const setData: SetType<Map<string, DirectPickupResponseData>> = useCallback(
    (
      payload:
        | Map<string, DirectPickupResponseData>
        | ((
            currentState: Map<string, DirectPickupResponseData>
          ) => Map<string, DirectPickupResponseData>)
    ) => {
      const resolved =
        typeof payload === "function" ? payload(mappedData) : payload;

      dispatch(updateSelectedId(Object.fromEntries(resolved)));
    },
    [dispatch, mappedData]
  );

  return [mappedData, setData] as const;
};

export const usePagination = () => {
  const dispatch: AppDispatch = useDispatch();
  const reduxData: DirectPickPagination = useSelector(
    (state: RootState) => state.directPickUpTableReducer?.paginationInfo
  );

  const data = useMemo<DirectPickPagination>(() => {
    return (
      reduxData ?? {
        searchText: "",
        currentPage: 0,
        rowsPerPage: 10,
        reelType: "all",
        sortColumn: "createdAt",
        sortOrder: "asc",
      }
    );
  }, [reduxData]);

  const setData = useCallback(
    async (
      payload:
        | DirectPickPagination
        | ((currentState: DirectPickPagination) => DirectPickPagination)
    ) => {
      const resolved = typeof payload === "function" ? payload(data) : payload;

      return dispatch(updatePaginationWithFetchData(resolved));
    },
    [dispatch, data]
  );

  return [data, setData] as const;
};
export const useTotalRow = () => {
  const dispatch: AppDispatch = useDispatch();
  const reduxData: number = useSelector(
    (state: RootState) => state.directPickUpTableReducer?.totalRows
  );

  const data = useMemo(() => {
    return reduxData ?? 0;
  }, [reduxData]);

  const setData: SetType<number> = useCallback(
    (payload: number | ((currentState: number) => number)) => {
      const resolved = typeof payload === "function" ? payload(data) : payload;

      dispatch(updateTotalRow(resolved));
    },
    [dispatch, data]
  );

  return [data, setData] as const;
};

export const useDirectPickupHook = () => {
  return {
    useData,
    usePagination,
    useSelectedIdsInfo,
    useTotalRow,
  };
};
