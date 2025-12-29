"use client";

import SlideBanner from "@/components/common/SlideBanner";
import { DISPLAY_TYPE } from "@/constants/enum";
import { ContentService } from "@/services/content/ContentService";
import { main } from "@popperjs/core";
import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import useAuth from "@/hooks/useAuth";
import { useSelectImageByMode } from "@/hooks/useSelectImageByMode";
import { SAFE_MODE_VALUE } from "@/stores/auth/authSlice";

const Banner = () => {
  const [banner, setBanner] = useState<
    { mainBanner: string; id: number; title: string }[]
  >([]);
  const dispatch = useAppDispatch();
  const { isAuth } = useAuth();
  const { safeMode } = useAppSelector((state) => state.auth);
  const { selectBannerImage } = useSelectImageByMode();
  useEffect(() => {
    ContentService.getContentBanner({
      type:
        safeMode === SAFE_MODE_VALUE.INACTIVE
          ? DISPLAY_TYPE.MAIN_BANNER_ADULT
          : DISPLAY_TYPE.MAIN_BANNER_NONE_ADULT,
    }).then((res) => {
      const data = res.data.data.displays.map((i) => ({
        mainBanner: selectBannerImage(i.content),
        id: i.content.id,
        title: i.content.title || "",
      }));
      if (data.length > 0) {
        setBanner(data);
      }
    });
  }, []);

  useEffect(() => {
    ContentService.getContentBanner({
      type:
        safeMode === SAFE_MODE_VALUE.INACTIVE
          ? DISPLAY_TYPE.MAIN_BANNER_ADULT
          : DISPLAY_TYPE.MAIN_BANNER_NONE_ADULT,
    }).then((res) => {
      const data = res.data.data.displays.map((i) => ({
        mainBanner: selectBannerImage(i.content),
        id: i.content.id,
        title: i.content.title || "",
      }));
      if (data.length > 0) {
        setBanner(data);
      }
    });
  }, [dispatch, safeMode, isAuth]);

  if (banner.length === 0) return null;
  return (
    <div className="container max-w-6xl1 mx-auto px-0 lg:px-5">
      <SlideBanner images={banner} />
    </div>
  );
};

export default Banner;
