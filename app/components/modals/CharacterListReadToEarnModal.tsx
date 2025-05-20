import React, {
  BaseHTMLAttributes,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { TActivateCharacterReturn } from "../../classes/Character";
import AppContext from "../../contexts/AppContext";
import { modalSliceActions } from "../../features/modal/modal";
import { readToEarnActions } from "../../features/readToEarn/readToEarnSlice";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import characterApi from "../../services/query/endpoints/character";
import { Button } from "../bases/Button";
import Modal from "../bases/Modal";
import CharacterReadToEarnItem from "./CharacterItemReadToEarn";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { useWindowResizeMobile } from "../../hooks/useWindowResizeMobile";

export interface ICharacterListReadToEarnModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
}

export default function CharacterListReadToEarnModal({
  container,
}: ICharacterListReadToEarnModalProps): React.ReactElement {
  const dispatch = useAppDispatch();
  const [activeCharacter] = characterApi.useActiveCharacterMutation();

  const [getActiveCharacter] = characterApi.useLazyGetActiveCharacterDetailQuery();
  const {
    characterList,
    userStamina,
    query,
    totalPage,
    selectedCharacterID,
    isFetchingCharacterList,
    indexImg,
  } = useAppSelector((state) => state.readToEarn);
  const swiperRef = useRef(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [currentIndexSlide, setCurrentIndexSlide] = useState(0);
  const [slidePerView, setSlidePerView] = useState(
    window.innerWidth <= 768 ? 1 : window.innerWidth <= 1024 ? 2 : 3,
  );

  const [isMobile] = useWindowResizeMobile(768);

  const { lang } = useContext(AppContext).state;

  const selectedCharacter = useMemo(() => {
    return [...characterList].find((ele) => ele.id === selectedCharacterID);
  }, [characterList]);

  const characterSelectedBaseOnId = useMemo(() => {
    return [...characterList].find((ele) => ele.id === selectedCharacterID);
  }, [characterList, selectedCharacterID]);

  const listCharacter = useMemo(() => {
    const listArrCharacter = [...characterList].filter((ele) => ele.id !== selectedCharacterID);
    if (selectedCharacter) {
      listArrCharacter.unshift(selectedCharacter);
    }
    return listArrCharacter;
  }, [characterList]);

  const handleClosePopup = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
  }, [dispatch]);

  const onClickedConfirmButtonHandler = useCallback(async () => {
    if (!selectedCharacterID) return;
    dispatch(modalSliceActions.shiftFromQueue());
    const data = await activeCharacter(selectedCharacterID);
    if ((data as unknown as TActivateCharacterReturn).data.message) {
      await getActiveCharacter({});
    }
    //Handler error later
  }, [activeCharacter, dispatch, getActiveCharacter, selectedCharacterID]);

  const isBottom = useCallback((ref: React.RefObject<HTMLDivElement>) => {
    if (!ref.current) {
      return false;
    }
    const refNode = ref.current;
    return refNode.scrollTop + refNode.clientHeight >= refNode.scrollHeight - 30;
  }, []);

  const onClickedItemHandler = useCallback(
    (id: number) => {
      dispatch(readToEarnActions.selectedCharacterID(id));
    },
    [dispatch],
  );

  const renderCharacterItem = useCallback(() => {
    return [...listCharacter].map((character) => (
      <CharacterReadToEarnItem
        key={character.id}
        image={character.nft?.imageUrl}
        memory={character.memory}
        luck={character.luck}
        focus={character.focus}
        endurance={character.endurance}
        level={character.level}
        characterID={character.id}
        nftID={character.nft?.id}
        isCheck={character.id === selectedCharacterID}
        userStamina={userStamina}
        handleChecked={onClickedItemHandler}
        rarity={character.rarity}
        character={character}
        className="!mx-auto md:mx-0"
      />
    ));
    // return characterList.map((character, index) => {
    //     return isMobile ? (
    //         <CharacterReadToEarnItem
    //             image={character.nft?.imageUrl}
    //             memory={character.memory}
    //             luck={character.luck}
    //             focus={character.focus}
    //             endurance={character.endurance}
    //             level={character.level}
    //             characterID={character.id}
    //             nftID={character.nft?.id}
    //             isCheck={character.id === selectedCharacterID}
    //             userStamina={userStamina}
    //             handleChecked={onClickedItemHandler}
    //             rarity={character.rarity}
    //         />
    //     ) : (
    //         <SwiperSlide key={index} className="flex justify-center items-center">
    //             <CharacterReadToEarnItem
    //                 image={character.nft?.imageUrl}
    //                 memory={character.memory}
    //                 luck={character.luck}
    //                 focus={character.focus}
    //                 endurance={character.endurance}
    //                 level={character.level}
    //                 characterID={character.id}
    //                 nftID={character.nft?.id}
    //                 isCheck={character.id === selectedCharacterID}
    //                 userStamina={userStamina}
    //                 handleChecked={onClickedItemHandler}
    //                 rarity={character.rarity}
    //             />
    //         </SwiperSlide>
    //     );
    // });
  }, [onClickedItemHandler, selectedCharacterID, userStamina, listCharacter]);

  const handleSlideTo = useCallback(
    (swiper: any) => {
      swiper.slideTo(indexImg);
    },
    [indexImg],
  );

  const updateCurrentIndex = useCallback(() => {
    if (swiperRef && swiperRef.current) {
      setCurrentIndexSlide((swiperRef.current as any).swiper.realIndex);
    }
  }, []);

  // const listenToResizeWindow = useCallback(() => {
  //     setSlidePerView(window.innerWidth <= 768 ? 1 : window.innerWidth <= 1024 ? 2 : 3);
  // }, []);

  // useEffect(() => {
  //     window.addEventListener("resize", listenToResizeWindow);

  //     return () => window.removeEventListener("resize", listenToResizeWindow);
  // }, [listenToResizeWindow]);

  useEffect(() => {
    const listNode = listRef.current;

    if (!listNode) return;

    const onScroll = (e: Event) => {
      e.stopPropagation();
      if (!query.page || !totalPage) return;
      isBottom(listRef);
      if (isBottom(listRef) && query.page < totalPage && !isFetchingCharacterList) {
        dispatch(readToEarnActions.increasePage());
      }
    };
    listNode.addEventListener("scroll", onScroll);
    return () => listNode.removeEventListener("scroll", onScroll);
  }, [isBottom, dispatch, query.page, query.totalPage, totalPage, isFetchingCharacterList]);

  // useEffect(() => {
  //     if (!isMobile) {
  //         const swiper = (swiperRef?.current as any).swiper;
  //         setCurrentIndexSlide(swiper.realIndex);
  //         if (swiper) {
  //             swiper.on("slideChange", updateCurrentIndex);
  //         }

  //         return () => {
  //             if (swiper) {
  //                 swiper.off("slideChange", updateCurrentIndex);
  //             }
  //         };
  //     }
  // }, [updateCurrentIndex, isMobile]);

  return (
    <Modal
      container={container}
      className="mx-[15px] md:pb-6 flex flex-col items-center md:mx-6 md:!overflow-visible w-full lg:w-[70vw] xl:w-fit"
    >
      <div className="w-full md:w-auto lg:py-[26px] pb-[50px] relative h-[72vh] md:h-auto">
        <div className="text-h4 md:pt-0 font-semibold text-center dark:text-white mb-7">
          {lang["rte/read-to-earn-character"]}
        </div>

        {/* {!isMobile && (
                    <div className="btn-prev h-14 w-14 absolute cursor-pointer top-1/2 right-[100%] bg-white rounded-full flex justify-center items-center dark:bg-black">
                        <HalfArrowLeftIcon
                            className={classNames(
                                "h-5 w-5 fill-[#EE312F]",
                                currentIndexSlide === 0 && "fill-[#0000004D] dark:fill-[#FFFFFF1A]"
                            )}
                        />
                    </div>
                )} */}

        {/* {isMobile ? ( */}
        <div
          ref={listRef}
          className="grid grid-cols-1 justify-center md:grid-cols-2 xl:grid-cols-3 gap-4 h-[57vh] lg:h-[70vh] lg:max-h-[490px] items-start overflow-y-scroll scrollbar-thin-rounded dark:scrollbar-thin-rounded-dark"
        >
          {renderCharacterItem()}
        </div>
        {/* ) : (
                    <div className="w-[70vw] lg:w-[80vw] lg:max-w-[1000px]">
                        <Swiper
                            grabCursor={true}
                            slidesPerView={slidePerView}
                            navigation={{
                                prevEl: ".btn-prev",
                                nextEl: ".btn-next",
                            }}
                            // pagination={{ el: ".swiper-pagination", clickable: true }}
                            modules={[Pagination, Navigation]}
                            className="swiper_list_container"
                            onSwiper={(swiper) => handleSlideTo(swiper)}
                            // onClick={() => console.log(swiper)}
                            // onSlideChange={(swiper) => console.log(swiper)}
                            ref={swiperRef}
                        >
                            {renderCharacterItem()}
                        </Swiper>
                    </div>
                )} */}

        {/* {!isMobile && (
                    <div className="btn-next h-14 w-14 absolute cursor-pointer top-1/2 left-[100%] bg-white rounded-full flex justify-center items-center dark:bg-black rotate-180">
                        <HalfArrowLeftIcon
                            className={classNames(
                                "h-5 w-5 dark:fill-[#EE312F] fill-[#EE312F]",
                                currentIndexSlide === characterList.length - slidePerView &&
                                    "fill-[#0000004D] dark:!fill-[#FFFFFF1A]"
                            )}
                        />
                    </div>
                )} */}
      </div>
      {!isMobile ? (
        <div className="flex gap-[10px]">
          <Button
            className="contained-default w-[142px] h-10 text-base dark:outlined-white dark:text-gray-6"
            onClick={handleClosePopup}
          >
            {lang["button/cancel"]}
          </Button>
          <Button
            disabled={
              !selectedCharacterID ||
              listCharacter.findIndex((ele) => ele.id === selectedCharacterID) === -1 ||
              characterSelectedBaseOnId?.nft?.status === "level_up"
            }
            className="contained-primary w-[142px] h-10 text-base"
            onClick={onClickedConfirmButtonHandler}
          >
            {lang["button/use"]}
          </Button>
        </div>
      ) : (
        <div className="flex gap-x-4 mt-9 pb-[15px] md:pb-[50px] w-full absolute bottom-0 md:w-[80%] left-1/2 -translate-x-1/2 justify-center">
          <Button
            className="contained-default w-[142px] md:w-[122px] h-10 text-base dark:outlined-white dark:text-gray-6"
            onClick={handleClosePopup}
          >
            {lang["button/cancel"]}
          </Button>
          <Button
            disabled={
              !selectedCharacterID ||
              listCharacter.findIndex((ele) => ele.id === selectedCharacterID) === -1 ||
              characterSelectedBaseOnId?.nft?.status === "level_up"
            }
            className="contained-primary w-[142px] md:w-[122px] h-10 text-base"
            onClick={onClickedConfirmButtonHandler}
          >
            {lang["button/use"]}
          </Button>
        </div>
      )}
    </Modal>
  );
}
