"use client";

import DisplayEmptyItems from "@/components/common/DisplayEmptyItems";
import NoticeSection from "@/components/common/NoticeSection";
import Skeleton from "@/components/common/Skeleton";
import { useCallback, useLayoutEffect, useState } from "react";
import LibraryEmpty from "./LibraryEmpty";
import useDebounce from "@/hooks/useDebounce";

import ItemCardSelect from "@/components/common/ItemCardSelect";
import FilterLibrary from "./FilterLibrary";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { contentAsyncActions } from "@/stores/content/contentSlice";
import { SORT_BY, SORT_DIRECTION } from "@/constants/enum";
import { IParamsRecentlyRead } from "@/services/content/ContentService.type";
import { contentWatchedAsyncActions } from "@/stores/content/contentWatchedSlice";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";
import AppTab from "@/components/base/AppTab";
import { tabList } from "./helper";
import { useTranslations } from "next-intl";
import useAuth from "@/hooks/useAuth";
import { useSelectImageByMode } from "@/hooks/useSelectImageByMode";

const MyLibrary = () => {
  const dispatch = useAppDispatch();
  const { contentRecentlyReads, sortBy } = useAppSelector(
    (state) => state.content
  );
  const { isAuth } = useAuth();
  const { safeMode } = useAppSelector((state) => state.auth);
  const t = useTranslations("common");
  const { selectOnlyPcImage } = useSelectImageByMode();

  const [isEditLibrary, setIsEditLibrary] = useState(false);
  const [selected, setSelected] = useState<IParamsRecentlyRead[]>([]);
  const [tab, setTab] = useState<string>(tabList[0].value);
  const [isLoading, setIsLoading] = useState(false);
  const [isUnderSm] = useWindowResizeMobile(640);
  const [searchTitle, setSearchTitle] = useState("");

  const fetchContent = useCallback(async () => {
    setIsLoading(true);
    const [sort, sortOrder] = sortBy.split("-");
    dispatch(
      contentAsyncActions.getRecentlyReads({
        sortBy: sort as SORT_BY,
        sortOrder: sortOrder as SORT_DIRECTION,
        searchTitle: searchTitle || undefined,
      })
    ).finally(() => setIsLoading(false));
  }, [dispatch, setIsLoading, sortBy, searchTitle, isAuth, safeMode]);

  const handleEditLibrary = () => {
    setIsEditLibrary((isEditLibrary) => !isEditLibrary);
  };
  const handleCancel = () => {
    setSelected([]);
    setIsEditLibrary(false);
  };

  const onHandleDelete = async () => {
    await dispatch(
      contentAsyncActions.deleteRecentlyReads({ contentIds: selected })
    )
      .unwrap()
      .then(() => {
        setIsEditLibrary(false);
        setSelected([]);
        fetchContent();

        //Update store recently watched
        // selected.forEach((item) => {
        //   dispatch(contentWatchedActions.removeContentWatched(item.contentId));
        // });
        dispatch(contentWatchedAsyncActions.getRecentlyWatched());
      });
  };

  useLayoutEffect(() => {
    fetchContent();
  }, [fetchContent]);

  return (
    <div className="container max-w-6xl1 mx-auto px-5 pt-5 sm:pt-[30px]">
      <NoticeSection
        title={t("my-library.my-library")}
        description={isUnderSm ? "" : t("daily.daily-calendar-description")}
        className="max-sm:justify-center max-sm:py-2"
        classNameTitle="max-sm:text-btn-lg!"
      />
      <AppTab
        listTab={tabList}
        tab={tab}
        setTab={setTab}
        className="mt-2.5 sm:mt-[30px]"
      />
      <FilterLibrary
        isChecked={
          contentRecentlyReads.length > 0 &&
          selected.length === contentRecentlyReads.length
        }
        isEditLibrary={isEditLibrary}
        totalSelected={selected.length}
        total={contentRecentlyReads?.length}
        searchTitle={searchTitle}
        onSearchChange={setSearchTitle}
        onHandleCheckAll={(checked) => {
          if (checked) {
            setSelected(
              contentRecentlyReads.map((i) => ({
                contentId: i.content.id,
                episodeId: i.episode.id,
              }))
            );
          } else {
            setSelected([]);
          }
        }}
        onHandleDelete={onHandleDelete}
        onHandleCancel={handleCancel}
        onHandleEditLibrary={handleEditLibrary}
      />
      <Skeleton
        loading={isLoading}
        items={
          <div className="grid grid-cols-1 min-sm:grid-cols-2 min-lg:grid-cols-4 gap-x-[11px] md:gap-x-[13.33px] gap-y-[20px] md:gap-y-[50px] mt-[30px]">
            <DisplayEmptyItems
              lengthItem={8}
              className="aspect-[162/227] md:aspect-[300/420]"
            />
          </div>
        }
      >
        {contentRecentlyReads?.length === 0 ? (
          <LibraryEmpty className="mt-[30px]" />
        ) : (
          <div className="grid grid-cols-2 min-sm:grid-cols-2 min-lg:grid-cols-5 gap-x-[11px] md:gap-x-[13.33px] gap-y-[20px] md:gap-y-[50px] mt-[30px]">
            {contentRecentlyReads.map((e) => (
              <ItemCardSelect
                key={e.content.id}
                id={e.content.id}
                title={e.content.title}
                imageUrl={selectOnlyPcImage(e.content)}
                totalEpisode={e.content.countEpisode}
                readPageEpisode={e.content.countUserContent}
                isLike={e.content.isLiked ?? false}
                checked={
                  selected.findIndex((i) => i.contentId === e.content.id) > -1
                }
                onChange={(state) =>
                  !state
                    ? setSelected(
                        selected.filter((i) => i.contentId !== e.content.id)
                      )
                    : setSelected([
                        ...selected,
                        {
                          contentId: e.content.id,
                          episodeId: e.episode.id,
                        },
                      ])
                }
                isEdit={isEditLibrary}
              />
            ))}
          </div>
        )}
      </Skeleton>
    </div>
  );
};

export default MyLibrary;
