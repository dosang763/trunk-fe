"use client";

import Image from "next/image";
import { Link } from "@/i18n/routing";
import { toSlug } from "@/utils";
import Slider from "react-slick";
import { useRef, useState, useCallback } from "react";
import ChevronRight18Icon from "@/public/icons/chevron-right18.svg";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";

interface SlideBannerProps {
  images: { mainBanner: string; id: number; title: string }[];
}
const SlideBanner = ({ images }: SlideBannerProps) => {
  const sliderRef = useRef<Slider>(null);
  const [isMobile] = useWindowResizeMobile(768);

  const [isDragging, setIsDragging] = useState(false);
  const [dragStartTime, setDragStartTime] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => {
    sliderRef.current?.slickNext();
  };

  const handlePrev = () => {
    sliderRef.current?.slickPrev();
  };

  const handleBeforeChange = useCallback(() => {
    setIsDragging(true);
    setDragStartTime(Date.now());
  }, []);

  const handleAfterChange = useCallback((current: number) => {
    setCurrentSlide(current);
    setTimeout(() => {
      setIsDragging(false);
    }, 100);
  }, []);

  const handleLinkClick = useCallback(
    (e: React.MouseEvent, imageId: number) => {
      const timeSinceStart = Date.now() - dragStartTime;
      if (isDragging || timeSinceStart < 200) {
        e.preventDefault();
        e.stopPropagation();
        return false;
      }
    },
    [isDragging, dragStartTime]
  );

  const handleThumbnailClick = useCallback((index: number) => {
    setCurrentSlide(index);
    sliderRef.current?.slickGoTo(index);
  }, []);

  const settings = {
    // className: "center",
    centerMode: true,
    infinite: true,
    centerPadding: "215px",
    slidesToShow: 1,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    arrows: false,
    dots: images.length > 1,
    beforeChange: handleBeforeChange,
    afterChange: handleAfterChange,
    responsive: [
      {
        breakpoint: 1180,
        settings: {
          slidesToShow: 1,
          centerPadding: "0px",
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          centerPadding: "80px",
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          centerPadding: "40px",
        },
      },
    ],
  };

  return (
    <>
      {images.length > 1 ? (
        <div className="slider-container pt-0 sm:pt-[30px] relative">
          <Slider ref={sliderRef} {...settings}>
            {images.map((image, index) => (
              <div key={image.id}>
                <Link
                  passHref
                  href={`/${image.id}/${toSlug(image.title)}`}
                  className="block w-[800px] h-full max-w-[100vw]"
                  onClick={(e) => handleLinkClick(e, image.id)}
                >
                  <div className="relative w-full h-[200px] sm:h-[230px] min-md:h-[400px] mx-auto flex justify-center items-center slider-item">
                    <Image
                      src={image.mainBanner}
                      alt={`Slide ${index + 1}`}
                      fill
                      priority
                      unoptimized
                      className="w-full h-full object-cover object-top lg:object-cover lg:rounded-[10px] overflow-hidden"
                    />
                  </div>
                </Link>
              </div>
            ))}
          </Slider>
          {/* Custom Navigation Buttons */}
          <>
            <button
              onClick={handleNext}
              className="custom-next-button hidden md:flex w-11 h-11 rounded-full bg-white dark:bg-primary2 justify-center items-center border border-secondary/60 dark:border-neutral-gray8/60 z-[1] absolute right-[calc(12%-20px)] top-[calc(50%-30px)] -translate-x-1/2 cursor-pointer hover:bg-gray-50 transition-colors duration-200"
              aria-label="Next slide"
            >
              <ChevronRight18Icon className="dark:text-white" />
            </button>
            <button
              onClick={handlePrev}
              className="custom-prev-button hidden md:flex w-11 h-11 rounded-full bg-white dark:bg-primary2 justify-center items-center border border-secondary/60 dark:border-neutral-gray8/60 z-[1] absolute left-[calc(12%+20px)] top-[calc(50%-30px)] -translate-x-1/2 cursor-pointer hover:bg-gray-50 transition-colors duration-200"
              aria-label="Previous slide"
            >
              <ChevronRight18Icon className="rotate-180 dark:text-white" />
            </button>
          </>

          <style jsx global>{`
            .slider-container .slick-slide {
              margin: 0 5px;
            }
            .slider-container .slick-slide .relative {
              width: 800px !important;
              max-width: 800px !important;
              margin: 0 auto;
              transition: transform 0.3s ease;
            }

            .slider-container .slick-slide.slick-center .relative {
              z-index: 2;
            }

            .slider-container .slick-slide:not(.slick-center) .relative {
              opacity: 0.7;
            }

            .slider-container .slick-center {
              display: flex !important;
              justify-content: center !important;
              align-items: center !important;
            }

            .slider-container .slick-slide .slider-item {
              width: 800px !important;
              max-width: 800px !important;
            }

            .slider-container .slick-track {
              display: flex !important;
              align-items: center !important;
            }

            .slider-container {
              width: 100%;
              overflow: hidden;
            }

            .slider-container .slick-dots {
              margin-top: 5px;
              position: static;
              & > li {
                width: 15px;
                height: 8px;
              }
            }

            .slider-container .slick-dots li button:before {
              color: #6b7280;
              font-size: 12px;
            }

            .slider-container .slick-dots li.slick-active button:before {
              color: #F44336;
              opacity: 1 !important;
            }

            @media (max-width: 1024px) {
              .slider-container .slick-slide .slider-item {
                width: 100% !important;
                max-width: 100% !important;
              }

              .slider-container .slick-slide .relative {
                width: 100% !important;
                max-width: 100% !important;
              }
            }
            @media (max-width: 768px) {
              .slider-container .slick-slide {
                margin: 0px !important;
              }
 

            // @media (min-width: 769px) and (max-width: 1024px) {
            //   .slider-container .slick-slide {
            //     width: 600px !important;
            //   }

            //   .slider-container .slick-slide .slider-item {
            //     width: 600px !important;
            //     max-width: 600px !important;
            //   }

            //   .slider-container .slick-slide .relative {
            //     width: 600px !important;
            //     max-width: 600px !important;
            //   }
            // }

            @media (min-width: 1025px) {
              .slider-container .slick-slide {
                width: 800px !important;
              }
              .slider-container .slick-slide .slider-item {
                width: 800px !important;
                max-width: 800px !important;
              }

              .slider-container .slick-slide .relative {
                width: 800px !important;
                max-width: 800px !important;
              }
            }
          `}</style>
        </div>
      ) : (
        <div className="sm:pt-[30px] flex justify-center items-center">
          <Link
            passHref
            href={`/${images[0].id}/${toSlug(images[0].title)}`}
            className="block w-[800px] h-full"
          >
            <div className="relative w-full h-[200px] sm:h-[230px] min-md:h-[400px] mx-auto flex justify-center items-center">
              <Image
                src={images[0].mainBanner}
                alt={`Slide ${1}`}
                fill
                priority
                unoptimized
                className="w-full h-full object-cover object-top lg:object-cover lg:rounded-[10px] overflow-hidden"
              />
            </div>
          </Link>
        </div>
      )}
    </>
  );
};

export default SlideBanner;
