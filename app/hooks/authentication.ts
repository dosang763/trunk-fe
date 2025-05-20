import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { LOCAL_STORAGE_KEYS } from "../classes/Storage";
import { authActions } from "../features/auth/authSlice";
import { modalSliceActions } from "../features/modal/modal";
import { TRoute } from "../features/route/routeSlice";
import { useAppDispatch, useAppSelector } from "./common";

export const useAuthentication = (bRedirect = true): boolean => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [bAuthenticated, setAuthenticated] = useState<boolean>(false);
  const authState = useAppSelector((state) => state.auth);

  useEffect(() => {
    if (authState.isAuth) {
      setAuthenticated(true);
      return;
    }

    if (window.localStorage.getItem(LOCAL_STORAGE_KEYS.isAuth)) {
      setAuthenticated(true);
      return;
    }

    if (window.localStorage.getItem(LOCAL_STORAGE_KEYS.message)) {
      setAuthenticated(false);
      return;
    }

    setAuthenticated(false);
    dispatch(modalSliceActions.clearAll());

    const { asPath } = router;
    if (asPath && !asPath.includes("/login")) {
      dispatch(authActions.setPreviousRoute(asPath as TRoute));
    }

    bRedirect && router.replace("/login");
  }, [authState.isAuth, bRedirect, dispatch, router]);

  return bAuthenticated;
};
