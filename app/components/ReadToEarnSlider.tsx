import classNames from "classnames";
import { useCallback, useEffect, useRef, useState } from "react";
import { TActiveCharacterDetail, TCharacterCollection } from "../classes/Character";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";

import { Pagination, Navigation } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { useWindowResizeMobile } from "../hooks/useWindowResizeMobile";
import { useAppDispatch } from "../hooks/common";
import { readToEarnActions } from "../features/readToEarn/readToEarnSlice";
import ArrowSliderIcon from "./icons/ArrowSliderIcon";

type Props = {
  characterList: TCharacterCollection[];
  indexImg: number;
  activeCharacterDetail: TActiveCharacterDetail | undefined;
  onClickedLeftIconHandler?: () => void;
  onClickedRightIconHandler?: () => void;
};
function ReadToEarnSlider({
  characterList,
  onClickedLeftIconHandler,
  onClickedRightIconHandler,
  indexImg = 0,
  activeCharacterDetail,
}: Props) {
  const [indexSlideSelected, setIndexSlide] = useState(0);
  const [isMobile] = useWindowResizeMobile(1024);
  const dispatch = useAppDispatch();
  const swiperRef = useRef(null);

  const handleSlideChange = useCallback(
    (swiper: any) => {
      if (swiper && onClickedRightIconHandler && onClickedLeftIconHandler && isMobile) {
        const { activeIndex } = swiper;
        dispatch(readToEarnActions.setCurrentIndexImg(activeIndex));
      }
    },
    [onClickedLeftIconHandler, onClickedRightIconHandler, dispatch, isMobile],
  );

  const handleSlidesChange = useCallback(
    (isNext = false) => {
      if (indexImg <= characterList.length - 1 && indexImg >= 0) {
        if ((!isNext && !indexImg) || (isNext && indexImg === characterList.length - 1)) {
          return;
        }
        dispatch(readToEarnActions.setCurrentIndexImg(isNext ? indexImg + 1 : indexImg - 1));
      }
    },
    [dispatch, indexImg, characterList],
  );

  const handleClickImg = useCallback(
    (index: number) => {
      dispatch(readToEarnActions.setCurrentIndexImg(index));
      const { swiper } = swiperRef.current as any;
      if (swiper) {
        swiper.slideTo(index);
      }
    },
    [dispatch],
  );

  useEffect(() => {
    const { swiper } = swiperRef.current as any;
    if (swiper && swiper.activeIndex !== indexImg) {
      swiper.slideTo(indexImg);
    }
  }, [isMobile, indexImg]);

  const renderSwiper = useCallback(() => {
    return (
      <Swiper
        effect={"coverflow"}
        grabCursor={true}
        centeredSlides={false}
        slidesPerView={isMobile ? 1 : 5}
        spaceBetween={!isMobile ? 10 : 0}
        navigation={{
          prevEl: ".swiper-btn-prev",
          nextEl: ".swiper-btn-next",
        }}
        pagination={isMobile && { el: ".swiper-pagination", clickable: true }}
        modules={[Pagination, Navigation]}
        className={isMobile ? "swiper_container" : "swiper_container_pc"}
        onSlideChange={(swiper) => handleSlideChange(swiper)}
        ref={swiperRef}
      >
        {characterList.map((character, index) => (
          <SwiperSlide
            key={character.id}
            className={classNames(isMobile ? "!w-[380px] !h-[378px]" : "!w-[55px] !h-[55px]")}
          >
            <div
              onClick={() => handleClickImg(index)}
              className={classNames(
                "w-full relative h-full",
                index === indexImg && !isMobile && "border-[2px] border-[#ee312f] rounded-[6px]",
              )}
            >
              <img
                alt=""
                src={character.nft?.thumbnailUrl}
                // layout="fill"
                className={classNames(
                  "max-h-[337px] lg:max-h-none w-full h-full",
                  !isMobile && "rounded-[6px]",
                )}
              />
            </div>
          </SwiperSlide>
        ))}

        {isMobile && <div className="swiper-pagination dark:swiper-dark-pagination"></div>}
      </Swiper>
    );
  }, [characterList, handleClickImg, handleSlideChange, indexImg, isMobile]);

  return (
    <div className="flex items-center gap-[15px] w-full max-w-[380px]">
      {!isMobile && (
        <div
          onClick={() => handleSlidesChange()}
          className={classNames("swiper-btn-prev rotate-180")}
        >
          {characterList.length > 5 && (
            <ArrowSliderIcon
              className={classNames(
                "h-[16px] w-[16px] fill-black dark:fill-white",
                indexImg === 0 && "fill-black/20 dark:fill-[#FFFFFF1A]",
              )}
            />
          )}
        </div>
      )}
      {renderSwiper()}
      {!isMobile && (
        <>
          <div
            onClick={() => handleSlidesChange(true)}
            className={classNames("swiper-btn-next right-0")}
          >
            {characterList.length > 5 && (
              <ArrowSliderIcon
                className={classNames(
                  "h-[16px] w-[16px] fill-black dark:fill-white",
                  indexImg === characterList.length - 1 && "fill-black/20 dark:fill-[#FFFFFF1A]",
                )}
              />
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default ReadToEarnSlider;
