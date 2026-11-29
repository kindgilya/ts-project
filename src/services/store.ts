import { configureStore } from "@reduxjs/toolkit";
import { usersReducer } from "./slices/usersSlice";
import {
  useDispatch as dispatchHook,
  useSelector as selectorHook,
} from "react-redux";
import { type TypedUseSelectorHook } from "react-redux";
import { filterReducer } from "./slices/filterSlice";
import { baseApi } from "./api/baseApi";

export const store = configureStore({
  reducer: {
    users: usersReducer,
    filter: filterReducer,
    [baseApi.reducerPath]: baseApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(baseApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;

type AppDispatch = typeof store.dispatch;

export const useDispatch: () => AppDispatch = () => dispatchHook();
export const useSelector: TypedUseSelectorHook<RootState> = selectorHook;
