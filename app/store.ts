import { configureStore } from "@reduxjs/toolkit";
import { combineReducers } from "redux";
import accessibilityReducer from "./features/accessibility/accessibilitySlice";
import accountReducer from "./features/account/account";
import authReducer from "./features/auth/authSlice";
import characterEnhanceReducer from "./features/characterEnhance/characterEnhanceSlice";
import contractReducer from "./features/contract/contractSlice";
import equipmentUpgradeReducer from "./features/equipmentUpgrade/equipmentUpgradeSlice";
import linkTreeReducer from "./features/linkTree/linkTreeSlice";
import badgeReducer from "./features/marketplace/badgeSlice";
import characterReducer from "./features/marketplace/characterSlice";
import equipmentReducer from "./features/marketplace/equipmentSlice";
import historyReducer from "./features/marketplace/historySlice";
import marketplaceReducer from "./features/marketplace/marketplaceSlice";
import nftReducer from "./features/marketplace/nftSlice";
import mintReducer from "./features/mint/mintSlice";
import modalSliceReducer from "./features/modal/modal";
import collectionReducer from "./features/profile/collectionSlice";
import customerServiceSlice from "./features/profile/customerServiceSlice";
import profileReducer from "./features/profile/profileSlice";
import walletReducer from "./features/profile/walletSlice";
import readToEarnReducer from "./features/readToEarn/readToEarnSlice";
import registerReducer from "./features/register/registerSlice";
import routeReducer from "./features/route/routeSlice";
import sidebarFilterReducer from "./features/sidebarFilter/sidebarFilterSlice";
import toastMessageReducer from "./features/toastMessage/toastMessageSlice";
import referralReducer from "./features/referral/referralSlice";
import { authMiddleware } from "./middlewares/auth";
import { netMiddleware } from "./middlewares/net";
import api from "./services/query/api";
import toomicsApi from "./services/query/toomicApi";
import menuStatusReducer from "./features/userMenu/menuStatus";
import comicReducer from "./features/comic/comicSlice";

const rootReducer = combineReducers({
  route: routeReducer,
  accessibility: accessibilityReducer,
  auth: authReducer,
  register: registerReducer,
  modal: modalSliceReducer,
  sidebar: sidebarFilterReducer,
  marketplace: marketplaceReducer,
  toastMessage: toastMessageReducer,
  badge: badgeReducer,
  character: characterReducer,
  equipment: equipmentReducer,
  [api.reducerPath]: api.reducer,
  [toomicsApi.reducerPath]: toomicsApi.reducer,
  profile: profileReducer,
  collection: collectionReducer,
  wallet: walletReducer,
  customerService: customerServiceSlice,
  contract: contractReducer,
  nft: nftReducer,
  mint: mintReducer,
  history: historyReducer,
  characterEnhance: characterEnhanceReducer,
  equipmentUpgrade: equipmentUpgradeReducer,
  readToEarn: readToEarnReducer,
  account: accountReducer,
  linkTree: linkTreeReducer,
  referral: referralReducer,
  menuStatus: menuStatusReducer,
  comic: comicReducer,
});

const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      // serializableCheck: {
      //     ignoredActions: [walletAsyncActions.connect.fulfilled.type],
      // },
      serializableCheck: false,
    })
      .concat(netMiddleware)
      .concat(api.middleware)
      .concat(toomicsApi.middleware)
      .concat(authMiddleware),
  // .concat(timeoutSchedulerMiddleware)
  // .concat(thunk)
  // .concat(vanillaPromiseMiddleware)
  // .concat(loggerMiddleware),
});

export type TRootState = ReturnType<typeof rootReducer>;
export type TAppDispatch = typeof store.dispatch;
export default store;
