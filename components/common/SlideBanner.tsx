"use client";

import ChevronRight18Icon from "@/public/icons/chevron-right18.svg";

import Image from "next/image";
import { Link } from "@/i18n/routing";
import { Pagination, Navigation, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

interface SlideBannerProps {
  images: { imageUrl: string; id: number }[];
}
const SlideBanner = ({ images }: SlideBannerProps) => {
  return (
    <div
      className="pt-0 sm:pt-[30px] relative"
      onClick={(e) => e.currentTarget.click()}
    >
      <Swiper
        // slidesPerView={isUnderSm ? 1 : 2}
        // centeredSlides={!isUnderSm}
        spaceBetween={10}
        slidesPerView={"auto"}
        centeredSlides
        autoplay={{
          delay: 3000,
          pauseOnMouseEnter: true,
          waitForTransition: true,
          disableOnInteraction: true,
        }}
        loop
        navigation={{
          nextEl: ".swiper-button-next-custom",
          prevEl: ".swiper-button-prev-custom",
        }}
        pagination={{
          clickable: true,
          el: ".swiper-pagination-custom",
        }}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper h-[185px] sm:h-[230px] min-md:h-[400px] z-[0]!"
      >
        {images.map((i, index) => (
          <SwiperSlide key={index} className="flex!">
            <Link
              passHref
              href={`/episode/${i.id}`}
              className="w-full h-full relative"
            >
              <div className="relative w-full h-full text-center mx-auto flex justify-center items-center swiper-image">
                <Image
                  src={i.imageUrl}
                  alt=""
                  fill
                  priority
                  unoptimized
                  className="w-full h-full object-cover"
                />
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="swiper-pagination-custom h-6 mt-5 flex justify-center items-center" />
      <>
        <div className="swiper-button-next-custom hidden md:flex w-11 h-11 rounded-full bg-white justify-center items-center border border-secondary/60 z-[1] absolute right-[calc(12%-20px)] top-[calc(50%-44px)] -translate-x-1/2 cursor-pointer">
          <ChevronRight18Icon />
        </div>
        <div className="swiper-button-prev-custom hidden md:flex w-11 h-11 rounded-full bg-white justify-center items-center border border-secondary/60 z-[1] absolute left-[calc(12%+20px)] top-[calc(50%-44px)] -translate-x-1/2 cursor-pointer">
          <ChevronRight18Icon className="rotate-180" />
        </div>
      </>
      <style jsx global>{``}</style>
    </div>
  );
};

export default SlideBanner;
