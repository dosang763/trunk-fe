import cn from "classnames";
import Head from "next/head";
import Image from "next/image";
import { useRouter } from "next/router";
import React, { useCallback, useContext, useEffect, useMemo, useRef } from "react";
import { TCollectionCharacters, TMintCollectionCharacters } from "../classes/User";
import { ROUTER } from "../constants/route";
import AppContext from "../contexts/AppContext";
import { mintActions } from "../features/mint/mintSlice";
import { modalSliceActions } from "../features/modal/modal";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import breedApi from "../services/query/endpoints/breed";
import characterApi from "../services/query/endpoints/character";
import nftsApi from "../services/query/endpoints/nfts";
import { removeEmptyProperties } from "../utils/common";
import CharacterMintItem from "./CharacterMintItem";
import { Button } from "./bases/Button";
import NoItemsComponent from "./commons/NoItemsComponent";
import ArrowBackWhiteIcon from "./icons/ArrowBackWhiteIcon";
import VariantDisableIcon from "./icons/VariantDisableIcon";
import VariantEnableIcon from "./icons/VarientEnableIcon";
import { MINTORENHANCE, PREVIOUS_PAGE_KEY } from "../features/route/routeSlice";

type Props = {
  className?: string;
};

const MintNewCharacterPage = ({ className }: Props) => {
  const router = useRouter();
  const {
    firstCharacterID,
    secondCharacterID,
    firstCharacterItem,
    secondCharacterItem,
    characterList,
    filtersCharacterList: filters,
  } = useAppSelector((state) => state.mint);
  const { id, secondCharacterId } = router.query;
  const dispatch = useAppDispatch();
  const [getCharacterList, { isFetching }] = characterApi.useLazyGetCharacterMintQuery();
  const [getCharacter] = nftsApi.useLazyGetOneCharacterQuery();
  const mintState = useAppSelector((state) => state.mint);
  const nftState = useAppSelector((state) => state.nft);
  const listRef = useRef<HTMLDivElement>(null);
  const { lang } = useContext(AppContext).state;

  const [getBreedFee] = breedApi.useLazyGetBreedFeeQuery();

  const handleOnBackBtnClicked = useCallback(() => {
    if (!firstCharacterID) {
      router.push(`${ROUTER.MY_COLLECTION}`);
      return;
    }
    const previousPage = localStorage.getItem(PREVIOUS_PAGE_KEY);
    const isMint = localStorage.getItem(MINTORENHANCE);
    if (previousPage && isMint) {
      router.push(previousPage);
      return;
    }
    if (mintState.mintErrorMessage) {
      router.push(`${ROUTER.MY_COLLECTION}`);
      return;
    } else {
      router.push(`${ROUTER.MY_CHARACTER}/${firstCharacterItem.nft?.id}?tab=my-collection`);
      return;
    }
  }, [firstCharacterItem.nft?.id, mintState.mintErrorMessage, router, firstCharacterID]);

  const handleMintNewCharacter = useCallback(() => {
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/mint-new-character",
        propsState: {
          onCloseHandler: () => {
            dispatch(mintActions.clearErrorMessage());
            router.push(`${ROUTER.MY_CHARACTER}/${firstCharacterItem.nft?.id}/mint`);
          },
        },
      }),
    );
  }, [dispatch, firstCharacterItem.nft?.id, router]);

  const renderNftItem = useCallback((item: TCollectionCharacters, index: number) => {
    if (!item.character) return;
    return (
      <CharacterMintItem
        image={item.imageUrl}
        title={item.id}
        level={item.character.level}
        className="lg:mt-10 max-w-[335px] sm:max-w-[265px]"
        // iconRarity={getRarityCollection(item.character.rarity || "")?.icon}
        // rarity={getRarity(item.character?.rarity || "")?.name}
        rarity={item.character?.rarity || ""}
        mintCount={item.character.mintCount}
        totalCount={item.character.totalCount}
        isHover
        id={`character-item-${index}`}
        customClassForImage="!h-[297px] sm:!h-[246px]"
      />
    );
  }, []);

  const isBottom = useCallback((ref: React.RefObject<HTMLDivElement>) => {
    if (!ref.current) {
      return false;
    }
    return ref.current.getBoundingClientRect().bottom <= window.innerHeight - 30;
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (!filters.page) return;
      if (!filters.totalPage) return;
      if (!(filters.page < filters.totalPage)) return;
      if (isFetching) return;
      if (isBottom(listRef)) {
        dispatch(mintActions.handleFilterCharacterList({ page: filters.page + 1 }));
      }
    };
    document.addEventListener("scroll", onScroll);
    return () => document.removeEventListener("scroll", onScroll);
  }, [dispatch, filters.page, filters.totalPage, isBottom, isFetching]);

  const characterListFiltered = useMemo(() => {
    return characterList.filter((item) => {
      if (item.id === Number(id)) return false;
      if (item.id === Number(secondCharacterItem.id)) return false;
      if (item.character) {
        if (item.character.mintCount >= item.character.totalCount) return false;
      }
      if (item.status !== "none") return false;
      return true;
    });
  }, [characterList, id, secondCharacterItem.id]);

  // useEffect(() => {
  //     if (!id) return;
  //     if (characterListFiltered.length) return;

  //     dispatch(mintActions.handlePlusPageFilter());
  // }, [characterListFiltered.length, dispatch, id]);

  useEffect(() => {
    const args = removeEmptyProperties({
      page: filters.page,
      limit: filters.limit,
    });
    getCharacterList(args);
  }, [filters.page, filters.limit, getCharacterList]);

  useEffect(() => {
    dispatch(mintActions.setFirstCharacterId(id as string));
    dispatch(mintActions.setSecondCharacterId(secondCharacterId as string));
  }, [dispatch, id, secondCharacterId]);

  const handleAddCharacterItem = useCallback(
    (item: TCollectionCharacters) => {
      if (!firstCharacterID) {
        router.push(
          `${ROUTER.MY_CHARACTER}/${item.id}/mint${
            secondCharacterItem.id ? `?secondCharacterId=${secondCharacterItem.id}` : ""
          }`,
        );
        return;
      }
      if (firstCharacterItem.character?.mintCount === firstCharacterItem.character?.totalCount)
        return;
      dispatch(mintActions.setSecondCharacterItem(item));
    },
    [
      dispatch,
      firstCharacterItem.character?.mintCount,
      firstCharacterItem.character?.totalCount,
      firstCharacterID,
      secondCharacterItem.id,
      router,
    ],
  );

  useEffect(() => {
    if (mintState.secondCharacterItem.character?.id) {
      getBreedFee({
        countFirst: mintState.firstCharacterItem.character?.mintCount || 0,
        countSecond: mintState.secondCharacterItem.character?.mintCount || 0,
      });
    }
  }, [
    getBreedFee,
    mintState.firstCharacterItem.character?.mintCount,
    mintState.secondCharacterItem.character?.id,
    mintState.secondCharacterItem.character?.mintCount,
  ]);

  const handleDeleteFirstCharacter = useCallback(() => {
    if (firstCharacterItem) {
      router.push(
        `${ROUTER.EMPTY_MINT_CHARACTER}${
          secondCharacterItem.id ? `?secondCharacterId=${secondCharacterItem.id}` : ""
        }`,
      );
    }
  }, [firstCharacterItem, router, secondCharacterItem.id]);

  const handleDeleteSecondCharacter = useCallback(() => {
    if (secondCharacterItem) {
      dispatch(mintActions.setClearSecondCharacterItem());
    }
  }, [dispatch, secondCharacterItem]);

  useEffect(() => {
    (async () => {
      if (firstCharacterID) {
        const resFirst = await getCharacter({
          nftId: firstCharacterID,
          type: "collection",
        });
        if (resFirst.data?.data) dispatch(mintActions.setFirstCharacterItem(resFirst.data.data));
      }

      if (secondCharacterID) {
        const resSecond = await getCharacter({
          nftId: secondCharacterID,
          type: "collection",
        });
        const data = resSecond.data?.data;
        if (data)
          dispatch(
            mintActions.setSecondCharacterItem({
              ...data,
              id: data.nft?.id,
              imageUrl: data.nft?.imageUrl,
              userId: data.user?.id,
              status: data.nft?.status,
              price: data.nft?.price,
              token: data.nft?.token,
              tokenId: data.nft?.tokenId,
              type: data.nft?.type,
            } as TMintCollectionCharacters),
          );
      }
    })();
  }, [dispatch, firstCharacterID, secondCharacterID, getCharacter, nftState.timeStampAction]);

  useEffect(() => {
    return () => {
      dispatch(mintActions.setClearMintCharacter());
      dispatch(mintActions.setClearCharacterList());
      dispatch(mintActions.clearErrorMessage());
    };
  }, [dispatch]);

  const renderBackButton = useCallback(() => {
    return (
      <div
        className="flex tablet-3:pl-[150px] mb-8 cursor-pointer select-none"
        onClick={handleOnBackBtnClicked}
      >
        <ArrowBackWhiteIcon className="w-[26px] h-[26px] mt-9" />
        <span className="text-h7 font-semibold text-white mt-8">
          {lang["comp/minting-character"]}
        </span>
      </div>
    );
  }, [handleOnBackBtnClicked, lang]);

  const renderMintArea = useCallback(() => {
    return (
      <React.Fragment>
        <div className="flex justify-start items-center tablet-3:justify-center gap-8 mb-10 w-full overflow-x-auto overflow-y-hidden px-6 tablet-3:px-0">
          <div
            className={cn(
              "relative flex justify-center items-center shrink-0 grow-0",
              "w-character-container-w lg:h-[395px]",
              "bg-[rgba(170,153,125,0.2)] dark:bg-[rgba(35, 35, 35, 0.5)] shadow-character-slot rounded-[14px] bg-cover bg-center",
              "flex justify-center items-center",
            )}
          >
            {firstCharacterItem.character?.id ? (
              <div onClick={handleDeleteFirstCharacter} className="absolute w-character-card-w">
                <CharacterMintItem
                  className="h-[380px]"
                  image={firstCharacterItem.nft?.imageUrl}
                  title={firstCharacterItem.nft?.id}
                  level={firstCharacterItem.character?.level}
                  // iconRarity={
                  //     getRarityCollection(firstCharacterItem.character?.rarity || "")
                  //         ?.icon
                  // }
                  // rarity={getRarity(firstCharacterItem.character?.rarity || "")?.name}
                  rarity={firstCharacterItem.character?.rarity || ""}
                  mintCount={firstCharacterItem.character?.mintCount}
                  totalCount={firstCharacterItem.character?.totalCount}
                  isSimpleHover
                />
              </div>
            ) : (
              <div className="absolute w-character-card-w h-[380px] bg-[#988E7E] rounded-xl flex justify-center items-center">
                <Image
                  src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/add-card.svg`}
                  alt=""
                  width="65px"
                  height="65px"
                />
              </div>
            )}
          </div>
          <div className="w-[35px] grow-0 shrink-0 flex items-center justify-center">
            <Image
              src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/graft-character.svg`}
              alt=""
              width="35px"
              height="35px"
            />
          </div>
          <div className="relative flex justify-center items-center w-[275px] lg:h-[395px] bg-[rgba(170,153,125,0.2)] shadow-character-slot rounded-[14px] shrink-0 grow-0">
            {secondCharacterItem.id ? (
              <div onClick={handleDeleteSecondCharacter} className="absolute w-character-card-w">
                <CharacterMintItem
                  className="h-[380px]"
                  title={secondCharacterItem.id}
                  image={secondCharacterItem.imageUrl as string}
                  level={secondCharacterItem.character?.level}
                  // iconRarity={
                  //     getRarityCollection(
                  //         secondCharacterItem.character?.rarity || ""
                  //     )?.icon
                  // }
                  // rarity={
                  //     getRarity(secondCharacterItem.character?.rarity || "")?.name
                  // }
                  rarity={secondCharacterItem.character?.rarity}
                  mintCount={secondCharacterItem.character?.mintCount}
                  totalCount={secondCharacterItem.character?.totalCount}
                  isSimpleHover
                />
              </div>
            ) : (
              <div className="absolute w-character-card-w h-[380px] bg-[#988E7E] rounded-xl flex justify-center items-center">
                <Image
                  src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/add-card.svg`}
                  alt=""
                  width="65px"
                  height="65px"
                />
              </div>
            )}
          </div>
          <div className="flex justify-center items-center w-[40px] grow-0 shrink-0">
            <Image
              src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/right-arrow.png`}
              alt=""
              width="40px"
              height="40px"
            />
          </div>

          <div className="grow-0 shrink-0 relative flex justify-center items-center w-character-container-w h-[395px] bg-[rgba(170,153,125,0.2)] shadow-character-slot rounded-[14px] overflow-visible">
            <div className="absolute w-character-card-w h-[380px] bg-[#988E7E] rounded-xl flex justify-center items-center z-10">
              <div className="absolute">
                <Image
                  src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/question-card.svg`}
                  alt=""
                  width="65px"
                  height="65px"
                />
              </div>
            </div>
            <div
              className="absolute top-0 left-0 bottom-0 right-0 bg-contain bg-no-repeat bg-center scale-[1.4] animate-pulse"
              style={{
                backgroundImage: `url(${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/light-effect.svg)`,
              }}
            ></div>
            <div
              className="absolute top-0 left-0 bottom-0 right-0 bg-contain bg-no-repeat bg-center scale-[1.4] animate-pulse"
              style={{
                backgroundImage: `url(${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/spark-effect.svg')`,
              }}
            ></div>
          </div>
        </div>
        {firstCharacterID && secondCharacterItem.id ? (
          <div className="flex justify-center mb-9 items-center">
            <Button
              onClick={handleMintNewCharacter}
              className="contained-primary w-full lg:w-character-card-w"
            >
              <VariantEnableIcon className="w-[22px] h-[22px]" />
              <div className="ml-2 text-white">
                {lang["button/mint"]} ({mintState.mintFee.feeRTMint} EP +{" "}
                {mintState.mintFee.feeGTMint} FLKZ)
              </div>
            </Button>
          </div>
        ) : (
          <div className="flex justify-center mb-9">
            <Button
              onClick={handleMintNewCharacter}
              className="contained-secondary w-full lg:w-character-card-w"
              disabled
            >
              <VariantDisableIcon />
              <div className="ml-2 text-[#555555]/50">{lang["button/mint"]}</div>
            </Button>
          </div>
        )}
      </React.Fragment>
    );
  }, [
    firstCharacterID,
    firstCharacterItem.character?.level,
    firstCharacterItem.character?.mintCount,
    firstCharacterItem.character?.rarity,
    firstCharacterItem.character?.totalCount,
    firstCharacterItem.character?.id,
    firstCharacterItem.nft?.id,
    firstCharacterItem.nft?.imageUrl,
    handleDeleteFirstCharacter,
    handleDeleteSecondCharacter,
    handleMintNewCharacter,
    lang,
    mintState.mintFee.feeGTMint,
    mintState.mintFee.feeRTMint,
    secondCharacterItem.character?.level,
    secondCharacterItem.character?.mintCount,
    secondCharacterItem.character?.rarity,
    secondCharacterItem.character?.totalCount,
    secondCharacterItem.id,
    secondCharacterItem.imageUrl,
  ]);

  const renderCharacterListPanel = useCallback(() => {
    return (
      <div className={cn("py-12 px-6 lg:px-36 bg-[#F8F8F8] dark:bg-[#0f0f0f]", className)}>
        <div className="text-h6 font-semibold dark:text-white mb-8 lg:mb-0">
          {lang["comp/your-characters"]}
        </div>
        {characterListFiltered.length > 0 && (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fill,minmax(303px,5fr))] lg:-mx-5 gap-10 lg:gap-0"
            ref={listRef}
          >
            {characterListFiltered.map((item, index) => (
              <div
                onClick={() => handleAddCharacterItem(item)}
                key={index}
                className="flex justify-center lg:px-5"
              >
                {renderNftItem(item, index)}
              </div>
            ))}
          </div>
        )}
        {!isFetching && characterListFiltered.length === 0 && (
          <div className="mt-28">
            <NoItemsComponent
              classNameImage="w-[100px] lg:w-[150px] mt-[30px]"
              description={
                filters.keyword
                  ? `${lang["profile/no-items-found"]}`
                  : `${lang["comp/no-characters-with"]}`
              }
            />
          </div>
        )}
        {isFetching && (
          <div className="flex flex-col flex-grow justify-center items-center lg:h-full">
            <div className="w-icon-2xl h-icon-2xl animate-spin rounded-full border-4 border-white border-t-4 border-t-red-500"></div>
          </div>
        )}
      </div>
    );
  }, [
    characterListFiltered,
    className,
    filters.keyword,
    handleAddCharacterItem,
    isFetching,
    lang,
    renderNftItem,
  ]);

  return (
    <>
      <Head>
        <title>{lang["comp/mint-character"]} - SGTFT</title>
      </Head>
      <div className="flex flex-col bg-[#59544D] dark:bg-dark-01 lg:height-[520px] px-6 tablet-3:px-0">
        {renderBackButton()}
        {renderMintArea()}
      </div>
      {renderCharacterListPanel()}
    </>
  );
};

export default MintNewCharacterPage;
