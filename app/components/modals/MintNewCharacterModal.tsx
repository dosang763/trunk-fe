 
import BigNumber from "bignumber.js";
import Image from "next/image";
import { BaseHTMLAttributes, useCallback, useContext, useEffect, useMemo } from "react";
import AppContext from "../../contexts/AppContext";
import { mintActions } from "../../features/mint/mintSlice";
import { modalSliceActions } from "../../features/modal/modal";
import { toastMessageActions } from "../../features/toastMessage/toastMessageSlice";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import breedApi from "../../services/query/endpoints/breed";
import { removeEmptyProperties } from "../../utils/common";
import CharacterMintItem from "../CharacterMintItem";
import { Button } from "../bases/Button";
import Modal from "../bases/Modal";

export interface IMintCharacterProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  propsState: {
    onCloseHandler?: () => void;
  };
}

const MintCharacterModal = ({ container, propsState }: IMintCharacterProps) => {
  const { onCloseHandler } = propsState;
  const dispatch = useAppDispatch();
  const [getCharacterList] = breedApi.useLazyGetCharacterListAfterMintQuery();

  const {
    firstCharacterID,
    firstCharacterItem,
    secondCharacterItem,
    mintFee,
    filtersCharacterList: filters,
  } = useAppSelector((state) => state.mint);

  const [breedCharacters, breedCharacterResult] = breedApi.useBreedCharactersMutation();

  const { myProfile } = useAppSelector((state) => state.profile);
  const { userProfile } = myProfile;
  const { lang } = useContext(AppContext).state;

  const isInsufficientBalance = useMemo(() => {
    if (new BigNumber(userProfile?.GTAvailable || "0").lt(mintFee.feeGTMint)) return true;
    if (new BigNumber(userProfile?.RTAvailable || "0").lt(mintFee.feeRTMint)) return true;
    return false;
  }, [mintFee.feeGTMint, mintFee.feeRTMint, userProfile?.GTAvailable, userProfile?.RTAvailable]);

  const handleOnClickCancelButton = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
  }, [dispatch]);

  const handleConfirmMinCharacter = useCallback(() => {
    breedCharacters({
      idNftFirst: Number(firstCharacterID),
      idNftSecond: Number(secondCharacterItem.id),
    });
  }, [breedCharacters, firstCharacterID, secondCharacterItem.id]);

  useEffect(() => {
    if (breedCharacterResult.isSuccess) {
      dispatch(modalSliceActions.shiftFromQueue());
      dispatch(
        modalSliceActions.addToQueue({
          type: "popup/mint-new-character-success",
          propsState: {
            onCloseHandler,
          },
        }),
      );

      const args = removeEmptyProperties({
        page: 1,
        limit: 20,
      });
      getCharacterList(args);
    }
  }, [
    breedCharacterResult.isSuccess,
    dispatch,
    filters.limit,
    filters.page,
    getCharacterList,
    onCloseHandler,
  ]);

  useEffect(() => {
    if (breedCharacterResult.isError) {
      dispatch(modalSliceActions.shiftFromQueue());
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Something went wrong!",
          type: "danger",
        }),
      );
      dispatch(mintActions.setClearSecondCharacterItem());
    }
  }, [breedCharacterResult.error, breedCharacterResult.isError, dispatch]);

  return (
    <Modal container={container} className="lg:w-[780px] lg:h-[700px] lg:overflow-y-hidden">
      <div className="w-full mt-12 px-5 max-h-[80vh] overflow-auto lg:overflow-y-hidden">
        <div className="text-h4 font-semibold text-center text-black mb-10 dark:text-white">
          {lang["mint/mint-new-character"]}
        </div>

        <div className="lg:flex lg:flex-row flex flex-col justify-center lg:gap-10 gap-8">
          <div className="bg-[rgba(170,153,125,0.2) flex justify-center shadow-character-slot rounded-[14px]">
            <CharacterMintItem
              className="w-character-card-w"
              title={firstCharacterItem.nft?.id}
              image={firstCharacterItem.nft?.imageUrl as string}
              level={firstCharacterItem.character?.level}
              // iconRarity={
              //     getRarityCollection(firstCharacterItem.character?.rarity || "")
              //         ?.icon
              // }
              // rarity={getRarity(firstCharacterItem.character?.rarity || "")?.name}
              rarity={firstCharacterItem.character?.rarity || ""}
              mintCount={firstCharacterItem.character?.mintCount}
              totalCount={firstCharacterItem.character?.totalCount}
            />
          </div>
          <div className="flex justify-center w-[35px] grow-0 shrink-0 self-center">
            <Image
              src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/graft-character.svg`}
              alt=""
              width="35px"
              height="35px"
            />
          </div>
          <div className="bg-[rgba(170,153,125,0.2) flex justify-center shadow-character-slot rounded-[14px]">
            <CharacterMintItem
              className="w-character-card-w"
              title={secondCharacterItem.id}
              image={secondCharacterItem.imageUrl as string}
              level={secondCharacterItem.character?.level}
              // iconRarity={
              //     getRarityCollection(secondCharacterItem.character?.rarity || "")
              //         ?.icon
              // }
              // rarity={getRarity(secondCharacterItem.character?.rarity || "")?.name}
              rarity={secondCharacterItem.character?.rarity || ""}
              mintCount={secondCharacterItem.character?.mintCount}
              totalCount={secondCharacterItem.character?.totalCount}
            />
          </div>
        </div>

        <div className="flex mt-7 justify-center">
          <div className="text-h9 flex items-center opacity-30 dark:text-[#898989]">
            {lang["card/price"]}:{" "}
          </div>
          <div className="flex ml-[5px]">
            <div className="w-[20px] grow-0 shrink-0 flex items-center justify-center">
              <Image
                alt=""
                src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/coin.png`}
                width="20px"
                height="20px"
              />
            </div>
            <div className="font-semibold ml-[5px] dark:text-white">
              ({mintFee.feeRTMint} EP + {mintFee.feeGTMint} FLKZ)
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center text-[#FF0505]">
          {isInsufficientBalance && "Insufficient balance"}
        </div>

        <div className="mt-[22px] flex flex-row items-center justify-center w-full mb-5">
          <Button
            className="outlined-gray mr-[7.5px] w-[140px] h-10 dark:border-[#4E5156]"
            onClick={handleOnClickCancelButton}
          >
            {lang["button/cancel"]}
          </Button>
          <Button
            onClick={handleConfirmMinCharacter}
            className="contained-primary ml-[7.5px] w-[140px] h-10"
            disabled={isInsufficientBalance}
          >
            {lang["button/confirm"]}
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default MintCharacterModal;
