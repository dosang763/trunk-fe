import { useCallback, useContext, useEffect, useState } from "react";
import AppContext from "../../contexts/AppContext";
import { modalSliceActions } from "../../features/modal/modal";
import { walletActions } from "../../features/profile/walletSlice";
import { toastMessageActions } from "../../features/toastMessage/toastMessageSlice";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import { formatIntBalance } from "../../utils/format";
import { Button } from "../bases/Button";
import Modal from "../bases/Modal";
import { EToken_Type } from "../../classes/User";
import comicApi from "../../services/query/endpoints/comic";
import userApi from "../../services/query/endpoints/user";
import { useRouter } from "next/router";

export interface IConfirmTokenDeductionProps {
  container: HTMLElement;
  propsState: {
    episodeId: number;
    tokenType: EToken_Type;
    amount: string;
    redirectUrl?: string;
  };
}

function ConfirmTokenDeduction({ container, propsState }: IConfirmTokenDeductionProps) {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [handleBuyEpisode, { isSuccess, isError }] = comicApi.useBuyEpisodeMutation();
  const [changeShowTokenDeductionPopup, { isSuccess: isSucess2 }] =
    userApi.useChangeShowTokenDeductionPopupMutation();
  const [getUserProfile] = userApi.useLazyGetProfileQuery();
  const {
    myProfile: { userProfile },
  } = useAppSelector((state) => state.profile);
  const [checked, setChecked] = useState(false);

  const { lang } = useContext(AppContext).state;

  const handleOnClickCancelButton = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
  }, [dispatch]);

  const handleOnclickConfirmButton = useCallback(async () => {
    if (checked && userProfile?.isShowTokenDeductionPopup) {
      changeShowTokenDeductionPopup(undefined);
    }

    handleBuyEpisode({
      id: propsState.episodeId,
    });
  }, [handleBuyEpisode, propsState, checked]);

  useEffect(() => {
    getUserProfile(undefined);
  }, [isSucess2]);

  useEffect(() => {
    if (isSuccess) {
      dispatch(modalSliceActions.shiftFromQueue());
      getUserProfile(undefined);
      if (propsState.redirectUrl) {
        router.push(propsState.redirectUrl);
      }

      dispatch(
        toastMessageActions.addToastMessage({
          type: "success",
          title: "Purchased episode successfully",
          description: "You have successfully purchased the episode comic.",
        }),
      );
    }

    return () => {
      dispatch(walletActions.handleSetRequestStatus(false));
    };
  }, [isSuccess, dispatch]);

  useEffect(() => {
    if (isError) {
      dispatch(modalSliceActions.shiftFromQueue());
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Something went wrong!",
          type: "danger",
        }),
      );
    }
  }, [isError, dispatch]);

  return (
    <Modal bCloseBtn={false} container={container} className="w-[335px] !p-6">
      <div className="w-full">
        <div className="text-h4 font-semibold dark:text-white text-center">Token Deduction</div>
        <div className="mt-5 text-base w-full">
          <div className="text-h6 text-[18px] dark:text-white text-center">
            To watch the episode, {`${formatIntBalance(propsState.amount)}`}{" "}
            {propsState.tokenType === EToken_Type.GT ? "FLKZ" : "EP"} will be deducted.
          </div>
          <div className="mt-9 flex flex-col items-center w-full">
            <Button
              className="outlined-gray w-full h-10 dark:border-[#555555]"
              onClick={handleOnClickCancelButton}
            >
              {lang["button/cancel"]}
            </Button>
            <Button
              className="contained-primary w-full h-10 mt-2"
              onClick={handleOnclickConfirmButton}
            >
              {lang["button/confirm"]}
            </Button>
          </div>
        </div>
        {userProfile?.isShowTokenDeductionPopup && (
          <div className="flex mt-5 cursor-pointer gap-2" onClick={() => setChecked(!checked)}>
            <input type="checkbox" checked={checked} />
            <div className="text-[18px] leading-[18px] dark:text-white">
              Do not show this message again
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}

export default ConfirmTokenDeduction;
