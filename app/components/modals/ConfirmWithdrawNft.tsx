import classNames from "classnames";
import React, { BaseHTMLAttributes, useCallback, useContext, useEffect } from "react";
import AppContext from "../../contexts/AppContext";
import { nftActions } from "../../features/marketplace/nftSlice";
import { modalSliceActions } from "../../features/modal/modal";
import { walletActions } from "../../features/profile/walletSlice";
import { toastMessageActions } from "../../features/toastMessage/toastMessageSlice";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import walletApi from "../../services/query/endpoints/wallet";
import { getNftType } from "../../utils/common";
import { Button } from "../bases/Button";
import Modal from "../bases/Modal";

export interface IConfirmWithdrawNftProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
}

export default function ConfirmWithdrawNft({
  container,
}: IConfirmWithdrawNftProps): React.ReactElement {
  const dispatch = useAppDispatch();
  const {
    myProfile: { userProfile },
  } = useAppSelector((state) => state.profile);
  const {
    nftsListSelected,
    filtersTransferNfts: { nftType, chainId },
  } = useAppSelector((state) => state.wallet);

  const [handleWithdrawNft, { isSuccess, isError }] = walletApi.useRequestWithdrawMutation();

  const { lang } = useContext(AppContext).state;

  const handleConfirmWithdraw = useCallback(async () => {
    if (!userProfile?.id) return;
    handleWithdrawNft({
      type: "2",
      nftIds: nftsListSelected.map((item) => item.id),
      chainId: Number(chainId),
    });
  }, [userProfile?.id, handleWithdrawNft, nftsListSelected, chainId]);

  const handleClosePopup = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
  }, [dispatch]);

  useEffect(() => {
    if (isSuccess) {
      dispatch(modalSliceActions.shiftFromQueue());
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Request submitted",
          description:
            "Your Item is in claim queue and temporarily not available in your inventory",
          type: "success",
        }),
      );
    }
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
      dispatch(walletActions.setTransferNftState({ total: 0, nftsList: [] }));
      dispatch(nftActions.setTimeStamp());
    }
  }, [dispatch, isError]);

  return (
    <Modal container={container} className="!py-8 !px-6 lg:!p-14 w-[600px]">
      <div className="w-full">
        <div className="text-h4 font-semibold dark:text-white text-center">
          {lang["modal/confirm-your-claim"]}
        </div>
        <div className="flex flex-col gap-y-4 mt-9 text-base">
          <div className="flex flex-row justify-between items-center">
            <div className="text-black/70 dark:text-[#898989]">{lang["profile/asset"]}</div>
            <div className="text-black font-semibold dark:text-white">{getNftType(nftType)}</div>
          </div>
          <hr />
          <div className="flex flex-row justify-between items-center">
            <div className="text-black/70 dark:text-[#898989]">{lang["modal/detail"]}</div>
            <div className="text-black font-semibold dark:text-white">
              {`${nftsListSelected.length} ${nftsListSelected.length === 1 ? "Item" : "Items"}`}
            </div>
          </div>
        </div>
        <div className="grid py-8 grid-cols-[repeat(auto-fill,minmax(200px,3fr))] lg:grid-cols-[repeat(auto-fill,minmax(140px,3fr))] gap-4 justify-center">
          {nftsListSelected.map((item, index) => {
            return (
              <div
                className="w-[200px] h-[150px] lg:w-[140px] lg:h-[105px] rounded-lg relative min-w-[140px] bg-center bg-no-repeat bg-cover m-auto"
                style={{
                  backgroundImage: `url(${item.imageUrl})`,
                }}
                key={index}
              >
                <div
                  className={classNames(
                    "bg-black/30 rounded-md py-1 px-2 text-white font-bold text-xs",
                    "absolute top-3 left-3",
                  )}
                >
                  {`#${item.id}`}
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex gap-x-4 mt-9">
          <Button className="contained-default flex-1 h-10 text-base" onClick={handleClosePopup}>
            {lang["button/cancel"]}
          </Button>
          <Button
            className="contained-primary flex-1 h-10 text-base"
            onClick={handleConfirmWithdraw}
          >
            {lang["button/confirm"]}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
