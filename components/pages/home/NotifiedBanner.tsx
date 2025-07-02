import BannerNotifiedImg from "@/public/images/banner-notified.png";
import BannerNotifiedMobileImg from "@/public/images/banner-notified-mobile.png";

import Image from "next/image";

const NotifiedBanner = () => {
  return (
    <div className="w-full h-[80px] bg-pink-200 mt-[60px] flex items-end">
      <Image
        src={BannerNotifiedImg.src}
        alt="Desktop"
        width={BannerNotifiedImg.width}
        height={BannerNotifiedImg.height}
        className="hidden md:block mx-auto h-full md:h-fit"
      />
      <Image
        src={BannerNotifiedMobileImg.src}
        alt="Mobile"
        width={BannerNotifiedMobileImg.width}
        height={BannerNotifiedMobileImg.height}
        className="block md:hidden mx-5 h-full md:h-fit"
      />
    </div>
  );
};

export default NotifiedBanner;
