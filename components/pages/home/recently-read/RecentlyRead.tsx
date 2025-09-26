"use client";

import ComicsListHome from "@/components/pages/home/recently-read/ComicsListHome";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";
import { useAppSelector } from "@/stores/hook";
import { useTranslations, useLocale } from "next-intl";
import { useRouter } from "next/navigation";
// import { useState } from "react";
import { IDataRecentlyItem } from "./DisplayItem";
import useManageAccount from "../../my-account/hooks/useManageAccount";

const RecentlyRead = () => {
  // const dispatch = useAppDispatch();
  // const [isLoading, setIsLoading] = useState(false);

  const { contentWatchedView } = useAppSelector(
    (state) => state.contentWatched
  );

  const isAdultVerified = localStorage.getItem("x-safe-mode");
  console.log(isAdultVerified, "isAdultVerified");

  const [isUnderSm] = useWindowResizeMobile(640);
  const t = useTranslations("common");
  const router = useRouter();
  const locale = useLocale();

  const list: IDataRecentlyItem[] = Object.values(contentWatchedView)
    .filter((item) => item !== null)
    .filter((item) => {
      // Filter by current language
      const itemLanguage = item?.lastReadEpisode?.language || locale;
      return itemLanguage === locale;
    })
    .filter((item) => {
      const itemIsAdult =
        item?.lastReadEpisode?.contentInfo?.isAdult ||
        item?.lastReadEpisode?.isAdult;
      console.log(
        "Filtering item:",
        item?.contentInfo?.id,
        "isAdult:",
        itemIsAdult,
        "isAdultVerified:",
        isAdultVerified
      );
      if (isAdultVerified === "active") {
        return itemIsAdult === false;
      } else if (isAdultVerified === "inactive") {
        return itemIsAdult === true;
      }
      return true; // Thêm trường hợp mặc định
    })
    .sort((a, b) => {
      const timeA = new Date(a?.lastUpdateTime || 0).getTime();
      const timeB = new Date(b?.lastUpdateTime || 0).getTime();
      return timeB - timeA;
    })
    .map((i) => {
      console.log(i, "totalEpisodeCount");
      return {
        ...i.contentInfo,
        imageUrl: i.contentInfo?.imagePc,
        watchedEpisodes: i.idsEpisodeRead?.length || 0,
        totalEpisodes: i.lastReadEpisode?.totalEpisodeCount,
      };
    });

  console.log(list, "list");
  console.log(contentWatchedView, "contentWatchedView");
  return (
    <>
      {list.length > 0 && (
        <div className="container max-w-7xl mx-auto px-5 pt-[30px]">
          <ComicsListHome
            list={list}
            title={t("home.recent_read")}
            iconUrl=""
            itemLength={isUnderSm ? 2 : 7}
            onHandleClick={() => router.push("/my-library")}
          />
        </div>
      )}
    </>
  );
};

export default RecentlyRead;
