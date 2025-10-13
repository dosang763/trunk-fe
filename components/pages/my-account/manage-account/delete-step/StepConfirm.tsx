"use client";

import AppButton from "@/components/base/AppButton";
import AppRadio from "@/components/base/AppRadio";
import { useAppDispatch } from "@/stores/hook";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import { authActions } from "@/stores/auth/authSlice";
import { useState } from "react";
import { useRouter } from "@/i18n/routing";
import useManageAccount from "../../hooks/useManageAccount";
import { AuthService } from "@/stores/auth/AuthService";
import { toastError } from "@/components/base/Toast";
import { useTranslations } from "next-intl";
import { AxiosError } from "axios";
import classNames from "classnames";

interface StepConfirmProps {
  password: string;
}

const StepConfirm = ({ password }: StepConfirmProps) => {
  const t = useTranslations("common");
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { setIsDeleteAccount } = useManageAccount();
  const [checked, setChecked] = useState(false);

  const onHandleDelete = () => {
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/goodbye-now",
        propsState: {
          onCloseHandler: () => {
            dispatch(modalSliceActions.shiftFromQueue());
          },
          onConfirmHandler: () => {
            AuthService.deleteAccount({
              currentPassword: password,
            })
              .then(() => {
                dispatch(modalSliceActions.shiftFromQueue());
                dispatch(authActions.logout());
                router.push("/");
              })
              .catch((e: AxiosError) => {
                console.log(e);
                if (e.response?.data) {
                  toastError((e.response.data as any).message);
                } else {
                  toastError(e.message);
                }
              });
          },
        },
      })
    );
  };
  return (
    <div className="flex flex-col items-start gap-2.5 flex-1">
      <div className="flex flex-col gap-2.5">
        <div className="text-base leading-[22px] text-primary2 font-bold dark:text-white">
          {t("manage-account.are-you-sure")}
        </div>
        <div className="text-base font-medium text-primary2 dark:text-white">
          {t("manage-account.delete-account-note-1")}
        </div>
      </div>
      <div className="mt-5 text-secondary/60 dark:text-neutral-gray8/60">
        <ul className="list-disc list-inside">
          <li className="flex items-start gap-2 text-base">
            <span className="text-secondary/60 dark:text-neutral-gray8/60  text-[24px]">
              •
            </span>
            {t("manage-account.delete-account-note-2")}
          </li>
          <li className="flex items-start gap-2 text-base">
            <span className="text-secondary/60 dark:text-neutral-gray8/60  text-[24px]">
              •
            </span>
            {t("manage-account.delete-account-note-3")}
          </li>
          <li className="flex items-start gap-2 text-base">
            <span className="text-secondary/60 dark:text-neutral-gray8/60  text-[24px]">
              •
            </span>
            {t("manage-account.delete-account-note-4")}
          </li>
          <li className="flex items-start gap-2 text-base whitespace-pre-line">
            <span className="text-secondary/60 dark:text-neutral-gray8/60  text-[24px]">
              •
            </span>
            {t("manage-account.delete-account-note-5")}
          </li>
        </ul>
      </div>
      <AppRadio className="mt-[40px]" onChange={() => setChecked(true)}>
        {t("manage-account.delete-check")}
      </AppRadio>
      <div className="flex flex-col md:flex-row gap-2.5 items-start w-full mt-5">
        <AppButton
          variant="contained"
          className="w-full h-[52px] md:max-w-[300px]"
          onClick={setIsDeleteAccount.bind(null, false)}
        >
          {t("manage-account.keep-account")}
        </AppButton>
        <div className="w-full md:max-w-[300px]">
          <AppButton
            disabled={!checked}
            variant="custom"
            color="secondary"
            className={classNames(
              "w-full h-[52px] md:max-w-[300px]",
              checked &&
                "dark:bg-white dark:text-primary2 bg-primary2 text-white "
            )}
            onClick={onHandleDelete}
          >
            {t("manage-account.button-delete-account")}
          </AppButton>
          {checked && (
            <div className="text-primary text-center mt-[5px]">
              {t("manage-account.delete-account-note-6")}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StepConfirm;
