"use client";

import ComicsListHome from "@/components/pages/home/recently-read/ComicsListHome";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { IDataRecentlyItem } from "./DisplayItem";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { SORT_BY, SORT_DIRECTION } from "@/constants/enum";
import { contentAsyncActions } from "@/stores/content/contentSlice";
import { useCallback, useEffect, useState } from "react";

const RecentlyRead = () => {
  const dispatch = useAppDispatch();
  const { contentRecentlyReads, sortBy } = useAppSelector(
    (state) => state.content
  );
  const [isUnderSm] = useWindowResizeMobile(640);
  const [isLoading, setIsLoading] = useState(false);

  const t = useTranslations("common");
  const router = useRouter();

  const fetchContent = useCallback(async () => {
    const [sort, sortOrder] = sortBy.split("-");
    dispatch(
      contentAsyncActions.getRecentlyReads({
        sortBy: sort as SORT_BY,
        sortOrder: sortOrder as SORT_DIRECTION,
      })
    ).finally(() => setIsLoading(false));
  }, [sortBy]);

  useEffect(() => {
    fetchContent();
  }, [fetchContent]);

  const list: IDataRecentlyItem[] = Object.values(contentRecentlyReads).map(
    (i) => {
      return {
        ...i.content,
        imageUrl: i.content?.imagePc,
      };
    }
  );

  return (
    <div className="container max-w-7xl mx-auto px-5 pt-[30px]">
      <ComicsListHome
        list={list}
        title={t("home.recent_read")}
        iconUrl=""
        itemLength={isUnderSm ? 2 : 7}
        onHandleClick={() => router.push("/my-library")}
      />
    </div>
  );
};

export default RecentlyRead;
