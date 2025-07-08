import { AuthService } from "@/services/auth/AuthService";
import {
  IReqLogoutDevice,
  IReqUpdateProfile,
} from "@/services/auth/AuthService.type";
import { accountActions } from "@/stores/account/accountSlice";
import { authAsyncActions } from "@/stores/auth/authSlice";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { useCallback } from "react";

const useManageAccount = () => {
  const dispatch = useAppDispatch();
  const authState = useAppSelector((state) => state.auth);
  const accountState = useAppSelector((state) => state.account);

  const onHandleSubmit = async (data: Partial<IReqUpdateProfile>) => {
    await AuthService.updateProfile(data);
    dispatch(authAsyncActions.getProfile());
  };
  const logoutDevice = async (data: IReqLogoutDevice) => {
    await AuthService.logoutDevice(data);
  };
  const getProfile = useCallback(async () => {
    await dispatch(authAsyncActions.getProfile());
  }, [dispatch]);
  const setIsDeleteAccount = useCallback(
    (value: boolean) => {
      dispatch(accountActions.setIsStepDeleteAccount(value));
    },
    [dispatch]
  );

  return {
    onHandleSubmit,
    getProfile,
    logoutDevice,
    setIsDeleteAccount,
    ...authState,
    ...accountState,
  };
};

export default useManageAccount;
