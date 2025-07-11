import { authAsyncActions } from "@/stores/auth/authSlice";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { useCallback } from "react";

const useAuth = () => {
  const dispatch = useAppDispatch();
  const authState = useAppSelector((state) => state.auth);

  const getProfile = useCallback(async () => {
    if (!authState.isAuth) return;
    dispatch(authAsyncActions.getProfile());
  }, [authState.isAuth, dispatch]);
  return { ...authState, getProfile };
};

export default useAuth;
