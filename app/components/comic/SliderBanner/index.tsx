/* eslint-disable @next/next/no-img-element */
import classNames from "classnames";
import React, { useEffect, useRef } from "react";
import Slider from "react-slick";
import { EWebtoonComic } from "../../../classes/Comic";
import { useAppSelector } from "../../../hooks/common";
import { useWindowResizeMobile } from "../../../hooks/useWindowResizeMobile";
import SiteComicEmptyIcon from "../../icons/SiteComicEmptyIcon";

type PropType = {
  slides: EWebtoonComic[];
  handleGoToComicDetail: (comic: EWebtoonComic) => void;
};

const SliderBanner: React.FC<PropType> = ({ slides, handleGoToComicDetail }) => {
  const { theme } = useAppSelector((state) => state.accessibility);
  const [isUnderLg] = useWindowResizeMobile(768);
  let sliderRef: any = useRef(null);

  const cards =
    slides.length >= 3
      ? slides
      : Array(3)
          .fill(undefined)
          .map((item, idex) => (slides[idex] ? slides[idex] : item));

  const autoPlay = (isUnderLg && slides.length > 1) || slides.length > 3;

  useEffect(() => {
    if (autoPlay) {
      sliderRef?.current?.slickPlay();
    } else {
      sliderRef?.current?.slickPause();
    }
  }, [autoPlay]);

  return (
    <Slider
      ref={sliderRef}
      {...{
        infinite: true,
        speed: 500,
        dots: true,
        lazyLoad: "ondemand",
        slidesToShow: 3,
        slidesToScroll: 1,
        arrows: false,
        autoplay: autoPlay,
        autoplaySpeed: 3000,
        responsive: [
          {
            breakpoint: 1200,
            settings: {
              slidesToShow: 2,
            },
          },
          {
            breakpoint: 650,
            settings: {
              slidesToShow: 1,
            },
          },
        ],
      }}
    >
      {cards.map((comic, index) => {
        if (!comic)
          return (
            <div className="embla__slide" key={index}>
              <div
                className={classNames(
                  "overflow-hidden w-full h-[340px] flex items-center justify-center relative  bg-white dark:bg-[rgba(35,35,35,1)] ",
                  "md:rounded-[10px] md:h-[555px]",
                )}
              >
                <div className={classNames("w-full", "md:w-[250px]")}>
                  <SiteComicEmptyIcon fill={theme === "dark" ? "white" : "black"} />
                </div>
              </div>
            </div>
          );

        return (
          <div className="embla__slide" key={comic.id}>
            <div
              className={classNames(
                "overflow-hidden w-full h-[340px] flex items-center justify-center relative bg-white dark:bg-[rgba(35,35,35,1)] cursor-pointer",
                "md:rounded-[10px] md:min-w-[390px] md:h-[555px]",
              )}
              onClick={() => handleGoToComicDetail(comic)}
            >
              {/* Cover */}
              <img
                src={isUnderLg ? comic.imageMobileThumbnail : comic.imagePcThumbnail}
                alt={comic.title}
                loading="lazy"
                className={classNames("w-full", "md:w-auto md:h-[555px]")}
              />
              {/* Overlay */}
              <div
                className={
                  "absolute bottom-0 w-full h-[200px] from-[#ffffff00] to-[#000000e6] bg-gradient-to-b"
                }
              ></div>
              {/* Title */}
              <div className="absolute bottom-0 flex justify-center w-full">
                <div className="pt-0 pb-[30px] flex flex-col gap-2.5 justify-end items-start self-stretch w-[330px] bg-transparent">
                  <div className="flex flex-col gap-[5px] justify-end items-start self-stretch relative w-full bg-transparent">
                    <h1 className="font-semibold leading-[39px] text-[35px] text-white">
                      {comic.title}
                    </h1>
                    <div className="flex justify-between items-center self-stretch relative w-full bg-transparent">
                      <div className="flex gap-2.5 items-start relative bg-transparent">
                        <p className="font-medium leading-[21px] text-base text-white/70">
                          {comic.webtoonGenre.title}
                        </p>
                      </div>
                      <div className="rounded-[10px] px-2.5 flex gap-2.5 justify-center items-center relative h-[18px] bg-black/70">
                        <small className="font-medium leading-[11px] text-[11px] text-white/70">
                          {!!comic.countReadEpisodes &&
                            comic.countReadEpisodes > 0 &&
                            `${comic.countReadEpisodes}/`}
                          {comic.countEpisodes}
                        </small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </Slider>
  );
};

export default SliderBanner;
