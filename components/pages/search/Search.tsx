"use client";

import Search24Icon from "@/public/icons/search24.svg";

import DisplayEmptyItems from "@/components/common/DisplayEmptyItems";
import Skeleton from "@/components/common/Skeleton";
import { useCallback, useLayoutEffect, useState } from "react";
import ItemCardSelect from "@/components/common/ItemCardSelect";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import { contentAsyncActions } from "@/stores/content/contentSlice";
import { SORT_BY, SORT_DIRECTION } from "@/constants/enum";
import { IParamsRecentlyRead } from "@/services/content/ContentService.type";
import SearchEmpty from "./SearchEmpty";
import AppInput from "@/components/base/AppInput";

const Search = () => {
  const dispatch = useAppDispatch();
  const { contentRecentlyReads, sortBy } = useAppSelector(
    (state) => state.content
  );

  const [selected, setSelected] = useState<IParamsRecentlyRead[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchContent = useCallback(async () => {
    setIsLoading(true);
    const [sort, sortOrder] = sortBy.split("-");
    dispatch(
      contentAsyncActions.getRecentlyReads({
        sortBy: sort as SORT_BY,
        sortOrder: sortOrder as SORT_DIRECTION,
      })
    ).finally(() => setIsLoading(false));
  }, [dispatch, setIsLoading, sortBy]);

  useLayoutEffect(() => {
    fetchContent();
  }, [fetchContent]);

  return (
    <div className="container max-w-8xl mx-auto px-5 pt-5 sm:pt-[30px]">
      <div className="flex flex-row items-center justify-between gap-5 pb-2.5 border-b border-[#D9D9D9]">
        <h1 className="font-extrabold text-primary2">Search</h1>
        <AppInput
          type="text"
          variant="outlined"
          renderPrefixInput={<Search24Icon />}
          placeholder="Search for Title"
          className=""
          classNameRoot="max-w-[500px] w-full bg-tertiary/8"
        />
      </div>
      <Skeleton
        loading={isLoading}
        items={
          <div className="grid grid-cols-1 min-sm:grid-cols-2 min-lg:grid-cols-4 gap-x-[15px] gap-y-[50px] mt-[30px]">
            <DisplayEmptyItems lengthItem={8} className="h-[455px]" />
          </div>
        }
      >
        {contentRecentlyReads?.length === 0 ? (
          <SearchEmpty className="mt-[30px]" />
        ) : (
          <div className="mt-[30px]">
            <div className="text-huge font-bold text-primary2 mb-2.5">
              2 Results for <span className="text-primary">Line</span>
            </div>
            <div className="grid grid-cols-2 min-sm:grid-cols-2 min-lg:grid-cols-4 gap-x-[15px] gap-y-[50px]">
              {contentRecentlyReads.map((e) => (
                <ItemCardSelect
                  key={e.content.id}
                  id={e.content.id}
                  title={e.content.title}
                  imageUrl={e.content.imagePc}
                  totalEpisode={e.content.countEpisode}
                  readPageEpisode={e.content.countUserContent}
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
                />
              ))}
            </div>
          </div>
        )}
      </Skeleton>
    </div>
  );
};

export default Search;
