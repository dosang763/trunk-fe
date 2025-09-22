"use client";

import ComicsListHome from "@/components/pages/home/recently-read/ComicsListHome";
import { useAppSelector } from "@/stores/hook";
import { IDataRecentlyItem } from "./DisplayItem";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { contentAsyncActions } from "@/stores/content/contentSlice";
import { useAppDispatch } from "@/stores/hook";
import { SORT_BY, SORT_DIRECTION } from "@/constants/enum";

const RecentlyRead = () => {
  const dispatch = useAppDispatch();
  const [isLoading, setIsLoading] = useState(false);

  const { contentWatchedView } = useAppSelector(
    (state) => state.contentWatched
  );

  const [isUnderSm] = useWindowResizeMobile(640);
  const t = useTranslations("common");
  const router = useRouter();

  const list: IDataRecentlyItem[] = Object.values(contentWatchedView)
    .filter((item) => item !== null)
    .sort((a, b) => {
      const timeA = new Date(a?.lastUpdateTime || 0).getTime();
      const timeB = new Date(b?.lastUpdateTime || 0).getTime();
      return timeB - timeA;
    })
    .map((i) => {
      return {
        ...i.contentInfo,
        imageUrl: i.contentInfo?.imagePc,
      };
    });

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
