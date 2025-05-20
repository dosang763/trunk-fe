import BigNumber from "bignumber.js";
import { useCallback, useContext, useEffect, useMemo } from "react";
import { AwaitBadgeResponse } from "../../classes/Badge";
import { TBadgesConfig } from "../../classes/User";
import AppContext from "../../contexts/AppContext";
import { nftActions } from "../../features/marketplace/nftSlice";
import { modalSliceActions } from "../../features/modal/modal";
import { collectionActions } from "../../features/profile/collectionSlice";
import { toastMessageActions } from "../../features/toastMessage/toastMessageSlice";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import badgeApi from "../../services/query/endpoints/badge";
import { getBenefitType, getTokenName } from "../../utils/common";
import { formatIntBalance } from "../../utils/format";
import { Button } from "../bases/Button";
import Modal from "../bases/Modal";
import Protector from "../layouts/Protector";

export interface IConfirmYourClaimBadgeModalProps {
  container: HTMLElement;
  propsState: TBadgesConfig;
}

function ConfirmYourClaimBadgeModal({ container, propsState }: IConfirmYourClaimBadgeModalProps) {
  const dispatch = useAppDispatch();
  const {
    myProfile: { userProfile },
  } = useAppSelector((state) => state.profile);
  const [handleClaimBadge, { isSuccess, isError, error }] = badgeApi.useClaimBadgeMutation();

  const { lang } = useContext(AppContext).state;

  const isInsufficientBalance = useMemo(() => {
    return new BigNumber(propsState.claimCost).gt(
      (propsState?.costToken === "0" ? userProfile?.RTAvailable : userProfile?.GTAvailable) || "0",
    );
  }, [
    propsState.claimCost,
    propsState?.costToken,
    userProfile?.GTAvailable,
    userProfile?.RTAvailable,
  ]);

  const handleOnClickCancelButton = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
  }, [dispatch]);

  const handleOnclickConfirmButton = useCallback(async () => {
    if (!propsState.badgeID) return;
    dispatch(
      collectionActions.setCollectionFilters({
        page: 1,
      }),
    );
    const data = await handleClaimBadge(propsState.badgeID);
    if ((data as AwaitBadgeResponse)?.data?.message) {
      dispatch(collectionActions.resetCollectionState());
      dispatch(nftActions.setTimeStamp());
      dispatch(modalSliceActions.shiftFromQueue());
    }
  }, [dispatch, handleClaimBadge, propsState.badgeID]);

  useEffect(() => {
    if (isSuccess) {
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Claim Successful",
          description: `You can use Badge ${propsState.name} now`,
          type: "success",
        }),
      );
    }
  }, [isSuccess, dispatch, propsState.name]);

  useEffect(() => {
    if (isError) {
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Something went wrong",
          type: "danger",
        }),
      );

      dispatch(collectionActions.resetCollectionState());
      dispatch(nftActions.setTimeStamp());
      dispatch(modalSliceActions.shiftFromQueue());
    }
  }, [dispatch, error, isError]);

  return (
    <Protector>
      <Modal
        container={container}
        className="dark:bg-[#272829] bg-white w-[435px] !pb-[60px] !pt-[50px] px-[35px] md:px-[70px]"
      >
        <div className="w-full">
          <div className="text-center text-h4 font-semibold dark:text-white">
            {lang["modal/confirm-your-claim"]}
          </div>
          <div className="mt-9 text-base w-full">
            <div className="flex flex-row justify-between items-center">
              <div className="text-black/70 dark:text-gray-6">{lang["modal/badge-name"]}</div>
              <div className="text-black font-semibold dark:text-white">{propsState.name}</div>
            </div>
            <div className="flex flex-row justify-between items-center mt-4">
              <div className="text-black/70 dark:text-gray-6">{lang["modal/Claim-cost"]}</div>
              <div className="text-black font-semibold dark:text-white">
                {`${formatIntBalance(propsState.claimCost)} ${getTokenName(propsState.costToken)}`}
              </div>
            </div>
            <div className="flex flex-row justify-between items-center mt-4">
              <div className="text-black/70 dark:text-gray-6">{lang["modal/bonus"]}</div>
              <div className="text-black font-semibold dark:text-white">
                <span className="text-secondary-2">{`+${propsState.benefitAmount}%`}</span>
                {` ${getBenefitType(propsState.benefitType)}`}
              </div>
            </div>
            <div className="mt-4 text-main text-h9 text-right">
              {isInsufficientBalance && "Insufficient balance"}
            </div>
            <div className="mt-9 flex flex-row items-center w-full">
              <Button
                className="outlined-gray mr-[7.5px] w-1/2 h-10 dark:border-[#4E5156]"
                onClick={handleOnClickCancelButton}
              >
                {lang["button/cancel"]}
              </Button>
              <Button
                className="contained-primary ml-[7.5px] w-1/2 h-10"
                onClick={handleOnclickConfirmButton}
                disabled={isInsufficientBalance}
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

export default ConfirmYourClaimBadgeModal;
