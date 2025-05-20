import BigNumber from "bignumber.js";
import { useRouter } from "next/router";
import React, {
  BaseHTMLAttributes,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { TNftCharacter } from "../../classes/nft";
import { ROUTER } from "../../constants/route";
import AppContext from "../../contexts/AppContext";
import { modalSliceActions } from "../../features/modal/modal";
import { toastMessageActions } from "../../features/toastMessage/toastMessageSlice";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import nftsApi from "../../services/query/endpoints/nfts";
import { getTokenName } from "../../utils/common";
import { formatIntBalance } from "../../utils/format";
import { Button } from "../bases/Button";
import Modal from "../bases/Modal";
import Protector from "../layouts/Protector";

export interface IConfirmCharacterPurchaseModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  onCloseHandler?: () => void;
  propsState: TNftCharacter;
}

export default function ConfirmEquipmentPurchaseModal({
  container,
  onCloseHandler,
  propsState: { nft, character, config },
}: IConfirmCharacterPurchaseModalProps): React.ReactElement {
  const dispatch = useAppDispatch();
  const [handleBuyNft, { isSuccess, isError }] = nftsApi.useBuyNftMutation();

  const {
    marketFee: { marketFee, creatorFee },
  } = useAppSelector((state) => state.marketplace);
  const { myProfile } = useAppSelector((state) => state.profile);
  const { userProfile } = myProfile;

  const router = useRouter();

  const { lang } = useContext(AppContext).state;

  const [totalFee, setTotalFee] = useState<number>(0);

  const isInsufficientBalance = useMemo(() => {
    return new BigNumber(nft?.price || "0").gt(userProfile?.GTAvailable || "0");
  }, [nft?.price, userProfile?.GTAvailable]);

  const handleOnClickCancelButton = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
  }, [dispatch]);

  const handleOnclickConfirmButton = useCallback(() => {
    if (!nft) return;
    handleBuyNft(nft.id);
  }, [handleBuyNft, nft]);

  useEffect(() => {
    if (isSuccess) {
      dispatch(modalSliceActions.shiftFromQueue());
      router.push("/marketplace");
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Purchase successful",
          description: `You have bought Character ${nft?.id} for ${formatIntBalance(
            nft?.price,
          )} ${getTokenName(nft?.token)}.`,
          type: "success",
        }),
      );
    }
  }, [isSuccess, dispatch, nft, router]);

  useEffect(() => {
    if (isError) {
      dispatch(modalSliceActions.shiftFromQueue());
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Something went wrong!",
          type: "danger",
        }),
      );
      router.push(ROUTER.MARKETPLACE);
    }
  }, [isError, dispatch, router]);

  useEffect(() => {
    const totalFee = parseFloat((Number(marketFee) + Number(creatorFee)).toFixed(4));
    setTotalFee(totalFee);
  }, [marketFee, creatorFee]);

  return (
    <Protector>
      <Modal onCloseHandler={onCloseHandler} container={container} className="w-[435px] !p-14">
        <div className="w-full">
          <div className="text-center text-h4 font-semibold dark:text-white">
            {lang["common/confirm-your-purchase"]}
          </div>
          <div className="mt-9 text-base w-full">
            <div className="flex flex-row justify-between items-center">
              <div className="text-black/70 dark:text-[#898989]">{lang["modal/character-id"]}</div>
              <div className="text-black dark:text-white font-semibold text-right">{`#${nft?.id}`}</div>
            </div>
            <div className="flex flex-row justify-between items-center mt-4">
              <div className="text-black/70 dark:text-[#898989]">
                {lang["modal/average-earning"]}
              </div>
              <div className="text-black dark:text-white font-semibold text-right">
                {`${formatIntBalance(config?.averageEarning)} ${getTokenName(
                  config?.tokenTypeEarning,
                )}/Episode`}
              </div>
            </div>
            <div className="flex flex-row justify-between items-center mt-4">
              <div className="text-black/70 dark:text-[#898989]">
                {lang["sb/price"]}{" "}
                {`(${
                  lang["confirm-your-purchase/fee-included"]
                } ${totalFee} ${getTokenName(nft?.token)})`}
              </div>
              <div className="text-black dark:text-white font-semibold text-right">
                {`${formatIntBalance(nft?.price)} ${getTokenName(nft?.token)}`}
              </div>
            </div>
            <div className="flex flex-row justify-between items-center mt-4">
              <div className="text-black/70 dark:text-[#898989]">{lang["modal/mint-count"]}</div>
              <div className="text-black dark:text-white font-semibold text-right">
                {`${character?.mintCount}/${character?.totalCount}`}
              </div>
            </div>
            <div className="mt-4 text-main text-h9 text-right">
              {isInsufficientBalance && "Insufficient balance"}
            </div>
            <div className="mt-9 flex flex-row items-center w-full">
              <Button
                className="outlined-gray mr-[7.5px] w-1/2 h-10"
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
