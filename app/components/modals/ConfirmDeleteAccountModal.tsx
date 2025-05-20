import { useRouter } from "next/router";
import React, { BaseHTMLAttributes, useCallback, useContext, useEffect } from "react";
import { ROUTER } from "../../constants/route";
import AppContext from "../../contexts/AppContext";
import { accountSliceActions } from "../../features/account/account";
import { authActions } from "../../features/auth/authSlice";
import { modalSliceActions } from "../../features/modal/modal";
import { useAppDispatch } from "../../hooks/common";
import authApi from "../../services/query/endpoints/auth";
import userApi from "../../services/query/endpoints/user";
import { Button } from "../bases/Button";
import Modal from "../bases/Modal";
import { toastMessageActions } from "../../features/toastMessage/toastMessageSlice";

export interface IConfirmDeleteAccountProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  propsState: {
    comment: string;
  };
}

export default function ConfirmDeleteAccountModal({
  container,
  propsState,
}: IConfirmDeleteAccountProps): React.ReactElement {
  const dispatch = useAppDispatch();
  const { lang } = useContext(AppContext).state;

  const [deleteAccount, { isSuccess }] = userApi.useLazyDeleteAccountQuery();
  const [logout] = authApi.useLogoutMutation();

  const router = useRouter();

  const handleCancel = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
  }, [dispatch]);

  const handleClickDeleteAccount = useCallback(() => {
    deleteAccount({
      comment: propsState.comment,
    });
  }, [deleteAccount, propsState.comment]);

  const channelLogout = new BroadcastChannel("logout_success");

  const handleLogout = useCallback(async () => {
    await logout(undefined);
    dispatch(authActions.startLogout());
    dispatch(authActions.logout());
    dispatch(accountSliceActions.changeAccount(undefined));
    router.replace(ROUTER.LOGIN);
    channelLogout.postMessage("Logout success!");
  }, [dispatch, logout, router]);

  useEffect(() => {
    if (isSuccess) {
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Delete Success",
          description: "Delete Account Successfully",
          type: "success",
        }),
      );
      handleLogout();
    }
  }, [isSuccess]);

  return (
    <Modal bCloseBtn={false} container={container} className="p-[25px] sm:p-[50px] w-[435px]">
      <div className="w-full text-center">
        <div className="text-[25px] leading-[25px] font-[600] mb-[10px] dark:text-white/90">
          {lang["profile/delete-account"]}
        </div>
        <div className="mt-[27px] text-[18px] leading-[27px] flex flex-col gap-[24px] dark:text-white/90">
          <div>{lang["delete-account/note-1"]}</div>
          <div>{lang["delete-account/note-2"]}</div>
        </div>
        <div className="flex flex-col gap-[12px] mt-[35px]">
          <Button
            type="button"
            className="btn-lg contained-default dark:bg-[#232323] dark:text-[#898989] dark:border-[#FFFFFF33]"
            onClick={handleCancel}
          >
            {lang["button/cancel"]}
          </Button>
          <Button
            type="button"
            className="btn-lg contained-primary"
            onClick={handleClickDeleteAccount}
          >
            {lang["profile/delete-account"]}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
