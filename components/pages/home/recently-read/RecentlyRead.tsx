"use client";

import ComicsListHome from "@/components/pages/home/recently-read/ComicsListHome";
import { useAppSelector } from "@/stores/hook";
import { IDataRecentlyItem } from "./DisplayItem";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";
import { useTranslations } from "next-intl";

const RecentlyRead = () => {
  const { contentWatchedView } = useAppSelector(
    (state) => state.contentWatched
  );
  const [isUnderSm] = useWindowResizeMobile(640);
  const t = useTranslations("common");

  const list: IDataRecentlyItem[] = Object.values(contentWatchedView).map(
    (i) => {
      return {
        ...i.contentInfo,
        imageUrl: i.contentInfo?.imagePc,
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
        onHandleClick={() => {}}
      />
    </div>
  );
};

export default RecentlyRead;
