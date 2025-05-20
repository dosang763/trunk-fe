import BigNumber from "bignumber.js";
import { BaseHTMLAttributes, useCallback, useContext, useEffect, useState } from "react";
import { NumberFormatValues } from "react-number-format";
import { TNftCharacter } from "../../classes/nft";
import AppContext from "../../contexts/AppContext";
import { modalSliceActions } from "../../features/modal/modal";
import { toastMessageActions } from "../../features/toastMessage/toastMessageSlice";
import { withValueLimitInputAmount } from "../../functions/validate";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import nftsApi from "../../services/query/endpoints/nfts";
import { getRarity, getTokenName } from "../../utils/common";
import { formatIntBalance } from "../../utils/format";
import { Button } from "../bases/Button";
import { InputAmount } from "../bases/InputAmount";
import Modal from "../bases/Modal";
import SwitchButton from "../bases/SwitchButton";
import Protector from "../layouts/Protector";

export interface ISellingCharacterModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  onCloseHandler?: () => void;
  propsState: TNftCharacter;
}

const SellingCharacterModal = ({
  container,
  onCloseHandler,
  propsState: { nft, character, config },
}: ISellingCharacterModalProps) => {
  const dispatch = useAppDispatch();
  const [handleSellNft, { isSuccess, error }] = nftsApi.useSellNftMutation();

  const {
    marketFee: { marketFee, creatorFee },
  } = useAppSelector((state) => state.marketplace);

  const [checked, setChecked] = useState<boolean>(false);
  const [price, setPrice] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const { lang } = useContext(AppContext).state;
  const [priceReceived, setPriceReceived] = useState(0);

  const handleOnclickConfirmButton = useCallback(() => {
    if (!nft) return;
    if (new BigNumber(price).isZero()) {
      return setErrorMsg("Price must be greater than 0");
    }
    handleSellNft({
      id: nft.id,
      params: {
        availableOffer: checked,
        price,
      },
    });
  }, [checked, handleSellNft, nft, price]);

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
          description: `Character ${nft?.id} has been listed to sell on Marketplace.`,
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
    <Protector>
      <Modal onCloseHandler={onCloseHandler} container={container} className="w-[435px] !p-14">
        <div className="w-full">
          <div className="text-h4 font-semibold text-center text-black dark:text-white">
            {lang["modal/selling-character"]}
          </div>
          <div className="mt-9 w-full">
            <div className="flex flex-row justify-between items-center">
              <div className="text-base w-1/2 text-black/70 dark:text-[#898989]">ID</div>
              <div className="text-black dark:text-white font-semibold text-base">
                {`#${nft?.id}`}
              </div>
            </div>
            <div className="flex flex-row justify-between items-center mt-4">
              <div className="text-base w-1/2 text-black/70 dark:text-[#898989]">
                {lang["modal/mint-count"]}
              </div>
              <div className="text-black dark:text-white font-semibold text-base">
                {`${character?.mintCount}/${character?.totalCount}`}
              </div>
            </div>
            <div className="flex flex-row justify-between items-center mt-4">
              <div className="text-base w-1/2 text-black/70 dark:text-[#898989]">
                {lang["card/price"]}
              </div>
              <div className="flex flex-row items-center">
                <InputAmount
                  value={price}
                  className="text-center w-28"
                  onValueChange={handleOnChangePrice}
                  thousandsGroupStyle="thousand"
                  thousandSeparator=","
                  isAllowed={({ value }: { value: string }) => withValueLimitInputAmount(value)}
                />
                <div className="text-black dark:text-white text-base font-semibold ml-[8px]">
                  {getTokenName(nft?.token)}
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
                  {getTokenName(nft?.token)}
                </div>
              </div>
            </div>
            <div className="flex flex-row justify-between items-center mt-4">
              <div className="text-base w-1/2 text-black/70 dark:text-[#898989]">
                {lang["sb/rarity"]}
              </div>
              <div className="text-black dark:text-white font-semibold text-base">
                {getRarity(character?.rarity || "").name}
              </div>
            </div>
            <div className="flex flex-row justify-between items-center mt-4">
              <div className="text-base w-1/2 text-black/70 dark:text-[#898989]">
                {lang["modal/available-to-offer"]}
              </div>
              <SwitchButton
                checked={checked}
                onClick={handleSwitch}
                className="w-[34px] h-[18px]"
              />
            </div>
            <div className="flex flex-row justify-between items-center mt-4">
              <div className="text-base w-1/2 text-black/70 dark:text-[#898989]">
                {lang["sb/average-earning"]}
              </div>
              <div className="text-black dark:text-white font-semibold text-base">
                {`${formatIntBalance(config?.averageEarning)} ${getTokenName(
                  config?.tokenTypeEarning,
                )}/${lang["card/episode"]}`}
              </div>
            </div>
          </div>
          <div className="mt-4 text-main text-h9 text-right h-5">{errorMsg}</div>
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
              disabled={!price}
            >
              {lang["button/listing-to-sell"]}
            </Button>
          </div>
        </div>
      </Modal>
    </Protector>
  );
};

export default SellingCharacterModal;
