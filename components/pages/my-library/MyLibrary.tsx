"use client";

import Search1Icon from "@/public/icons/search1.svg";

import AppButton from "@/components/base/AppButton";
import AppInput from "@/components/base/AppInput";
import DisplayEmptyItems from "@/components/common/DisplayEmptyItems";
import NoticeSection from "@/components/common/NoticeSection";
import Skeleton from "@/components/common/Skeleton";
import UseRecentlyContentRead from "@/hooks/useRecentlyContentRead";
import { contentAsyncActions } from "@/stores/content/contentSlice";
import { useAppDispatch, useAppSelector } from "@/stores/hook";
import classNames from "classnames";
import { useLayoutEffect, useMemo, useState } from "react";
import LibraryEmpty from "./LibraryEmpty";
import TopBingedSeries from "./TopBingedSeries";
import { IContentContent } from "@/services/content/ContentService.type";
import AppCheckbox from "@/components/base/AppCheckbox";
import ItemCardSelect from "@/components/common/ItemCardSelect";
import { modalSliceActions } from "@/stores/modal/modalSlice";
import { IFilterOption } from "@/components/common/modals/FilterOptionByModal";

const sortByList: IFilterOption[] = [
  {
    id: 1,
    label: "Newest",
    value: "newest",
    name: "sort-by",
  },
  {
    id: 2,
    label: "Oldest",
    value: "oldest",
    name: "sort-by",
  },
];

const MyLibrary = () => {
  const dispatch = useAppDispatch();
  const { dailyCalendar } = useAppSelector((state) => state.content);
  const [tab, setTab] = useState<"current-reads">("current-reads");

  const [isLoading, setIsLoading] = useState(false);
  const [isEditLibrary, setIsEditLibrary] = useState(false);
  const [selected, setSelected] = useState<number[]>([]);

  const { getReadTime } = UseRecentlyContentRead();

  const list = useMemo(() => {
    if (!dailyCalendar || dailyCalendar.contents.length === 0) return [];
    return dailyCalendar?.contents.reduce((prev, curr) => {
      return [...prev, ...curr.contents];
    }, [] as IContentContent[]);
  }, [dailyCalendar]);

  useLayoutEffect(() => {
    (async () => {
      setIsLoading(true);
      dispatch(
        contentAsyncActions.getDailyCalendar({
          key: "",
        })
      ).finally(() => setIsLoading(false));
    })();
  }, [dispatch]);

  const handleEditLibrary = () => {
    setIsEditLibrary((isEditLibrary) => !isEditLibrary);
  };
  const handleDelete = () => {};
  const handleCancel = () => {
    setSelected([]);
    setIsEditLibrary(false);
  };
  const onHandleClickSortBy = () => {
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/filter-option-by",
        propsState: {
          title: "Sort By",
          list: sortByList,
          defaultChecked: "oldest",
          onCloseHandler: () => {
            dispatch(modalSliceActions.shiftFromQueue());
          },
        },
      })
    );
  };

  console.log(dailyCalendar);

  return (
    <div className="container max-w-8xl mx-auto px-5 pt-5 sm:pt-[30px]">
      <NoticeSection
        title="My Library"
        description="You’d miss it even for a day, right? The one and only thrill that hits you instantly – Dunk Six!"
        className="hidden sm:flex"
      />
      <div
        className={classNames(
          "flex flex-col xs:flex-row justify-between md:justify-start items-center gap-4 md:gap-[60px] mt-[30px] border-b border-black/6"
        )}
      >
        <div
          className={classNames(
            "min-h-[51px] h-full pt-2.5 text-base font-medium text-primary2 select-none cursor-pointer",
            "transition-all duration-75 ease-in-out",
            "border-b-[3px] border-transparent",
            {
              "font-bold! border-primary2!": tab === "current-reads",
            }
          )}
          onClick={() => setTab("current-reads")}
        >
          Current Reads
        </div>
      </div>
      {isEditLibrary ? (
        <div className="flex flex-row items-center justify-between py-1 mt-3.5">
          <div className="flex flex-row items-center gap-3.5">
            <AppCheckbox
              className=""
              size="l"
              checked={selected.length === list.length}
              onChange={(e) => {
                if (e.target.checked) {
                  setSelected(list.map((i) => i.id));
                } else {
                  setSelected([]);
                }
              }}
            />
            <div className="inline-block">
              <span
                className={classNames("text-base leading-[22px] font-bold", {
                  "text-error": selected.length > 0,
                })}
              >
                {selected.length}
              </span>
              <span className="ml-1 text-secondary/60 text-base">
                Title Selected
              </span>
            </div>
          </div>
          <div className="flex flex-row gap-1">
            <AppButton
              variant="outlined"
              color="tertiary"
              size="s"
              className="w-[124px] transition-none"
              onClick={handleCancel}
            >
              Cancel
            </AppButton>
            <AppButton
              variant="contained"
              color="primary"
              size="s"
              className="w-[124px] transition-none"
              onClick={handleDelete}
            >
              Delete
            </AppButton>
          </div>
        </div>
      ) : (
        <div className="flex flex-row items-center justify-between py-1 mt-3.5">
          <div className="text-sm font-bold">All (6)</div>
          <div className="flex flex-row gap-1">
            <AppInput
              variant="outlined"
              className="bg-tertiary/8 w-[300px] shrink-0"
              placeholder="Search Titles"
              renderPrefixInput={<Search1Icon />}
            />
            <AppButton
              variant="outlined"
              color="tertiary"
              size="s"
              className="w-[120px] transition-none"
              onClick={onHandleClickSortBy}
            >
              Latest
            </AppButton>
            <AppButton
              variant="outlined"
              color="tertiary"
              size="s"
              className="w-full max-w-[64px] transition-none"
              onClick={handleEditLibrary}
            >
              Edit
            </AppButton>
          </div>
        </div>
      )}

      <Skeleton
        loading={isLoading}
        items={
          <div className="grid grid-cols-1 min-sm:grid-cols-2 min-lg:grid-cols-4 gap-x-[15px] gap-y-[50px] mt-[30px]">
            <DisplayEmptyItems lengthItem={8} className="h-[455px]" />
          </div>
        }
      >
        {list?.length === 0 ? (
          <>
            <LibraryEmpty className="mt-[30px]" />
            <TopBingedSeries className="my-[30px] justify-center text-[24px] leading-[28px]" />
          </>
        ) : (
          <div className="grid grid-cols-1 min-sm:grid-cols-2 min-lg:grid-cols-4 gap-x-[15px] gap-y-[50px] mt-[30px]">
            {list?.length &&
              list.map((e, i) => (
                <ItemCardSelect
                  id={i}
                  key={i}
                  title={e.title}
                  imageUrl={e.imagePc}
                  totalEpisode={e.episodeCount}
                  readPageEpisode={getReadTime(e.id)}
                  checked={selected.includes(e.id)}
                  onChange={(state) =>
                    !state
                      ? setSelected(selected.filter((i) => i !== e.id))
                      : setSelected([...selected, e.id])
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
