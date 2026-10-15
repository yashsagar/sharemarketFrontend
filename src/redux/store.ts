import { configureStore } from "@reduxjs/toolkit";
import rootReducer, { RootState } from "./rootReducer";
// import { RootState } from "./types";

const store = configureStore<RootState>({
  reducer: rootReducer,
});
export type AppDispatch = typeof store.dispatch;
export default store;
