import cn from "classnames";
import Link from "next/link";
import React, { useCallback, useContext, useEffect, useMemo, useState } from "react";
import { TOfferRecord } from "../classes/History";
import { EnumRarity } from "../classes/Marketplace";
import { TIconSocial } from "../classes/Social";
import { listLoginSNS } from "../config/social";
import AppContext from "../contexts/AppContext";
import { modalSliceActions } from "../features/modal/modal";
import { MINTORENHANCE } from "../features/route/routeSlice";
import { toastMessageActions } from "../features/toastMessage/toastMessageSlice";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import characterApi from "../services/query/endpoints/character";
import nftsApi from "../services/query/endpoints/nfts";
import userApi from "../services/query/endpoints/user";
import { getTokenIcon, getTokenName } from "../utils/common";
import { formatIntBalance, formatTimeCount } from "../utils/format";
import { Button } from "./bases/Button";
import Panel from "./commons/Panel";
import Rarity from "./commons/Rarity";
import EnergyIcon from "./icons/EnergyIcon";
import ShoppingCart from "./icons/ShoppingCart";
import StarEmpty from "./icons/StarIcon";
import VariantIcon from "./icons/VariantIcon";
interface Props {
  className?: string;
}

const CharacterCardMarketplacePanel = ({ className }: Props) => {
  const dispatch = useAppDispatch();
  const { characterDetail, levelInformation } = useAppSelector((state) => state.character);
  const {
    myProfile: { userProfile },
  } = useAppSelector((state) => state.profile);
  const permissionState = useAppSelector((state) => state.auth);
  const mintState = useAppSelector((state) => state.mint);
  const { offerList } = useAppSelector((state) => state.history);
  const { character, nft, user, config } = characterDetail;
  const [userOffer, setUserOffer] = useState<TOfferRecord>();
  const [finishLevelUpTime, setFinishLevelUpTime] = useState<number>(0);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [getCharacter] = nftsApi.useLazyGetOneCharacterQuery();
  const [getSlotStatus] = characterApi.useLazyGetCharacterSlotStatusQuery();
  const [getPermission] = userApi.useLazyGetUserPermissionQuery();
  const [getMintable] = characterApi.useLazyGetCharacterMintableQuery();
  const { lang } = useContext(AppContext).state;
  const [iconSocial, setIconSocial] = useState<TIconSocial | null>();

  const nextLevel = useMemo(() => {
    if (character && character?.level < levelInformation.maxLevel) {
      return levelInformation.levels.find((item) => item.level === character.level + 1);
    } else return null;
  }, [character, levelInformation]);

  const handleOpenConfirmPurchaseModal = useCallback(() => {
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/confirm-character-purchase",
        propsState: characterDetail,
      }),
    );
  }, [dispatch, characterDetail]);

  const handleOpenMakeOfferModal = useCallback(() => {
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/make-character-offer",
        propsState: characterDetail,
      }),
    );
  }, [dispatch, characterDetail]);

  const handleOpenConfirmSellingModal = useCallback(() => {
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/selling-character",
        propsState: characterDetail,
      }),
    );
  }, [dispatch, characterDetail]);

  const handleOpenAbortSellingModal = useCallback(() => {
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/abort-selling",
        propsState: {
          id: nft?.id,
          nftType: "Character",
        },
      }),
    );
  }, [dispatch, nft?.id]);

  const handleOpenCancelOfferModal = useCallback(() => {
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/cancel-offer",
        propsState: {
          ...userOffer,
          nftId: nft?.id,
          type: "Character",
        },
      }),
    );
  }, [dispatch, nft?.id, userOffer]);

  const handleOpenLevelUpCharacterModal = useCallback(() => {
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/levelup-character",
        propsState: nextLevel,
      }),
    );
  }, [dispatch, nextLevel]);

  useEffect(() => {
    if (!userProfile?.id) return;

    const offerOfUser = offerList?.find((item) => item.user?.id === userProfile?.id);
    setUserOffer(offerOfUser);
  }, [offerList, userProfile?.id]);

  useEffect(() => {
    if (!character?.finishLevelUpAt) return;

    const intervalTime = setInterval(() => {
      const expired = Number(character?.finishLevelUpAt) - Date.now();

      if ((expired < 0 && expired > -1000) || (expired < 0 && nft?.status === "level_up")) {
        setIsProcessing(true);
        setFinishLevelUpTime(0);
        clearInterval(intervalTime);
        return;
      } else if (expired > 0) {
        setFinishLevelUpTime(expired / 1000);
      } else return;
    }, 1000);

    return () => {
      clearInterval(intervalTime);
    };
  }, [character?.finishLevelUpAt, getCharacter, nft?.id, dispatch, nextLevel?.level, nft?.status]);

  useEffect(() => {
    if (!isProcessing) return;

    const interval = setInterval(() => {
      getCharacter({
        nftId: nft?.id as number,
        type: "collection",
      });
    }, 10000);

    if (isProcessing && nft?.status !== "level_up") {
      setIsProcessing(false);
      clearInterval(interval);
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Level up successfully.",
          description: `Your character ${nft?.id} has been upgraded to level ${character?.level}`,
          type: "success",
        }),
      );
      getSlotStatus(nft?.id as number);
    }

    return () => {
      clearInterval(interval);
    };
  }, [dispatch, getCharacter, isProcessing, character?.level, nft?.id, nft?.status, getSlotStatus]);

  useEffect(() => {
    getPermission(undefined);
  }, [getPermission]);

  useEffect(() => {
    if (userProfile?.id && Number(character?.id)) {
      getMintable(Number(character?.id));
    }
  }, [character?.id, getMintable, mintState.mintable, userProfile?.id]);

  const renderBusinessButton = useCallback(() => {
    if (nft?.status === "on_sale") {
      return (
        <Button className="contained-primary w-full mt-8" onClick={handleOpenAbortSellingModal}>
          <div>{lang["common/abort-selling-on-market"]}</div>
        </Button>
      );
    }

    return (
      <Button
        className="contained-primary w-full mt-8 stroke-primary-btn"
        onClick={handleOpenConfirmSellingModal}
        disabled={
          nft?.status === "level_up" ||
          nft?.status === "claim" ||
          nft?.status === "withdraw" ||
          permissionState.authPermission?.listCharacter === false
        }
      >
        <ShoppingCart />
        <div className="ml-2">{lang["comp/selling-on-market"]}</div>
      </Button>
    );
  }, [
    handleOpenAbortSellingModal,
    handleOpenConfirmSellingModal,
    lang,
    nft?.status,
    permissionState.authPermission?.listCharacter,
  ]);

  const renderLevelUpButton = useCallback(() => {
    if (nft?.status === "on_sale") return;
    if (nft?.status === "level_up") {
      return (
        <Button
          className="contained-primary w-full mt-4 fill-primary-btn cursor-default"
          // disabled={isProcessing}
        >
          {isProcessing ? (
            `${lang["comp/processing"]}`
          ) : (
            <>
              <EnergyIcon />
              <div className="ml-2">
                {lang["comp/leveling-up"]} -{" "}
                {finishLevelUpTime ? formatTimeCount(finishLevelUpTime) : "00:00:00"}
              </div>
            </>
          )}
        </Button>
      );
    }
    return (
      <Button
        className="contained-primary w-full mt-4 fill-primary-btn"
        onClick={handleOpenLevelUpCharacterModal}
        disabled={
          nft?.status === "claim" ||
          config?.tokenTypeEarning === "1" ||
          !nextLevel ||
          nft?.status === "withdraw" ||
          permissionState.authPermission?.levelUpCharacter === false
        }
      >
        <EnergyIcon />
        <div className="ml-2">
          {nextLevel
            ? `${lang["rte/level-up"]} - ${Number(nextLevel?.rtCost || 0)} EP & 
            ${Number(nextLevel?.gtCost || 0)} FLKZ`
            : `${lang["rte/level-up"]}`}
        </div>
      </Button>
    );
  }, [
    config?.tokenTypeEarning,
    finishLevelUpTime,
    handleOpenLevelUpCharacterModal,
    isProcessing,
    lang,
    nextLevel,
    nft?.status,
    permissionState.authPermission?.levelUpCharacter,
  ]);

  const handleLocalPreviousPage = useCallback(() => {
    localStorage.removeItem(MINTORENHANCE);
  }, []);

  const renderMintButton = useCallback(() => {
    if (nft?.status === "on_sale") return;
    return (
      <Link href={`/my-profile/character/${nft?.id}/mint`}>
        <Button
          className="contained-secondary w-full mt-4 fill-secondary-btn"
          disabled={
            nft?.status === "claim" ||
            nft?.status === "level_up" ||
            character?.mintCount === character?.totalCount ||
            nft?.status === "withdraw" ||
            !permissionState.authPermission?.minting ||
            !mintState.mintable
          }
          onClick={handleLocalPreviousPage}
        >
          <VariantIcon />
          <div className="ml-2">{`${lang["button/mint"]} (${character?.mintCount}/${character?.totalCount})`}</div>
        </Button>
      </Link>
    );
  }, [
    character?.mintCount,
    character?.totalCount,
    lang,
    mintState.mintable,
    nft?.id,
    nft?.status,
    permissionState.authPermission?.minting,
    handleLocalPreviousPage,
  ]);

  const renderEnhanceButton = useCallback(() => {
    if (nft?.status === "on_sale") return;
    return (
      <Link href={`/my-profile/character/${nft?.id}/enhance`}>
        <Button
          className="contained-secondary w-full mt-4 fill-secondary-btn"
          disabled={
            nft?.status === "claim" ||
            nft?.status === "level_up" ||
            character?.rarity === EnumRarity.legendary ||
            nft?.status === "withdraw"
          }
          onClick={handleLocalPreviousPage}
        >
          <StarEmpty />
          <div className="ml-2">{lang["button/enhance"]}</div>
        </Button>
      </Link>
    );
  }, [character?.rarity, lang, nft?.id, nft?.status, handleLocalPreviousPage]);

  const renderBuyButton = useCallback(() => {
    if (nft?.status !== "on_sale") return;
    return (
      <Button
        className="contained-primary w-full mt-8 stroke-primary-btn"
        onClick={handleOpenConfirmPurchaseModal}
        disabled={permissionState.authPermission?.purchaseCharacter === false}
      >
        <ShoppingCart />
        <div className="ml-2">
          {lang["button/buy-with"]} {formatIntBalance(nft?.price)} {getTokenName(nft?.token || "")}
        </div>
      </Button>
    );
  }, [
    handleOpenConfirmPurchaseModal,
    lang,
    nft?.price,
    nft?.status,
    nft?.token,
    permissionState.authPermission?.purchaseCharacter,
  ]);

  const renderOfferButton = useCallback(() => {
    if (nft?.status !== "on_sale") return;
    if (!nft?.availableOffer) return;
    return userOffer ? (
      <Button
        className="contained-secondary w-full mt-4 fill-secondary-btn"
        onClick={handleOpenCancelOfferModal}
        disabled={!nft?.availableOffer}
      >
        <VariantIcon />
        <div className="ml-2">{lang["button/cancel-offer"]}</div>
      </Button>
    ) : (
      <Button
        className="contained-secondary w-full mt-4 fill-secondary-btn"
        onClick={handleOpenMakeOfferModal}
        disabled={permissionState.authPermission?.makeCharacterOffer === false}
      >
        <VariantIcon />
        <div className="ml-2">{lang["button/make-an-offer"]}</div>
      </Button>
    );
  }, [
    handleOpenCancelOfferModal,
    handleOpenMakeOfferModal,
    lang,
    nft?.availableOffer,
    nft?.status,
    permissionState.authPermission?.makeCharacterOffer,
    userOffer,
  ]);

  const renderButtonComponent = useCallback(() => {
    if (userProfile?.id && user?.id === userProfile?.id) {
      return (
        <React.Fragment>
          {renderBusinessButton()}
          {renderLevelUpButton()}
          {renderMintButton()}
          {renderEnhanceButton()}
        </React.Fragment>
      );
    } else {
      return (
        <React.Fragment>
          {renderBuyButton()}
          {renderOfferButton()}
        </React.Fragment>
      );
    }
  }, [
    renderBusinessButton,
    renderBuyButton,
    renderEnhanceButton,
    renderLevelUpButton,
    renderMintButton,
    renderOfferButton,
    user?.id,
    userProfile?.id,
  ]);

  useEffect(() => {
    if (!userProfile?.social) return;
    const icon = listLoginSNS.find((item) => item.type === userProfile?.social.type);
    if (icon) setIconSocial(icon);
    else setIconSocial(null);
  }, [userProfile?.social, userProfile?.social?.type]);

  return (
    <Panel className={`!rounded-none md:!rounded-[10px] relative md:px-4 pb-10 h-fit ${className}`}>
      <div
        className={cn(
          "md:rounded-[10px] w-full h-[337px] lg:h-[441px]",
          "-mt-28 shadow-xl border-slate-300 dark:border-slate-900 lg:mt-0",
          "bg-cover bg-no-repeat bg-center md:rounded-b-none",
        )}
        style={{ backgroundImage: `url(${nft?.imageUrl})` }}
      ></div>
      <div className="px-[20px] lg:px-[30px] mt-5">
        <div className="flex flex-row items-start justify-between mb-5">
          <div className="text-h3 leading-[30px] font-semibold dark:text-white">#{nft?.id}</div>
          <div className="flex flex-row right-0 gap-3 flex-wrap justify-end">
            <div className="ml-3 bg-[#EEEEEE] dark:bg-white/10 rounded-full py-1 px-3 font-bold text-black dark:text-white text-h9 h-fit">
              Lvl {character?.level}
            </div>
            <Rarity
              type={character?.rarity || ""}
              customTextInside="!text-h9"
              customClass="!pl-[15px] !pr-[10px]"
            />
            {userProfile?.id && user?.id === userProfile?.id && (
              <>
                {nft?.status === "on_sale" && (
                  <div className="py-1 px-2 flex flex-row items-center rounded-md bg-secondary-1 gap-1">
                    <div className="text-white text-h9 font-semibold">
                      {`${formatIntBalance(nft?.price)} ${getTokenName(nft?.token)}`}
                    </div>
                    <div className="w-4 h-4">{getTokenIcon(nft?.token)}</div>
                  </div>
                )}
                {nft?.status === "claim" && (
                  <div className="text-caption-3 py-1 px-2 bg-secondary-2 rounded-md ml-1 text-white">
                    {lang["comp/in-claim-request"]}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
        {user && (
          <div className="flex gap-[12px]">
            <div className="flex justify-center items-center bg-black/70 text-[18px] leading-[18px] rounded-[50%] w-[40px] h-[40px] text-base font-semibold text-white">
              {!user.social ? (
                <p>{user.email.slice(0, 1).toUpperCase()}</p>
              ) : (
                <>{iconSocial && <div className={iconSocial.class}>{iconSocial.icon}</div>}</>
              )}
            </div>
            <div className="flex flex-col">
              <div className="text-[#00000080] dark:text-white text-[14px] leading-[18px]">
                {lang["comp/owner"]}
              </div>
              <div className="text-[18px] leading-[25px] dark:text-white">{user.email}</div>
            </div>
          </div>
        )}

        {renderButtonComponent()}
      </div>
    </Panel>
  );
};

export default CharacterCardMarketplacePanel;
