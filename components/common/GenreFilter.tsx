"use client";

import MusicPointIcon from "@/public/icons/music-point.svg";

import classNames from "classnames";
import AppButton from "../base/AppButton";
import { useLayoutEffect, useState } from "react";
import { ContentService } from "@/services/content/ContentService";
import Skeleton from "./Skeleton";
import { useTranslations } from "next-intl";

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
    { value: number; label: string; icon?: React.ReactNode }[]
  >([]);
  const [isLoading, setIsLoading] = useState(false);
  useLayoutEffect(() => {
    setIsLoading(true);
    (async () => {
      await ContentService.getContentGenreList()
        .then((res) => {
          setList(
            res.data.data.genres.map((i) => ({ value: i.id, label: i.name }))
          );
        })
        .finally(() => setIsLoading(false));
    })();
  }, []);

  const isActive = (value: number) => selected === value;
  return (
    <div
      className={classNames("flex flex-row gap-1.5 overflow-auto", className)}
    >
      <Skeleton
        loading={isLoading}
        className="flex flex-row gap-1.5 overflow-auto"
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
          { value: -1, label: t("all"), icon: <MusicPointIcon /> },
          ...list,
        ].map((i) => (
          <AppButton
            key={i.value}
            className={classNames(
              "w-fit rounded-full text-sm py-[9px]! text-primary2 font-bold! gap-1",
              {
                active: isActive(i.value),
              }
            )}
            variant={isActive(i.value) ? "contained" : "outlined"}
            color={isActive(i.value) ? "primary" : "tertiary"}
            onClick={() => onClick?.(i.value)}
          >
            {i.icon}
            {i.label}
          </AppButton>
        ))}
      </Skeleton>
    </div>
  );
};

export default GenreFilter;
