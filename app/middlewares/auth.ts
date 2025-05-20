import { Middleware, MiddlewareAPI } from "redux";
import { authActions } from "../features/auth/authSlice";
import { profileActions } from "../features/profile/profileSlice";
import { sidebarFilterActions } from "../features/sidebarFilter/sidebarFilterSlice";
import { TAppDispatch, TRootState } from "../store";

export const authMiddleware: Middleware =
  (store: MiddlewareAPI<TAppDispatch, TRootState>) => (next) => async (action) => {
    switch (action.type) {
      case authActions.logout.type: {
        store.dispatch(profileActions.clearAll());
        store.dispatch(sidebarFilterActions.clearAllFilter());
        return next(action);
      }

      default: {
        if (
          (action.payload?.error && action.payload.error.status === 401) ||
          (action.payload && action.payload.status === 401)
        ) {
          store.dispatch(authActions.logout());
          return;
        }

        const result = next(action);

        return result;
      }
    }
  };
