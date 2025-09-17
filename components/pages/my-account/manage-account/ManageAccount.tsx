"use client";

import { useLayoutEffect } from "react";
import AccountInfo from "./AccountInfo";
import DeleteAccount from "./DeleteAccount";
import Gender from "./Gender";
import ManageDevices from "./ManageDevices";
import MatureContent from "./MatureContent";
import useManageAccount from "../hooks/useManageAccount";
import DeleteStep from "./delete-step/DeleteStep";
import useScrollTop from "@/hooks/useScrollTop";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import { useDispatch } from "react-redux";

const ManageAccount = () => {
  const { getProfile, isStepDeleteAccount, setIsDeleteAccount } =
    useManageAccount();
  const { scrollToTop } = useScrollTop();
  const dispatch = useDispatch();
  useLayoutEffect(() => {
    getProfile();
  }, [getProfile]);

  const onHandleDelete = () => {
    setIsDeleteAccount(true);
    scrollToTop();
  };

  return (
    <div className="container max-w-6xl1 mx-auto px-5 pt-5 pb-[100px] sm:pt-[30px] flex flex-col gap-5">
      {!isStepDeleteAccount ? (
        <>
          <AccountInfo />
          <MatureContent />
          {/* <Gender /> */}
          <ManageDevices />
          <DeleteAccount onHandleDelete={onHandleDelete} />
        </>
      ) : (
        <DeleteStep />
      )}
    </div>
  );
};

export default ManageAccount;
