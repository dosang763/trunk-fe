import BossterPass from "@/public/images/bosster-pass.png";

import Image from "next/image";
import { Rammetto_One } from "next/font/google";
import classNames from "classnames";

const rammettoOne = Rammetto_One({
  subsets: ["latin"],
  display: "swap",
  fallback: ["sans-serif"],
  weight: ["400"],
});

const BossterPassSection = () => {
  return (
    <div className="border-t border-secondary/14 py-2 flex flex-row justify-start gap-2.5 px-0 md:pl-10 pr-[30px] bg-neutral-gray7">
      <div className="max-w-[135px] md:max-w-[110px] h-[121px] md:h-[90px] w-full relative shrink-0">
        <Image
          src={BossterPass.src}
          alt=""
          fill
          unoptimized
          className="object-contain w-full h-full"
        />
      </div>

      <div className="flex flex-col sm:flex-row flex-1 justify-center sm:justify-between items-start sm:items-center gap-1.5 sm:gap-0">
        <div className="flex flex-col gap-1">
          <div
            className={classNames(
              rammettoOne.className,
              "text-[24px] leading-full text-neutral"
            )}
          >
            Booster Pass
          </div>
          <div className="text-black/40 text-tiny leading-full uppercase font-semibold">
            One shot, one thrill
          </div>
        </div>

        <div className="flex flex-row gap-2.5 items-center">
          <div className="text-[11px] text-lg leading-full font-bold text-white">
            No waits. Just smooth reading
          </div>
          <div className="text-tiny font-black leading-full uppercase bg-neutral-gray6 px-[5px] py-1.5 text-white rounded-xs">
            Premium
          </div>
        </div>
      </div>
    </div>
  );
};

export default BossterPassSection;
