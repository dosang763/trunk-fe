"use client";

import ComicsListHome from "@/components/pages/home/recently-read/ComicsListHome";
import { useAppSelector } from "@/stores/hook";
import { IDataRecentlyItem } from "./DisplayItem";

const RecentlyRead = () => {
  const { contentWatchedView } = useAppSelector(
    (state) => state.contentWatched
  );
  const list: IDataRecentlyItem[] = Object.values(contentWatchedView).map(
    (i) => {
      return {
        ...i.contentInfo,
        imageUrl: i.contentInfo?.imagePc,
      };
    }
  );

  return (
    <div className="container max-w-7xl mx-auto px-5 mt-[30px]">
      <ComicsListHome
        list={list}
        title="Recently Read"
        iconUrl=""
        itemLength={7}
        onHandleClick={() => {}}
      />
    </div>
  );
};

export default RecentlyRead;
