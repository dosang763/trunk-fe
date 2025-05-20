import { default as classNames, default as cn } from "classnames";
import Head from "next/head";
import Image from "next/image";
import { useRouter } from "next/router";
import React, { useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { TCollectionCharacters } from "../classes/User";
import { ROUTER } from "../constants/route";
import AppContext from "../contexts/AppContext";
import { characterEnhanceActions } from "../features/characterEnhance/characterEnhanceSlice";
import { modalSliceActions } from "../features/modal/modal";
import { MINTORENHANCE, PREVIOUS_PAGE_KEY } from "../features/route/routeSlice";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import characterApi from "../services/query/endpoints/character";
import nftsApi from "../services/query/endpoints/nfts";
import { removeEmptyProperties } from "../utils/common";
import CharacterEnhanceItem from "./CharacterEnhanceItem";
import { Button } from "./bases/Button";
import NoItemsComponent from "./commons/NoItemsComponent";
import ArrowBackWhiteIcon from "./icons/ArrowBackWhiteIcon";
import StarEmpty from "./icons/StarEmpty";
import StarEmptyEnable from "./icons/StarEmptyEnable";

type Props = {
  className?: string;
};

export const EnhanceCharacterPage = ({ className }: Props) => {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const {
    firstCharacterID,
    firstCharacterItem,
    charactersSelected,
    filtersCharacterList: filters,
    characterList,
  } = useAppSelector((state) => state.characterEnhance);
  const { id } = router.query;

  const [getCharacterList, { isFetching }] = characterApi.useLazyGetCharacterEnhanceQuery();
  const [getCharacter] = nftsApi.useLazyGetOneCharacterQuery();
  const { lang } = useContext(AppContext).state;

  const { characterDetail } = useAppSelector((state) => state.character);

  const { nft } = characterDetail;
  const nftState = useAppSelector((state) => state.nft);

  const listRef = useRef<HTMLDivElement>(null);

  const enhanceState = useAppSelector((state) => state.characterEnhance);

  const [isEnhancing, setIsEnhancing] = useState<boolean>(false);

  const characterListFiltered = useMemo(() => {
    return characterList.filter((item) => {
      if (item.id === Number(id)) return false;
      if (charactersSelected.filter((char) => char.id === item.id).length > 0) return false;
      if (
        firstCharacterItem.character?.rarity &&
        item.character?.rarity !== firstCharacterItem.character?.rarity
      )
        return false;
      if (item.character?.rarity === "4") return false;
      return true;
    });
  }, [characterList, charactersSelected, firstCharacterItem.character?.rarity, id]);

  const handleOpenEnhanceCharacter = useCallback(() => {
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/enhance-character",
        propsState: {
          onConfirmHandler: () => setIsEnhancing(true),
          onCloseHandler: () => {
            setIsEnhancing(false);
            dispatch(characterEnhanceActions.clearErrorMessage());
            router.push(ROUTER.EMPTY_ENHANCE_CHARACTER);
          },
        },
      }),
    );
  }, [dispatch, router]);

  const handleAddCharacterItem = useCallback(
    (item: TCollectionCharacters) => {
      if (!firstCharacterID) {
        router.push(`${ROUTER.MY_CHARACTER}/${item.id}/enhance`);
        return;
      }
      if (charactersSelected.length === 4) return;
      dispatch(characterEnhanceActions.setCharactersSlot(item));
    },
    [firstCharacterID, router, dispatch, charactersSelected.length],
  );

  const handleDeleteFirstCharacter = useCallback(() => {
    if (firstCharacterItem) {
      router.push(`${ROUTER.EMPTY_ENHANCE_CHARACTER}`);
    }
  }, [firstCharacterItem, router]);

  const handleUnSelectCharacterSlot = useCallback(
    (items: TCollectionCharacters) => {
      if (items) {
        dispatch(characterEnhanceActions.setUnSelectCharacterSlot(items.id));
      } else return;
    },
    [dispatch],
  );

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
    if (enhanceState.enhanceErrorMessage) {
      router.push(`${ROUTER.MY_COLLECTION}`);
      return;
    } else {
      router.push(`${ROUTER.MY_CHARACTER}/${nft?.id}`);
      return;
    }
  }, [enhanceState.enhanceErrorMessage, nft?.id, router, firstCharacterID]);

  const renderNftItem = useCallback((item: TCollectionCharacters, index: number) => {
    if (!item.character) return;
    return (
      <CharacterEnhanceItem
        image={item.imageUrl}
        title={item.id}
        level={item.character.level}
        className="mt-10 max-w-[335px] sm:max-w-[265px]"
        // iconRarity={getRarityCollection(item.character?.rarity || "")?.icon}
        // rarity={getRarity(item.character?.rarity || "")?.name}
        rarity={item.character?.rarity}
        isHover
        isId
        heightCharacter
        id={`character-item-${index}`}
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
        dispatch(characterEnhanceActions.handleFilterCharacterList({ page: filters.page + 1 }));
      }
    };
    document.addEventListener("scroll", onScroll);
    return () => document.removeEventListener("scroll", onScroll);
  }, [dispatch, filters.page, filters.totalPage, isBottom, isFetching]);

  useEffect(() => {
    if (!id) return;
    if (characterListFiltered.length) return;

    dispatch(characterEnhanceActions.handlePlusPageFilter());
  }, [dispatch, id, characterListFiltered.length, characterList.length]);

  useEffect(() => {
    const args = removeEmptyProperties({
      page: filters.page,
      limit: filters.limit,
    });
    getCharacterList(args);
  }, [filters.page, filters.limit, getCharacterList]);

  useEffect(() => {
    dispatch(characterEnhanceActions.setFirstCharacterId(id as string));
  }, [dispatch, id]);

  useEffect(() => {
    if (!firstCharacterID || isEnhancing) return;
    getCharacter({
      nftId: firstCharacterID,
      type: "collection",
    });
  }, [firstCharacterID, getCharacter, nftState.timeStampAction, isEnhancing]);

  useEffect(() => {
    return () => {
      dispatch(characterEnhanceActions.setDefaultEnhanceCharacter());
      dispatch(characterEnhanceActions.setClearCharacterList());
      dispatch(characterEnhanceActions.clearErrorMessage());
    };
  }, [dispatch]);

  const renderBackButton = useCallback(() => {
    return (
      <div
        onClick={handleOnBackBtnClicked}
        className="flex 3xl:pl-[150px] mb-7 cursor-pointer select-none"
      >
        <ArrowBackWhiteIcon className="w-[26px] h-[26px] mt-9" />
        <span className="text-h7 font-semibold text-white mt-8">
          {lang["modal/enhance-character"]}
        </span>
      </div>
    );
  }, [handleOnBackBtnClicked, lang]);

  const renderEnhanceArea = useCallback(() => {
    return (
      <React.Fragment>
        <div className="flex justify-start 3xl:justify-center gap-2 mb-8 w-full overflow-x-auto overflow-y-hidden px-6 3xl:px-0 lg:scrollbar-thin">
          <div
            className={cn(
              "relative flex justify-center items-center shrink-0 grow-0",
              "w-[200px] lg:h-[325px] bg-cover bg-center",
              "bg-[rgba(170,153,125,0.2)] shadow-character-slot rounded-[14px]",
              "dark:bg-[rgba(35, 35, 35, 0.5)]",
            )}
          >
            <div className="absolute w-[190px] h-[310px] bg-[#988E7E] rounded-xl flex justify-center items-center">
              {firstCharacterItem.character?.id ? (
                <div onClick={handleDeleteFirstCharacter} className="w-full h-full">
                  <CharacterEnhanceItem
                    className="h-[310px]"
                    title={firstCharacterItem.nft?.id}
                    level={firstCharacterItem.character?.level}
                    // iconRarity={
                    //     getRarityCollection(
                    //         firstCharacterItem.character?.rarity || ""
                    //     )?.icon
                    // }
                    // rarity={
                    //     getRarity(firstCharacterItem.character?.rarity || "")?.name
                    // }
                    rarity={firstCharacterItem.character?.rarity}
                    image={firstCharacterItem.nft?.imageUrl}
                    isId
                  />
                </div>
              ) : (
                <div className="absolute">
                  <Image
                    src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/add-card.svg`}
                    alt=""
                    width="65px"
                    height="65px"
                  />
                </div>
              )}
            </div>
          </div>
          {[...charactersSelected, ...Array(4)].slice(0, 4).map((characterItem, characterIndex) => {
            return (
              <div
                key={characterIndex}
                onClick={() => handleUnSelectCharacterSlot(characterItem)}
                className={cn(
                  "relative flex justify-center items-center shrink-0 grow-0",
                  "bg-[rgba(170,153,125,0.2)] shadow-character-slot rounded-[14px]",
                  "w-[200px] h-[325px]",
                )}
              >
                {characterItem ? (
                  <CharacterEnhanceItem
                    className="h-[310px]"
                    title={characterItem.id}
                    level={characterItem.character?.level}
                    // iconRarity={
                    //     getRarityCollection(
                    //         characterItem.character?.rarity || ""
                    //     )?.icon
                    // }
                    // rarity={
                    //     getRarity(characterItem.character?.rarity || "")
                    //         ?.name
                    // }
                    rarity={characterItem.character?.rarity}
                    image={characterItem.imageUrl}
                    isId
                  />
                ) : (
                  <div className="absolute w-[190px] h-[310px] bg-[#988E7E] rounded-xl flex justify-center items-center">
                    <Image
                      src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/add-card.svg`}
                      alt=""
                      width="65px"
                      height="65px"
                    />
                  </div>
                )}
              </div>
            );
          })}

          <div className="flex justify-center items-center w-[40px] grow-0 shrink-0">
            <Image
              src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/right-arrow.png`}
              alt=""
              width="40px"
              height="40px"
            />
          </div>

          <div
            className={classNames(
              "grow-0 shrink-0 relative flex justify-center items-center",
              "w-[200px] h-[325px]",
              "bg-[rgba(170,153,125,0.2)] shadow-character-slot rounded-[14px] overflow-visible",
            )}
          >
            <div className="absolute w-[190px] h-[310px] bg-[#988E7E] rounded-xl flex justify-center items-center z-10">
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
              className="absolute top-0 left-0 bottom-0 right-0 bg-contain bg-no-repeat bg-center scale-[1.5] animate-pulse"
              style={{
                backgroundImage: `url(${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/light-effect.svg)`,
              }}
            ></div>
            <div
              className="absolute top-0 left-0 bottom-0 right-0 bg-contain bg-no-repeat bg-center scale-[1.6] animate-pulse"
              style={{
                backgroundImage: `url(${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/svg/spark-effect.svg)`,
              }}
            ></div>
          </div>
        </div>

        {firstCharacterID && charactersSelected.length === 4 ? (
          <div className="flex justify-center mb-14">
            <Button
              onClick={handleOpenEnhanceCharacter}
              className="contained-primary w-full lg:w-character-card-w"
            >
              <StarEmptyEnable />
              <div className="ml-2 text-white text-h8">{lang["button/enhance"]}</div>
            </Button>
          </div>
        ) : (
          <div className="flex justify-center mb-14">
            <Button className="contained-secondary w-full lg:w-character-card-w" disabled>
              <StarEmpty />
              <div className="ml-2 text-[#555555]/50 text-h8">{lang["button/enhance"]}</div>
            </Button>
          </div>
        )}
      </React.Fragment>
    );
  }, [
    charactersSelected,
    firstCharacterID,
    firstCharacterItem.character?.id,
    firstCharacterItem.character?.level,
    firstCharacterItem.character?.rarity,
    firstCharacterItem.nft?.id,
    firstCharacterItem.nft?.imageUrl,
    handleOpenEnhanceCharacter,
    handleUnSelectCharacterSlot,
    handleDeleteFirstCharacter,
    lang,
  ]);

  const renderCharacterListPanel = useCallback(() => {
    return (
      <div className={cn("py-12 px-6 lg:px-36 bg-[#F8F8F8] dark:bg-[#0F0F0F]", className)}>
        <div className="text-h4 font-semibold dark:text-white mb-8 lg:mb-0">
          {lang["comp/your-characters"]}
        </div>
        <div className={classNames("h-full")}>
          {characterListFiltered.length > 0 && !isEnhancing && (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fill,minmax(303px,5fr))] lg:mx-5"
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
        </div>
        {!isFetching && characterListFiltered.length === 0 && !isEnhancing && (
          <NoItemsComponent
            classNameImage="w-[80px] lg:w-[150px] mt-[30px]"
            description={
              filters.keyword
                ? `${lang["profile/no-items-found"]}`
                : `${lang["comp/no-character-rarity"]}`
            }
          />
        )}
        {(isFetching || isEnhancing) && (
          <div className="flex flex-col flex-grow justify-center items-center lg:h-full">
            <div className="w-icon-2xl h-icon-2xl animate-spin rounded-full border-4 border-white border-t-4 border-t-red-500"></div>
          </div>
        )}
      </div>
    );
  }, [
    className,
    lang,
    characterListFiltered,
    isFetching,
    filters.keyword,
    renderNftItem,
    handleAddCharacterItem,
    isEnhancing,
  ]);

  return (
    <div>
      <Head>
        <title>{lang["modal/enhance-character"]} - TOO3</title>
      </Head>
      <div className="flex flex-col bg-[#59544D] dark:bg-dark-01 3xl:height-[520px] px-6 3xl:px-0">
        {renderBackButton()}
        {renderEnhanceArea()}
      </div>
      {renderCharacterListPanel()}
    </div>
  );
};
