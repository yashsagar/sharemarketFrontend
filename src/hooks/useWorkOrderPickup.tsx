// import { useDispatch, useSelector } from "react-redux";
// import { RootState } from "../redux/rootReducer";
// import { AppDispatch } from "../redux/store";
// import { useCallback, useMemo } from "react";
// import {
//   WorkOrderFetchResponse,
//   WorkOrderSearchType,
// } from "../types/workOrderTypes";
// import {
//   updateData,
//   updateTotalRow,
// } from "../redux/reducer/workOrder/workOrder";
// import { updatePaginationWithFetchData } from "../redux/action/workOrder/workOrder";

// type SetType<P> = (payload: P | ((currentState: P) => P)) => void;

// export const useData = () => {
//   const dispatch: AppDispatch = useDispatch();

//   const reduxData: WorkOrderFetchResponse[] = useSelector(
//     (state: RootState) => state.workOrderPickUpReducer?.workOrderPickUp ?? []
//   );

//   const data = useMemo(() => {
//     return reduxData ?? [];
//   }, [reduxData]);

//   const setData: SetType<WorkOrderFetchResponse[]> = useCallback(
//     (
//       payload:
//         | WorkOrderFetchResponse[]
//         | ((currentState: WorkOrderFetchResponse[]) => WorkOrderFetchResponse[])
//     ) => {
//       const resolved = typeof payload === "function" ? payload(data) : payload;

//       dispatch(updateData(resolved));
//     },
//     [dispatch, data]
//   );

//   return [data, setData] as const;
// };

// export const usePagination = () => {
//   const dispatch: AppDispatch = useDispatch();
//   const reduxData: WorkOrderSearchType = useSelector(
//     (state: RootState) => state.workOrderPickUpReducer.paginationInfo
//   );

//   const data = useMemo(() => {
//     return (
//       reduxData ?? {
//         searchText: "",
//         currentPage: 0,
//         rowsPerPage: 10,
//         sortColumn: "createdAt",
//         sortOrder: "desc",
//       }
//     );
//   }, [reduxData]);

//   const setData = useCallback(
//     async (
//       payload:
//         | WorkOrderSearchType
//         | ((currentState: WorkOrderSearchType) => WorkOrderSearchType)
//     ) => {
//       const resolved = typeof payload === "function" ? payload(data) : payload;

//       return dispatch(updatePaginationWithFetchData(resolved));
//     },
//     [dispatch, data]
//   );

//   return [data, setData] as const;
// };
// export const useTotalRow = () => {
//   const dispatch: AppDispatch = useDispatch();
//   const reduxData: number = useSelector(
//     (state: RootState) => state.workOrderPickUpReducer.totalRows
//   );

//   const data = useMemo(() => {
//     return reduxData ?? 0;
//   }, [reduxData]);

//   const setData: SetType<number> = useCallback(
//     (payload: number | ((currentState: number) => number)) => {
//       const resolved = typeof payload === "function" ? payload(data) : payload;

//       dispatch(updateTotalRow(resolved));
//     },
//     [dispatch, data]
//   );

//   return [data, setData] as const;
// };

// export const useWorkOrderPickupHook = () => {
//   return {
//     useData,
//     usePagination,
//     useTotalRow,
//   };
// };
