import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./features/counter/counterSlice";
import todosReducer from "./features/todos/todosSlice";
import { postsApi } from "./features/api/postsApi";
import {
  loggerMiddleware,
  performanceMiddleware,
  counterPersistMiddleware,
} from "./middleware/customMiddleware";
import { persistStore, persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";

// Persist config for todos
const todosPersistConfig = {
  key: "todos",
  storage,
  whitelist: ["items"], // Only persist items, not status/error
};

const persistedTodosReducer = persistReducer(todosPersistConfig, todosReducer);

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    todos: persistedTodosReducer,
    [postsApi.reducerPath]: postsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST", "persist/REHYDRATE"],
      },
    })
      .concat(postsApi.middleware)
      .concat(loggerMiddleware.middleware)
      .concat(performanceMiddleware.middleware)
      .concat(counterPersistMiddleware.middleware),
  devTools: process.env.NODE_ENV !== "production",
});

export const persistor = persistStore(store);

export default store;
