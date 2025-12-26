"use client";

import SlideBanner from "@/components/common/SlideBanner";
import { DISPLAY_TYPE } from "@/constants/enum";
import { ContentService } from "@/services/content/ContentService";
import { main } from "@popperjs/core";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import useAuth from "@/hooks/useAuth";

const Banner = () => {
  const [banner, setBanner] = useState<
    { mainBanner: string; id: number; title: string }[]
  >([]);
  const dispatch = useAppDispatch();
  const { isAuth } = useAuth();
  const { safeMode } = useAppSelector((state) => state.auth);
  useEffect(() => {
    ContentService.getContentBanner({ type: DISPLAY_TYPE.MAIN_BANNER }).then(
      (res) => {
        const data = res.data.data.displays.map((i) => ({
          mainBanner:
            i.content.mainBanner || i.content.imagePc || i.content.imageMobile,
          id: i.content.id,
          title: i.content.title || "",
        }));
        if (data.length > 0) {
          setBanner(data);
        }
      }
    );
  }, []);

  useEffect(() => {
    ContentService.getContentBanner({ type: DISPLAY_TYPE.MAIN_BANNER }).then(
      (res) => {
        const data = res.data.data.displays.map((i) => ({
          mainBanner:
            i.content.mainBanner || i.content.imagePc || i.content.imageMobile,
          id: i.content.id,
          title: i.content.title || "",
        }));
        if (data.length > 0) {
          setBanner(data);
        }
      }
    );
  }, [dispatch, safeMode, isAuth]);

  if (banner.length === 0) return null;
  return (
    <div className="container max-w-6xl1 mx-auto px-0 lg:px-5">
      <SlideBanner images={banner} />
    </div>
  );
};

export default Banner;
