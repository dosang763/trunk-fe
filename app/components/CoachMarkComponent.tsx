import { useEffect, useState } from "react";
import { useWindowResizeMobile } from "../hooks/useWindowResizeMobile";
import CloseIcon from "./icons/CloseIcon";

interface Props {
  handleCloseCoachMark: () => void;
}

const CoachMarkComponent = ({ handleCloseCoachMark }: Props) => {
  const [isMobile] = useWindowResizeMobile(1024);
  const [rightImg, setRightImg] = useState(0);
  const [bottom, setBottom] = useState(isMobile ? 0 : 16);

  const listenToScrollEvent = (_: any) => {
    const { scrollX, scrollY } = window;
    setRightImg(scrollX);
    setBottom(isMobile ? 0 + scrollY : 16 + scrollY);
  };

  useEffect(() => {
    setBottom(isMobile ? 0 : 16);
    window.addEventListener("scroll", listenToScrollEvent, { passive: true });
    return () => {
      window.removeEventListener("scroll", listenToScrollEvent);
    };
  }, [isMobile]);

  return (
    <div className="fixed top-0 left-0 bottom-0 right-0 z-50 flex justify-center items-center lg:min-w-[1240px] lg:w-full">
      <div className="absolute top-0 left-0 bottom-0 right-0 bg-modal-backdrop/70">
        <div className="mt-0 h-full lg:h-auto items-center lg:mt-[86px] flex justify-center">
          <div
            className="bg-contain h-[265px] relative bg-no-repeat bg-center w-[335px] lg:w-full max-w-[1120px] min-h-[265px] max-h-[500px] lg:max-h-[unset] lg:h-[933px] mx-[20px] mb-[12px] lg:mb-0 lg:mx-0"
            style={{
              backgroundImage: `url(${
                isMobile
                  ? `${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/Coachmarking-mb.png`
                  : `${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/Coachmarking.png`
              }`,
              right: rightImg,
              bottom: bottom,
              left: isMobile ? 0 : 1,
            }}
          >
            <div
              onClick={handleCloseCoachMark}
              className="p-[8px] absolute right-0 top-[-40px] lg:right-[-40px] lg:top-[-10px] bg-white w-[34px] h-[34px] rounded-[48px] flex items-center justify-center border-[2px] border-[#EE312F] cursor-pointer"
            >
              <CloseIcon className="w-[10px] h-[10px] fill-[#EE312F]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default CoachMarkComponent;
