import {
  type Action,
  type ThunkAction,
  combineReducers,
  configureStore,
} from "@reduxjs/toolkit";
import storage from "@/utils/storage";
import profile from "./profile/profileSlice";
import modal from "./modal/modalSlice";
import accessibility from "./accessibility/accessibilitySlice";
import auth from "./auth/authSlice";
import content from "./content/contentSlice";
import contentWatched from "./content/contentWatchedSlice";
import account from "./account/accountSlice";
import subscription from "./subscription/subscriptionSlice";
import notification from "./notifications/notificationsSlice";
import questionAnswer from "./question-answer/questionAnswerSlice";
import cookieSettings from "./cookie-settings/cookieSettingsSlice";
import country from "./auth/countrySlice";
import socialLogin from "./auth/socialService";
import {
  persistReducer,
  persistStore,
  // FLUSH,
  // REHYDRATE,
  // PAUSE,
  // PERSIST,
  // PURGE,
  // REGISTER,
} from "redux-persist";

const rootReducer = combineReducers({
  profile,
  auth,
  modal,
  accessibility,
  content,
  contentWatched,
  account,
  subscription,
  notification,
  questionAnswer,
  cookieSettings,
  country,
  socialLogin,
});

const persistConfig = {
  key: "root",
  storage,
  whitelist: ["auth", "contentWatched", "cookieSettings", "socialLogin"], // only navigation will be persisted
};

const persistedReducer = persistReducer(persistConfig, rootReducer);
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      // serializableCheck: {
      //   ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      // },
      serializableCheck: false,
    }),
  devTools: process.env.NODE_ENV !== "production",
});

export const persistor = persistStore(store);

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;
