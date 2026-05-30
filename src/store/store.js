import { configureStore } from "@reduxjs/toolkit";
import { todoApi } from "../features/TodoSlice";
export const store = configureStore({
  reducer: {
    todoApi: todoApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(todoApi.middleware),
});
