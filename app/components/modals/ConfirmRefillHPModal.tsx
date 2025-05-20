import BigNumber from "bignumber.js";
import { useRouter } from "next/router";
import { useCallback, useContext, useEffect, useMemo, useState } from "react";
import { TRefillHpError } from "../../classes/Error";
import { ROUTER } from "../../constants/route";
import AppContext from "../../contexts/AppContext";
import { modalSliceActions } from "../../features/modal/modal";
import { toastMessageActions } from "../../features/toastMessage/toastMessageSlice";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import r2eApi from "../../services/query/endpoints/r2e";
import userApi from "../../services/query/endpoints/user";
import { Button } from "../bases/Button";
import Modal from "../bases/Modal";
import Protector from "../layouts/Protector";

export interface IConfirmRefillHPModalProps {
  container: HTMLElement;
  propsState: {
    currentHP: string;
  };
}

const tokenRefillHp: Record<string, string> = {
  0: "EP",
  1: "FLKZ",
};

const ConfirmRefillHPModal = ({ container, propsState }: IConfirmRefillHPModalProps) => {
  const dispatch = useAppDispatch();
  const { lang } = useContext(AppContext).state;

  const {
    myProfile: { userProfile },
  } = useAppSelector((state) => state.profile);
  const router = useRouter();

  const { data, isFetching } = userApi.useGetUserRefillHPCostQuery({});
  const [handleUpdateUserHP, { error, isSuccess }] = userApi.useLazyUpdateUserHPQuery();
  const [getProfile] = r2eApi.useLazyGetEarningProfileQuery();

  const [errorMsg, setErrorMsg] = useState<string>("");

  const isInsufficientBalance = useMemo(() => {
    switch (data?.data.tokenRefillHp) {
      case "0":
        return new BigNumber(data?.data.totalRefillCost || "0").gt(userProfile?.RTAvailable || "0");
      case "1":
        return new BigNumber(data?.data.totalRefillCost || "0").gt(userProfile?.GTAvailable || "0");
      default:
        return true;
    }
  }, [data, userProfile]);

  const handleOnClickCancelButton = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
  }, [dispatch]);

  const handleOnclickConfirmButton = useCallback(async () => {
    setErrorMsg("");
    handleUpdateUserHP({});
  }, [handleUpdateUserHP]);

  useEffect(() => {
    if (isSuccess) {
      getProfile({});
      dispatch(modalSliceActions.shiftFromQueue());
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Refill Successful",
          description: "Your stamina has been refilled.",
          type: "success",
        }),
      );
    }
  }, [isSuccess, dispatch]);

  useEffect(() => {
    if (isInsufficientBalance && data) {
      return setErrorMsg(
        `Insufficient ${tokenRefillHp[data.data.tokenRefillHp]} to Refill HP \n Please swap ${
          data.data.tokenRefillHp === "0" ? tokenRefillHp["1"] : tokenRefillHp["0"]
        } to ${tokenRefillHp[data.data.tokenRefillHp]}`,
      );
    } else {
      setErrorMsg("");
    }
    if (error) {
      setErrorMsg((error as TRefillHpError).data.message[0]);
    } else {
      setErrorMsg("");
    }
  }, [error, isInsufficientBalance, data]);

  return (
    <Protector>
      <Modal bCloseBtn={false} container={container} className="w-[435px] !p-[25px] lg:!p-[50px]">
        {isFetching ? (
          <div className="py-[2px] px-[10px] rounded-[5px] flex flex-col justify-center items-center h-full mt-10 lg:mt-0 w-full">
            <div className="w-[35px] h-[37px] animate-spin rounded-full border-4 border-white border-t-4 border-t-red-500"></div>
          </div>
        ) : (
          <div className="w-full">
            <div className="text-center text-h4 font-semibold dark:text-white">
              {lang["modal/refill-hp"]}
            </div>
            <div className="mt-9 text-base w-full">
              <div className="flex flex-row justify-between items-center">
                <div className="text-black/70 dark:text-[#898989]">{lang["modal/current-hp"]}</div>
                <div className="text-black font-semibold dark:text-white">
                  {`${parseFloat(propsState.currentHP)} / 100`}
                </div>
              </div>
              <div className="flex flex-row justify-between items-center mt-[20px]">
                <div className="text-black/70 dark:text-[#898989]">{lang["modal/refill-cost"]}</div>
                {data && (
                  <div className="text-black font-semibold dark:text-white">
                    {`${data.data.totalRefillCost} ${tokenRefillHp[data.data.tokenRefillHp]}`}
                  </div>
                )}
              </div>
              <div className="mt-4 text-main text-[16px] leading-[21px] font-[600] whitespace-pre text-center">
                {errorMsg && errorMsg}
              </div>
              <div className="mt-9 flex flex-col gap-[10px] items-center w-full">
                {isInsufficientBalance && (
                  <Button
                    className="contained-secondary w-full h-10 dark:border-[#4E5156]"
                    onClick={() => router.push(ROUTER.SWAP)}
                  >
                    {lang["button/swap"]}
                  </Button>
                )}

                <Button
                  className="outlined-gray w-full h-10 dark:border-[#4E5156]"
                  onClick={handleOnClickCancelButton}
                >
                  {lang["button/cancel"]}
                </Button>
                <Button
                  disabled={!!errorMsg || isFetching || parseFloat(propsState.currentHP) === 100}
                  className="contained-primary w-full h-10"
                  onClick={handleOnclickConfirmButton}
                >
                  {lang["button/confirm"]}
                </Button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </Protector>
  );
};

export default ConfirmRefillHPModal;
