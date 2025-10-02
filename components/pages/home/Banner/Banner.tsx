"use client";

import SlideBanner from "@/components/common/SlideBanner";
import { DISPLAY_TYPE } from "@/constants/enum";
import { ContentService } from "@/services/content/ContentService";
import { main } from "@popperjs/core";
import { useEffect, useState } from "react";

const Banner = () => {
  const [banner, setBanner] = useState<{ mainBanner: string; id: number }[]>(
    []
  );
  useEffect(() => {
    ContentService.getContentBanner({ type: DISPLAY_TYPE.MAIN_BANNER }).then(
      (res) => {
        const data = res.data.data.displays.map((i) => ({
          mainBanner:
            i.content.mainBanner || i.content.imagePc || i.content.imageMobile,
          id: i.content.id,
        }));
        if (data.length > 0) {
          setBanner(data);
        }
      }
    );
  }, []);

  console.log(banner);

  if (banner.length === 0) return null;
  return (
    <div className="container max-w-6xl1 mx-auto px-0 lg:px-5">
      <SlideBanner images={banner} />
    </div>
  );
};

export default Banner;
