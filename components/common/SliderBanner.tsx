"use client";

import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";
import { useEffect, useRef } from "react";
import Slider from "react-slick";
import Image from "next/image";

interface SliderBannerProps {
  slides: string[];
  //   handleGoToComicDetail: (comic: EWebtoonComic) => void;
}

const SliderBanner = ({ slides }: SliderBannerProps) => {
  const [isUnderLg] = useWindowResizeMobile(768);
  const sliderRef = useRef<Slider>(null);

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
        centerMode: true,
        centerPadding: "6px",
        // centerMode: false,
        // centerPadding: "0px",
        slidesToShow: 1,
        speed: 500,
        autoplay: false,
        autoplaySpeed: 3000,
        // responsive: [
        //   {
        //     breakpoint: 1200,
        //     settings: {
        //       slidesToShow: 2,
        //     },
        //   },
        //   {
        //     breakpoint: 650,
        //     settings: {
        //       slidesToShow: 1,
        //     },
        //   },
        // ],
      }}
    >
      {slides.map((i, index) => (
        <div
          key={index}
          className="h-full text-center mx-auto flex justify-center items-center"
        >
          <Image
            src={i}
            alt=""
            width={800}
            height={400}
            className="w-full h-full"
          />
        </div>
      ))}
    </Slider>
  );
};

export default SliderBanner;
