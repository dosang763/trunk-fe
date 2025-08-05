"use client";

import { type SyntheticEvent, useEffect, useState } from "react";
// import CaretDoubleLeftIcon from "@/assets/icons/CaretDoubleLeft.svg";
// import CaretLeftIcon from "@/assets/icons/CaretLeft.svg";
import ChevronRightIcon from "@/public/icons/chevron-right.svg";
import classNames from "classnames";

type PageType =
  | "page"
  | "first"
  | "last"
  | "next"
  | "previous"
  | "start-ellipsis"
  | "end-ellipsis";

type AppPaginationProps = {
  count?: number;
  disabled?: boolean;
  defaultPage?: number;
  hideNextButton?: boolean;
  hidePrevButton?: boolean;
  showFirstButton?: boolean;
  showLastButton?: boolean;

  className?: string;
  onPageChange?: (page: number) => void;
};

const AppPagination = ({
  count = 10,
  defaultPage = 1,
  disabled = false,
  hideNextButton = false,
  hidePrevButton = false,
  showFirstButton = false,
  showLastButton = false,
  className,
  onPageChange,
}: AppPaginationProps) => {
  const [page, setPage] = useState<number | null>(defaultPage);
  const range = (start: number, end: number) => {
    const length = end - start + 1;
    return Array.from(
      {
        length,
      },
      (_, i) => start + i
    );
  };

  useEffect(() => {
    setPage(defaultPage);
  }, [defaultPage]);

  const buttonPage = (type: PageType) => {
    if (!page) return null;
    switch (type) {
      case "previous":
        return page - 1;
      case "next":
        return page + 1;
      case "first":
        return 1;
      case "last":
        return count;
      default:
        return null;
    }
  };

  const handleClick = (
    event: SyntheticEvent<Element, Event>,
    value: number | null
  ) => {
    event.preventDefault();
    if (!value) return;
    setPage(value);
    // const currentPage = Math.min(page || defaultPage, count);
    onPageChange?.(value);
  };

  const siblingCount = 1;
  const boundaryCount = 1;

  const startPages = range(1, Math.min(boundaryCount, count));
  const endPages = range(
    Math.max(count - boundaryCount + 1, boundaryCount + 1),
    count
  );
  const siblingsStart = Math.max(
    Math.min(
      // Natural start
      (page || 0) - siblingCount,
      // Lower boundary when page is high
      count - boundaryCount - siblingCount * 2 - 1
    ),
    // Greater than startPages
    boundaryCount + 2
  );
  const siblingsEnd = Math.min(
    Math.max(
      // Natural end
      (page || 0) + siblingCount,
      // Upper boundary when page is low
      boundaryCount + siblingCount * 2 + 2
    ),
    // Less than endPages
    endPages.length > 0 && endPages[0] ? endPages[0] - 2 : count - 1
  );

  const itemList = [
    ...(showFirstButton ? ["first"] : []),
    ...(hidePrevButton ? [] : ["previous"]),
    ...startPages,
    ...(siblingsStart > boundaryCount + 2
      ? ["start-ellipsis"]
      : boundaryCount + 1 < count - boundaryCount
      ? [boundaryCount + 1]
      : []),
    ...range(siblingsStart, siblingsEnd),
    ...(siblingsEnd < count - boundaryCount - 1
      ? ["end-ellipsis"]
      : count - boundaryCount > boundaryCount
      ? [count - boundaryCount]
      : []),
    ...endPages,
    ...(hideNextButton ? [] : ["next"]),
    ...(showLastButton ? ["last"] : []),
  ] as (PageType | number)[];

  const itemListResult: {
    type: PageType;
    page: number | null;
    selected: boolean;
    disabled: boolean;
    onClick: React.ReactEventHandler;
  }[] = itemList.map((item) => {
    return typeof item === "number"
      ? {
          type: "page",
          page: item,
          selected: page === item,
          onClick: (event) => {
            handleClick(event, item);
          },
          disabled,
        }
      : {
          type: item,
          page: buttonPage(item),
          selected: false,
          onClick: (event) => {
            handleClick(event, buttonPage(item));
          },
          disabled:
            disabled ||
            (item === "next" || item === "last"
              ? (page || 0) >= count
              : page === 1),
        };
  });

  return (
    <div className={classNames("flex flex-row items-center gap-2", className)}>
      {itemListResult.map((item, index) => {
        if (item.type === "start-ellipsis" || item.type === "end-ellipsis") {
          return (
            <button
              key={`${item.page}-${index}`}
              className="text-base font-bold w-8 aspect-square rounded-xs dark:text-white"
            >
              •••
            </button>
          );
        } else if (item.type === "page") {
          return (
            <button
              key={`${item.page}-${index}`}
              onClick={item.onClick}
              disabled={item.disabled}
              className={classNames(
                "text-[14px] font-normal w-10 aspect-square rounded-md border border-secondary/30 cursor-pointer",
                {
                  "text-white bg-primary2 border-transparent dark:text-primary2 dark:bg-white dark:border-primary2":
                    item.selected,
                  "text-primary2 dark:text-white dark:border-neutral-gray8/30 dark:bg-primary2":
                    !item.selected,
                }
              )}
            >
              {item.page}
            </button>
          );
        } else {
          return (
            <button
              key={`${item.page}-${index}`}
              style={{ opacity: item.disabled ? 0.5 : 1 }}
              onClick={item.onClick}
              disabled={item.disabled}
              className={classNames(
                "flex items-center justify-center w-10 aspect-square",
                {
                  "cursor-not-allowed": item.disabled,
                  "cursor-pointer": !item.disabled,
                }
              )}
            >
              {/* {(item.type === "first" || item.type === "last") && (
                <CaretDoubleLeftIcon
                  className={item.type === "last" ? "rotate-180" : ""}
                />
              )} */}
              {(item.type === "previous" || item.type === "next") && (
                <ChevronRightIcon
                  className={
                    item.type === "next"
                      ? "dark:text-white"
                      : "rotate-180 dark:text-white"
                  }
                />
              )}
            </button>
          );
        }
      })}
    </div>
  );
};

export default AppPagination;
