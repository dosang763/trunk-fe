"use client";

import MusicPointIcon from "@/public/icons/music-point.svg";

import { ContentService } from "@/services/content/ContentService";
import classNames from "classnames";
import { useTranslations } from "next-intl";
import { useLayoutEffect, useState, useRef, useCallback } from "react";
import AppButton from "../base/AppButton";
import Skeleton from "./Skeleton";
import { useTheme } from "@/hooks/useTheme";

interface GenreFilterProps {
  selected?: number;
  className?: string;
  onClick?: (data: number) => void;
}

const GenreFilter = ({
  selected = -1,
  className,
  onClick,
}: GenreFilterProps) => {
  const t = useTranslations("common");
  const [list, setList] = useState<
    {
      value: number;
      label: string;
      icon?: React.ReactNode;
      darkColor?: string;
      lightColor?: string;
    }[]
  >([]);
  const [isLoading, setIsLoading] = useState(false);
  const { isDarkMode } = useTheme();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (!scrollContainerRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
    setScrollLeft(scrollContainerRef.current.scrollLeft);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!isDragging || !scrollContainerRef.current) return;
      e.preventDefault();
      const x = e.pageX - scrollContainerRef.current.offsetLeft;
      const walk = (x - startX) * 2; // Scroll speed multiplier
      scrollContainerRef.current.scrollLeft = scrollLeft - walk;
    },
    [isDragging, startX, scrollLeft]
  );

  useLayoutEffect(() => {
    setIsLoading(true);
    (async () => {
      await ContentService.getContentGenreListPopular()
        .then((res) => {
          console.log(res.data);
          setList(
            res.data.data.map((i) => ({
              value: i.id,
              label: i.name,
              darkColor: i.darkColor,
              lightColor: i.lightColor,
            }))
          );
        })
        .finally(() => setIsLoading(false));
    })();
  }, []);

  const isActive = (value: number) => selected === value;
  return (
    <div
      ref={scrollContainerRef}
      className={classNames(
        "flex flex-row gap-1.5 overflow-x-auto overflow-y-hidden whitespace-nowrap scrollbar-hide select-none",
        className,
        { "cursor-grabbing": isDragging, "cursor-grab": !isDragging }
      )}
      onMouseDown={handleMouseDown}
      onMouseLeave={handleMouseLeave}
      onMouseUp={handleMouseUp}
      onMouseMove={handleMouseMove}
    >
      <Skeleton
        loading={isLoading}
        className="flex flex-row gap-1.5 overflow-x-auto overflow-y-hidden whitespace-nowrap scrollbar-hide"
        items={
          <>
            <div className="w-[100px] h-[38px] rounded-[20px] bg-skeleton" />
            <div className="w-[100px] h-[38px] rounded-[20px] bg-skeleton" />
            <div className="w-[100px] h-[38px] rounded-[20px] bg-skeleton" />
            <div className="w-[100px] h-[38px] rounded-[20px] bg-skeleton" />
          </>
        }
      >
        {[
          {
            value: -1,
            label: t("all"),
            icon: <MusicPointIcon />,
            darkColor: "",
            lightColor: "",
          },
          ...list,
        ].map((i) => (
          <button
            key={i.value}
            className={classNames(
              "cursor-pointer flex w-fit rounded-full text-sm px-[13px] py-[9px] font-bold! gap-1 flex-shrink-0 hover:bg-transparent",
              {
                "active text-white dark:text-white border": isActive(i.value),
              },
              {
                "text-primary2 dark:text-white bg-transparent border !border-secondary/18 dark:!border-neutral-gray8/16":
                  !isActive(i.value),
              }
            )}
            onClick={() => onClick?.(i.value)}
            style={{
              backgroundColor: isActive(i.value)
                ? i.value === -1 ||
                  i.darkColor === null ||
                  i.lightColor === null
                  ? "red"
                  : isDarkMode
                  ? i?.darkColor
                  : i?.lightColor
                : "",
              borderColor: isActive(i.value)
                ? i.value === -1 ||
                  i.darkColor === null ||
                  i.lightColor === null
                  ? "red"
                  : isDarkMode
                  ? i?.darkColor
                  : i?.lightColor
                : "",
            }}
          >
            {i.icon}
            {i.label}
          </button>
        ))}
      </Skeleton>
    </div>
  );
};

export default GenreFilter;
