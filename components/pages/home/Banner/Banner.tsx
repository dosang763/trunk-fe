"use client";

import SlideBanner from "@/components/common/SlideBanner";
import { DISPLAY_TYPE } from "@/constants/enum";
import { ContentService } from "@/services/content/ContentService";
import { useEffect, useState } from "react";

const Banner = () => {
  const [banner, setBanner] = useState<{ imageUrl: string; id: number }[]>([]);
  useEffect(() => {
    ContentService.getContentBanner({ type: DISPLAY_TYPE.MAIN_BANNER }).then(
      (res) => {
        const data = res.data.data.displays.map((i) => ({
          imageUrl: i.content.imagePc,
          id: i.content.id,
        }));
        if (data.length > 0) {
          setBanner(data);
        }
      }
    );
  }, []);

  if (banner.length === 0) return null;
  return (
    <div className="container max-w-6xl1 mx-auto px-0 lg:px-5">
      <SlideBanner images={banner} />
    </div>
  );
};

export default Banner;
