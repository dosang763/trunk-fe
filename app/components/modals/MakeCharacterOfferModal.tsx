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
import { NumberFormatValues } from "react-number-format";
import { TErrorAPI } from "../../classes/API";
import { ERROR_API_RESPONSE } from "../../classes/Error";
import { TNftCharacter } from "../../classes/nft";
import { ROUTER } from "../../constants/route";
import AppContext from "../../contexts/AppContext";
import { modalSliceActions } from "../../features/modal/modal";
import { toastMessageActions } from "../../features/toastMessage/toastMessageSlice";
import { withValueLimitInputAmount } from "../../functions/validate";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import offersApi from "../../services/query/endpoints/offers";
import userApi from "../../services/query/endpoints/user";
import { getTokenName } from "../../utils/common";
import { Button } from "../bases/Button";
import { InputAmount } from "../bases/InputAmount";
import Modal from "../bases/Modal";
import Protector from "../layouts/Protector";

export interface IMakeCharacterOfferModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  onCloseHandler?: () => void;
  propsState: TNftCharacter;
}

export default function MakeCharacterOfferModal({
  container,
  onCloseHandler,
  propsState,
}: IMakeCharacterOfferModalProps): React.ReactElement {
  const dispatch = useAppDispatch();
  const { character, nft, config } = propsState;
  const authState = useAppSelector((state) => state.auth);
  const {
    myProfile: { userProfile },
  } = useAppSelector((state) => state.profile);
  const [handleMakeOffer, { isSuccess, isError, error }] = offersApi.useSetOffersMutation();
  const [getUserProfile] = userApi.useLazyGetProfileQuery();

  const [price, setPrice] = useState<string>("");
  const router = useRouter();
  const { lang } = useContext(AppContext).state;

  const errorMsg = useMemo(() => {
    if (new BigNumber(price).isZero()) {
      return "Price must be greater than 0";
    }
    if (new BigNumber(price).gt(userProfile?.GTAvailable || "0")) {
      return "Insufficient balance";
    }
    return "";
  }, [price, userProfile?.GTAvailable]);

  const handleOnClickCancelButton = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
  }, [dispatch]);

  const handleOnChangePrice = useCallback(({ value }: NumberFormatValues) => {
    setPrice(value);
  }, []);

  const handleOnclickConfirmButton = useCallback(() => {
    if (!nft) return;
    handleMakeOffer({
      nftId: nft.id,
      price,
      token: nft.token,
    });
  }, [handleMakeOffer, nft, price]);

  useEffect(() => {
    if (isSuccess) {
      dispatch(modalSliceActions.shiftFromQueue());
      if (authState.isAuth) {
        getUserProfile(undefined);
      }
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Offer made",
          description: `You have made an offer for Character ${nft?.id}`,
          type: "success",
        }),
      );
    }
  }, [isSuccess, dispatch, nft, authState.isAuth, getUserProfile]);

  useEffect(() => {
    if (isError) {
      dispatch(modalSliceActions.shiftFromQueue());
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Something went wrong!",
          type: "danger",
        }),
      );
      if ((error as TErrorAPI).data.type === ERROR_API_RESPONSE.OFFER_NFT_NOT_EXISTS) {
        router.push(ROUTER.MARKETPLACE);
      }
    }
  }, [isError, dispatch, error, router]);

  return (
    <Protector>
      <Modal
        onCloseHandler={onCloseHandler}
        container={container}
        className="w-[435px] !p-6 lg:!p-14"
      >
        <div className="w-full">
          <div className="text-center text-h4 font-semibold dark:text-white">
            {lang["modal/make-an-offer"]}
          </div>
          <div className="mt-9 text-base w-full">
            <div className="flex flex-row justify-between items-center">
              <div className="text-black/70 dark:text-[#898989]">{lang["modal/character-id"]}</div>
              <div className="text-black dark:text-white font-semibold text-base text-right">{`#${nft?.id}`}</div>
            </div>
            <div className="flex flex-row justify-between items-center mt-4">
              <div className="text-black/70 dark:text-[#898989]">
                {lang["modal/average-earning"]}
              </div>
              <div className="text-black dark:text-white font-semibold text-base text-right">
                {`${config?.averageEarning} ${getTokenName(
                  config?.tokenTypeEarning,
                )}/ ${lang["card/episode"]}`}
              </div>
            </div>
            <div className="flex flex-row justify-between items-center mt-4">
              <div className="text-black/70 dark:text-[#898989]">{lang["modal/mint-count"]}</div>
              <div className="text-black dark:text-white font-semibold text-base text-right">
                {`${character?.mintCount}/${character?.totalCount}`}
              </div>
            </div>
            <div className="flex flex-row justify-between items-center mt-4">
              <div className="text-black/70 dark:text-[#898989]">{lang["modal/offer"]}</div>
              <div className="flex flex-row items-center">
                <InputAmount
                  className="text-center w-28"
                  value={price}
                  onValueChange={handleOnChangePrice}
                  thousandsGroupStyle="thousand"
                  thousandSeparator=","
                  isAllowed={({ value }: { value: string }) => withValueLimitInputAmount(value)}
                />
                <div className="text-black dark:text-white font-semibold ml-[8px] text-base">
                  {getTokenName(nft?.token)}
                </div>
              </div>
            </div>
            <div className="mt-4 text-main text-h9 text-right h-5">{errorMsg && errorMsg}</div>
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
                disabled={!price || !!errorMsg}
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
