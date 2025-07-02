"use client";

import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";
import NextSlideIcon from "@/public/icons/next-slide.svg";
import PrevSlideIcon from "@/public/icons/prev-slide.svg";

import Image from "next/image";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

interface SlideBannerProps {
  images: string[];
}
const SlideBanner = ({ images }: SlideBannerProps) => {
  const [isUnderSm] = useWindowResizeMobile(640);
  return (
    <div className="relative" onClick={(e) => e.currentTarget.click()}>
      <Swiper
        slidesPerView={isUnderSm ? 1 : 2}
        spaceBetween={3}
        centeredSlides={!isUnderSm}
        // autoplay={{
        //   delay: 3000,
        //   pauseOnMouseEnter: true,
        //   waitForTransition: true,
        //   disableOnInteraction: true,
        // }}
        loop={!!(images.length > 4)}
        navigation={{
          nextEl: ".swiper-button-next-custom",
          prevEl: ".swiper-button-prev-custom",
        }}
        pagination={{
          clickable: true,
          el: ".swiper-pagination-custom",
        }}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper h-[185px] xs:h-[400px] z-[0]!"
      >
        {images.map((i, index) => (
          <SwiperSlide key={index} className="flex!">
            <div className="w-full h-full text-center mx-auto flex justify-center items-center">
              <Image
                src={i}
                alt=""
                width={800}
                height={400}
                unoptimized
                className="w-full h-full object-cover"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="swiper-pagination-custom h-6 mt-5 flex justify-center items-center" />
      {!isUnderSm && (
        <>
          <div className="swiper-button-next-custom z-[1] absolute right-[20%] top-[calc(50%-44px)] -translate-x-1/2 cursor-pointer">
            <NextSlideIcon />
          </div>
          <div className="swiper-button-prev-custom z-[1] absolute left-[20%] top-[calc(50%-44px)] -translate-x-1/2 cursor-pointer">
            <PrevSlideIcon />
          </div>
        </>
      )}
    </div>
  );
};

export default SlideBanner;
