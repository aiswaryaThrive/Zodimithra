import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { baseApi } from "@/config/base-api";
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage";
import autoMergeLevel2 from "redux-persist/es/stateReconciler/autoMergeLevel2";
import { authReducers } from "./auth";
import { listenReducers } from "./listen";
import { wellBeingReducers } from "./well-being";
import { liveSessionsReducers } from "./live-sessions";



const reducers = {
  ...authReducers,
  ...listenReducers,
  ...wellBeingReducers,
  ...liveSessionsReducers,
};

const rootReducer = combineReducers({
  [baseApi.reducerPath]: baseApi.reducer,

  ...reducers,
});

const persistConfig = {
  key: "root",
  storage,
  version: 20,
  blacklist: [
    baseApi.reducerPath,
  ],
  whitelist: ["auth"],
  stateReconciler: autoMergeLevel2,
};
const persistedReducer = persistReducer<ReturnType<typeof rootReducer>>(
  persistConfig,
  rootReducer
);

export const store = configureStore({
  reducer: persistedReducer,
  devTools: true,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(baseApi.middleware),
});

export const persistor = persistStore(store);
export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
