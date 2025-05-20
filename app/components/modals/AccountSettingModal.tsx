import { useRouter } from "next/router";
import React, { BaseHTMLAttributes, useCallback, useContext, useEffect, useState } from "react";
import { ROUTER } from "../../constants/route";
import AppContext from "../../contexts/AppContext";
import Modal from "../bases/Modal";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import userApi from "../../services/query/endpoints/user";
import { toastMessageActions } from "../../features/toastMessage/toastMessageSlice";

export interface IAccountSettingModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
}

export default function AccountSettingModal({
  container,
}: IAccountSettingModalProps): React.ReactElement {
  const [getUserProfile] = userApi.useLazyGetProfileQuery();
  const [changeShowTokenDeductionPopup, { isSuccess, isError }] =
    userApi.useChangeShowTokenDeductionPopupMutation();
  const { lang } = useContext(AppContext).state;
  const router = useRouter();
  const dispatch = useAppDispatch();

  const handleClickChangePassword = useCallback(() => {
    router.push(ROUTER.CHANGE_PASSWORD);
  }, [router]);

  const handleClickDeleteAccount = useCallback(() => {
    router.push(ROUTER.DELETE_ACCOUNT);
  }, [router]);

  const {
    myProfile: { userProfile },
  } = useAppSelector((state) => state.profile);

  const [isActive, setIsActive] = useState(userProfile?.isShowTokenDeductionPopup);

  const handleClick = useCallback(() => {
    setIsActive(!isActive);
    changeShowTokenDeductionPopup(undefined);
  }, [isActive]);

  useEffect(() => {
    if (isSuccess) {
      getUserProfile(undefined);
    }
  }, [isSuccess]);

  useEffect(() => {
    if (isError) {
      setIsActive(!isActive);
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Something went wrong!",
          type: "danger",
        }),
      );
    }
  }, [isError, dispatch]);

  return (
    <Modal container={container} className="p-[25px] sm:py-[50px] sm:px-[70px] w-[435px]">
      <div className="w-full">
        <div className="text-[25px] text-center leading-[35px] font-[600] dark:text-white/90">
          {lang["profile/account-settings"]}
        </div>
        <div className="flex flex-col gap-[12px] mt-[35px]">
          <div className="flex justify-between mb-2">
            <div className="text-[16px] text-center leading-[16px] font-normal text-black/70 dark:text-white/70">
              Token Deduction Pop-up
            </div>
            <button
              onClick={handleClick}
              className={`
                                flex items-center justify-center
                                w-[34px] h-[18px] rounded-full
                                focus:outline-none
                                ${
                                  isActive
                                    ? "bg-red-500 hover:bg-red-600"
                                    : "bg-gray-300 hover:bg-gray-400"
                                }
                                `}
            >
              <div
                className={`
                                    w-3 h-3 rounded-full
                                    transition-transform duration-300
                                    ${
                                      isActive
                                        ? "transform translate-x-2"
                                        : "transform -translate-x-2"
                                    }
                                    bg-white
                                `}
              />
            </button>
          </div>

          <div
            onClick={handleClickChangePassword}
            className="border-[2px] border-[#00000021] dark:border-white/10 px-[12px] py-[16px] text-[16px] dark:text-white/90 leading-[22px] rounded-[10px] cursor-pointer"
          >
            {lang["profile/change-password"]}
          </div>
          <div
            onClick={handleClickDeleteAccount}
            className="border-[2px] border-[#00000021] dark:border-white/10 px-[12px] py-[16px] text-[16px] dark:text-white/90 leading-[22px] rounded-[10px] cursor-pointer"
          >
            {lang["profile/delete-account"]}
          </div>
        </div>
      </div>
    </Modal>
  );
}
