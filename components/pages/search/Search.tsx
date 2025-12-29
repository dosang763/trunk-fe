"use client";

import DisplayEmptyItems from "@/components/common/DisplayEmptyItems";
import Skeleton from "@/components/common/Skeleton";
import { useCallback, useEffect, useRef, useState } from "react";
import SearchEmpty from "./SearchEmpty";
import { TContentSearchData } from "@/services/content/types/Content.type";
import { ContentService } from "@/services/content/ContentService";
import AppInputSearch from "@/components/base/AppInput/AppInputSearch";
import { IMetaPage } from "@/services/type";
import ItemCard from "@/components/common/ItemCard";
import UseRecentlyContentRead from "@/hooks/useRecentlyContentRead";
import { Link } from "@/i18n/routing";
import { toSlug } from "@/utils";
import { useTranslations } from "next-intl";
import TopBingedSeries from "./TopBingedSeries";
import { SETTING_KEY } from "@/constants/enum";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";
import useAuth from "@/hooks/useAuth";
import { useAppSelector } from "@/stores/hook";
import { useSelectImageByMode } from "@/hooks/useSelectImageByMode";

const Search = () => {
  const t = useTranslations("common");
  const { getReadTime } = UseRecentlyContentRead();
  const [query, setQuery] = useState<string>("");
  const [listResult, setListResult] = useState<TContentSearchData[]>([]);
  const [meta, setMeta] = useState<Partial<IMetaPage>>({
    limit: 1000,
    page: 1,
    total: 0,
    totalPages: 0,
  });
  const { selectOnlyPcImage } = useSelectImageByMode();
  const [isLoading, setIsLoading] = useState(false);
  const [isMobile] = useWindowResizeMobile(1100);
  const { isAuth } = useAuth();
  const { safeMode } = useAppSelector((state) => state.auth);
  const prevSafeModeRef = useRef(safeMode);

  const reset = useCallback(() => {
    setQuery("");
    setListResult([]);
    setMeta({
      limit: 1000,
      page: 1,
      total: 0,
      totalPages: 0,
    });
  }, []);
  const handleSearch = useCallback(
    async (keyword: string) => {
      setQuery(keyword);

      if (keyword === "") {
        return reset();
      }
      setIsLoading(true);
      try {
        const res = await ContentService.searchContentList({
          keyword: keyword,
          limit: 1000,
          page: 1,
        });
        if (res.status === 200 && res.data.data.contents.length > 0) {
          setListResult(res.data.data.contents);
          setMeta({
            total: res.data.data.total,
            totalPages: res.data.data.totalPages,
          });
        } else {
          setListResult([]);
        }
      } catch (err) {
        console.log(err);
      } finally {
        setIsLoading(false);
      }
    },
    [reset]
  );

  useEffect(() => {
    if (prevSafeModeRef.current !== safeMode && query) {
      handleSearch(query);
    }
    prevSafeModeRef.current = safeMode;
  }, [safeMode, query, handleSearch]);

  const isNew = (content: TContentSearchData) => {
    return (
      content.settingClassification.findIndex(
        (i) => i.setting?.key === SETTING_KEY.NEW
      ) > -1
    );
  };

  const isEnd = (content: TContentSearchData) => {
    return (
      content.settingClassification.findIndex(
        (i) => i.setting?.key === SETTING_KEY.COMPLETED
      ) > -1
    );
  };

  return (
    <div className="container max-w-8xl mx-auto px-5 pt-5 sm:pt-[30px]">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between justify-start gap-[5px] lg:gap-5 lg:pb-2.5 lg:border-b lg:border-[#D9D9D9] dark:lg:border-white/20">
        <p className="font-extrabold text-primary2 dark:text-white text-[18px] lg:text-[28px]">
          {t("search.search-placeholder")}
        </p>
        <AppInputSearch onSearch={handleSearch} />
      </div>
      <Skeleton
        loading={isLoading}
        items={
          <div className="grid grid-cols-1 min-sm:grid-cols-2 min-lg:grid-cols-5 gap-x-[11px] md:gap-x-[13.33px] gap-y-[20px] md:gap-y-[50px] mt-[30px]">
            <DisplayEmptyItems
              lengthItem={10}
              className="!aspect-[162/227] !md:aspect-[238/333]"
            />
          </div>
        }
      >
        {listResult.length === 0 ? (
          <SearchEmpty className="mt-[30px]" />
        ) : (
          <div className="mt-[30px]">
            <div className="text-huge font-bold text-primary2 dark:text-white mb-2.5">
              {t.rich("search.number-of-results1", {
                number: String(meta.total || 0),
                query: query,
                key: (chunks) => <span className="text-red-500">{chunks}</span>,
              })}
            </div>
            <div className="grid grid-cols-2 min-sm:grid-cols-2 min-lg:grid-cols-5 gap-x-[11px] md:gap-x-[13.33px] gap-y-[20px] md:gap-y-[50px]">
              {listResult.map((content) => (
                <Link
                  href={`/${content.id}/${toSlug(content.title)}`}
                  passHref
                  key={content.id}
                >
                  <ItemCard
                    id={content.id}
                    imageUrl={selectOnlyPcImage(content)}
                    title={content.title}
                    totalEpisode={content.episodeCount}
                    readPageEpisode={content.countUserContent}
                    isFifteen={content.isFifteen}
                    isAdult={content.isAdult}
                    isNew={isNew(content)}
                    isEnd={isEnd(content)}
                    isLike={content.isLiked}
                    haveNewEpisode={content.haveNewEpisode}
                    classNameCard={"!aspect-[162/227] !md:aspect-[238/333]"}
                    cssTitle={"!text-[14px] !leading-[18.2px]"}
                    cssAuthor={"!text-[12px] !leading-[15.6px]"}
                  />
                </Link>
              ))}
            </div>
            <TopBingedSeries className="my-[30px] justify-center text-[24px] leading-[28px]" />
          </div>
        )}
      </Skeleton>
    </div>
  );
};

export default Search;
