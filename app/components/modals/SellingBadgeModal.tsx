 
import BigNumber from "bignumber.js";
import { BaseHTMLAttributes, useCallback, useContext, useEffect, useState } from "react";
import { NumberFormatValues } from "react-number-format";
import { AwaitBadgeResponse } from "../../classes/Badge";
import { TNftBadge } from "../../classes/nft";
import { TBenefitType } from "../../classes/User";
import AppContext from "../../contexts/AppContext";
import { nftActions } from "../../features/marketplace/nftSlice";
import { modalSliceActions } from "../../features/modal/modal";
import { collectionActions } from "../../features/profile/collectionSlice";
import { toastMessageActions } from "../../features/toastMessage/toastMessageSlice";
import { withValueLimitInputAmount } from "../../functions/validate";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import nftsApi from "../../services/query/endpoints/nfts";
import { getBenefitType, getTokenName } from "../../utils/common";
import { Button } from "../bases/Button";
import { InputAmount } from "../bases/InputAmount";
import Modal from "../bases/Modal";
import SwitchButton from "../bases/SwitchButton";

export interface ISellingBadgeModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  onCloseHandler?: () => void;
  propsState: TNftBadge;
}

const SellingBadgeModal = ({
  container,
  onCloseHandler,
  propsState: { nft, badge },
}: ISellingBadgeModalProps) => {
  const dispatch = useAppDispatch();
  const [handleSellNft, { isSuccess, error }] = nftsApi.useSellNftMutation();

  const [checked, setChecked] = useState<boolean>(false);
  const [price, setPrice] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const { lang } = useContext(AppContext).state;
  const [priceReceived, setPriceReceived] = useState(0);

  const {
    marketFee: { marketFee, creatorFee },
  } = useAppSelector((state) => state.marketplace);

  const handleOnclickConfirmButton = useCallback(async () => {
    if (!nft) return;
    if (new BigNumber(price).isZero()) {
      return setErrorMsg("Price must be greater than 0");
    }
    dispatch(
      collectionActions.setCollectionFilters({
        page: 1,
      }),
    );
    const data = await handleSellNft({
      id: nft.id,
      params: {
        availableOffer: checked,
        price,
      },
    });
    dispatch(collectionActions.resetCollectionState());
    if ((data as AwaitBadgeResponse)?.data?.message) {
      dispatch(nftActions.setTimeStamp());
    }
  }, [checked, dispatch, handleSellNft, nft, price]);

  const handleOnChangePrice = useCallback(({ value }: NumberFormatValues) => {
    setErrorMsg("");
    setPrice(value);
  }, []);

  const handleSwitch = useCallback(() => {
    setChecked((pre) => !pre);
  }, []);

  const handleOnClickCancelButton = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
  }, [dispatch]);

  useEffect(() => {
    if (isSuccess) {
      dispatch(modalSliceActions.shiftFromQueue());
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Listed successfully",
          description: `Badge ${nft?.id} has been listed to sell on Marketplace.`,
          type: "success",
        }),
      );
    }
  }, [isSuccess, dispatch, nft?.id]);

  useEffect(() => {
    if (error) {
      dispatch(modalSliceActions.shiftFromQueue());
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Something went wrong!",
          type: "danger",
        }),
      );
    }
  }, [dispatch, error, nft?.id]);

  useEffect(() => {
    const priceReceived =
      +price > 0
        ? new BigNumber(price)
            .minus(parseFloat((Number(marketFee) + Number(creatorFee)).toFixed(4)))
            .toFixed()
        : 0;
    setPriceReceived(+priceReceived);
  }, [price, marketFee, creatorFee]);

  return (
    <Modal onCloseHandler={onCloseHandler} container={container} className="w-[435px]">
      <div className="w-full mt-12 px-5">
        <div className="text-h4 font-semibold text-center text-black dark:text-white">
          {lang["modal/selling-badge"]}
        </div>
        <div className="mt-9 w-full">
          <div className="flex flex-row justify-between items-center">
            <div className="text-base w-1/2 text-black/70 dark:text-[#898989]">ID</div>
            <div className="text-black dark:text-white font-semibold text-base">{`#${nft?.id}`}</div>
          </div>
          <div className="flex flex-row justify-between items-center mt-4">
            <div className="text-base w-1/2 text-black/70 dark:text-[#898989]">
              {lang["common/benefit"]}
            </div>
            <div className="text-black dark:text-white font-semibold text-base whitespace-nowrap">
              {`${badge?.benefitAmount}% Bonus ${getBenefitType(
                badge?.benefitType as TBenefitType,
              )}`}
            </div>
          </div>
          <div className="flex flex-row justify-between items-center mt-4">
            <div className="text-base w-1/2 text-black/70 dark:text-[#898989]">
              {lang["card/price"]}
            </div>
            <div className="flex flex-row items-center">
              <InputAmount
                value={price}
                className="text-center w-28 "
                onValueChange={handleOnChangePrice}
                thousandsGroupStyle="thousand"
                thousandSeparator=","
                isAllowed={({ value }: { value: string }) => withValueLimitInputAmount(value)}
              />
              <div className="text-black dark:text-white font-semibold ml-[8px] text-base">
                FLKZ
              </div>
            </div>
          </div>
          <div className="flex flex-row justify-between items-center mt-4">
            <div className="text-base w-1/2 text-black/70 dark:text-[#898989]">
              {lang["selling-character/price-received"]}
            </div>
            <div className="flex flex-row items-center">
              <div className="text-black dark:text-white text-base font-semibold">
                {priceReceived}
              </div>
              <div className="text-black dark:text-white text-base font-semibold ml-[8px]">
                {getTokenName(nft?.token) || "FLKZ"}
              </div>
            </div>
          </div>
          <div className="flex flex-row justify-between items-center mt-4">
            <div className="text-base w-1/2 text-black/70 dark:text-[#898989]">
              {lang["modal/available-to-offer"]}
            </div>
            <SwitchButton checked={checked} onClick={handleSwitch} className="w-[34px] h-[18px]" />
          </div>
        </div>
        <div className="mt-4 text-main text-h9 text-right h-5">{errorMsg}</div>
        <div className="mt-9 flex flex-row items-center w-full mb-14">
          <Button
            className="outlined-gray mr-[7.5px] w-1/2 h-10 dark:border-[#4E5156]"
            onClick={handleOnClickCancelButton}
          >
            {lang["button/cancel"]}
          </Button>
          <Button
            className="contained-primary ml-[7.5px] w-1/2 h-10"
            onClick={handleOnclickConfirmButton}
            disabled={!price}
          >
            {lang["button/listing-to-sell"]}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default SellingBadgeModal;
