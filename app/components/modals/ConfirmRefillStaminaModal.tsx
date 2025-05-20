import BigNumber from "bignumber.js";
import React, { useCallback, useContext, useEffect, useMemo, useState } from "react";
import { TRefillStaminaError } from "../../classes/Error";
import AppContext from "../../contexts/AppContext";
import { modalSliceActions } from "../../features/modal/modal";
import { toastMessageActions } from "../../features/toastMessage/toastMessageSlice";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import userApi from "../../services/query/endpoints/user";
import { Button } from "../bases/Button";
import Modal from "../bases/Modal";
import Protector from "../layouts/Protector";

export interface IConfirmRefillStaminaModal {
  container: HTMLElement;
  propsState: {
    curStamina: string;
  };
}

function ConfirmRefillStaminaModal({ container, propsState }: IConfirmRefillStaminaModal) {
  const dispatch = useAppDispatch();
  const {
    myProfile: { userProfile },
  } = useAppSelector((state) => state.profile);

  const { lang } = useContext(AppContext).state;

  const { data, isFetching } = userApi.useGetUserRefillStaminaCostQuery({});

  const [handleUpdateUserStamina, { error, isSuccess }] = userApi.useLazyUpdateUserStaminaQuery();
  const [getUserStamina] = userApi.useLazyGetUserStaminaQuery({});
  const [errorMsg, setErrorMsg] = useState<string>("");

  const isInsufficientBalance = useMemo(() => {
    return new BigNumber(data?.data.totalRefillCost || "0").gt(userProfile?.RTAvailable || "0");
  }, [data?.data.totalRefillCost, userProfile?.RTAvailable]);

  const handleOnClickCancelButton = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
  }, [dispatch]);

  const handleOnclickConfirmButton = useCallback(async () => {
    setErrorMsg("");
    handleUpdateUserStamina({});
  }, [handleUpdateUserStamina]);

  useEffect(() => {
    if (isSuccess) {
      getUserStamina({});
      dispatch(modalSliceActions.shiftFromQueue());
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Refill Successful",
          description: "Your stamina has been refilled.",
          type: "success",
        }),
      );
    }
  }, [isSuccess, dispatch, getUserStamina]);

  useEffect(() => {
    if (isInsufficientBalance) {
      return setErrorMsg("Insufficient EP to Refill Stamina");
    }
    if (error) {
      setErrorMsg((error as TRefillStaminaError).data.message[0]);
    }
  }, [error, isInsufficientBalance]);

  return (
    <Protector>
      <Modal bCloseBtn={false} container={container} className="w-[435px] !p-[25px] lg:!p-[50px]">
        <div className="w-full">
          <div className="text-center text-h4 font-semibold dark:text-white">
            {lang["modal/refill-stamina"]}
          </div>
          <div className="mt-9 text-base w-full">
            <div className="flex flex-row justify-between items-center">
              <div className="text-black/70 dark:text-[#898989]">
                {lang["modal/current-stamina"]}
              </div>
              <div className="text-black font-semibold dark:text-white">
                {`${parseFloat(propsState.curStamina)} / 100`}
              </div>
            </div>
            <div className="flex flex-row justify-between items-center mt-[20px]">
              <div className="text-black/70 dark:text-[#898989]">{lang["modal/refill-cost"]}</div>
              <div className="text-black font-semibold dark:text-white">
                {`${data?.data.totalRefillCost} EP`}
              </div>
            </div>
            <div className="mt-4 text-main text-[16px] leading-[21px] font-[600] whitespace-pre text-center">
              {errorMsg && errorMsg}
            </div>
            <div className="mt-9 flex flex-col gap-[10px] items-center w-full">
              <Button
                className="outlined-gray w-full h-10 dark:border-[#4E5156]"
                onClick={handleOnClickCancelButton}
              >
                {lang["button/cancel"]}
              </Button>
              <Button
                disabled={!!errorMsg || isFetching || parseFloat(propsState.curStamina) === 100}
                className="contained-primary w-full h-10"
                onClick={handleOnclickConfirmButton}
              >
                {lang["button/confirm"]}
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </Protector>
  );
}

export default ConfirmRefillStaminaModal;
