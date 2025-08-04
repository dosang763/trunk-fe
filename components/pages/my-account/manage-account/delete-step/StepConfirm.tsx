"use client";

import AppButton from "@/components/base/AppButton";
import AppRadio from "@/components/base/AppRadio";
import { useAppDispatch } from "@/stores/hook";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import { authActions } from "@/stores/auth/authSlice";
import { useState } from "react";
import { useRouter } from "next/navigation";
import useManageAccount from "../../hooks/useManageAccount";
import { AuthService } from "@/stores/auth/AuthService";
import { toastError } from "@/components/base/Toast";

interface StepConfirmProps {
  password: string;
}

const StepConfirm = ({ password }: StepConfirmProps) => {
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
              .catch((error) => {
                toastError("Password is incorrect");
              });
          },
        },
      })
    );
  };
  return (
    <div className="flex flex-col items-start gap-2.5 flex-1">
      <div className="flex flex-col gap-2.5">
        <div className="text-base leading-[22px] text-primary2 font-bold">
          Are you sure you want to delete your account?
        </div>
        <div className="text-base font-medium text-primary2">
          Deleting your account will result in the following:
        </div>
      </div>
      <div className="mt-5 text-secondary/60">
        <ul className="list-disc list-inside">
          <li className="flex items-start gap-2 text-base">
            <span className="text-secondary/60 text-[24px]">•</span>All active
            subscriptions will be canceled.
          </li>
          <li className="flex items-start gap-2 text-base">
            <span className="text-secondary/60 text-[24px]">•</span>Please note
            that refunds are not available.
          </li>
          <li className="flex items-start gap-2 text-base">
            <span className="text-secondary/60 text-[24px]">•</span>Once
            deletion is complete, your personal information will be permanently
            erased, and Trunk will not be able to recover it.
          </li>
          <li className="flex items-start gap-2 text-base whitespace-pre-line">
            <span className="text-secondary/60 text-[24px]">•</span>You will
            lose access to all webtoons, including any unlocked episodes.{"\n"}
            Once deleted, your access cannot be restored.
          </li>
        </ul>
      </div>
      <AppRadio className="mt-[40px]" onChange={() => setChecked(true)}>
        I understand and want to delete my account
      </AppRadio>
      <div className="flex flex-col md:flex-row gap-2.5 items-start w-full mt-5">
        <AppButton
          variant="contained"
          className="max-w-[300px] w-full"
          onClick={setIsDeleteAccount.bind(null, false)}
        >
          Keep My Account
        </AppButton>
        <div className="max-w-[300px] w-full">
          <AppButton
            disabled={!checked}
            variant="contained"
            color="secondary"
            className="max-w-[300px] w-full"
            onClick={onHandleDelete}
          >
            Delete My Account
          </AppButton>
          {checked && (
            <div className="text-primary text-center mt-[5px]">
              This action is irreversible
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StepConfirm;
