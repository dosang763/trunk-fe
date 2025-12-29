"use client";

import classNames from "classnames";
import ItemCard, { ItemCardProps } from "./ItemCard";
import AppCheckbox from "../base/AppCheckbox";
import { Link } from "@/i18n/routing";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";
import { toSlug } from "@/utils";

type ItemCardSelectProps = ItemCardProps & {
  isEdit?: boolean;
  checked?: boolean;
  onChange?: (data: boolean) => void;
};

const ItemCardSelect = ({
  isEdit,
  checked,
  onChange,
  ...rest
}: ItemCardSelectProps) => {
  const [isMobile] = useWindowResizeMobile(768);
  return (
    <div className="relative">
      {isEdit && (
        <AppCheckbox
          className="absolute z-10 top-2.5 left-2.5 select-none "
          classNameInput="bg-white dark:bg-primary2"
          size="l"
          checked={checked}
          onChange={(e) => {
            onChange?.(e.target.checked);
          }}
        />
      )}
      <Link href={`/${rest.id}/${toSlug(rest?.title || "")}`} passHref>
        <ItemCard
          {...rest}
          className={classNames(
            {
              "lg:hover:scale-none!": isEdit,
            },
            rest.className
          )}
          cssTitle="!text-[14px]"
          cssReadPageEpisode={
            isMobile ? "!text-[12px] !mt-[5px]" : "!text-[14px] !mt-[8px]"
          }
          classNameCard="w-full h-auto !aspect-[162/227] !md:aspect-[238/333] border-none"
        />
      </Link>
    </div>
  );
};

export default ItemCardSelect;
