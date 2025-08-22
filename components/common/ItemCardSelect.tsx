"use client";

import classNames from "classnames";
import ItemCard, { ItemCardProps } from "./ItemCard";
import AppCheckbox from "../base/AppCheckbox";
import { Link } from "@/i18n/routing";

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
  return (
    <div className="relative">
      {isEdit && (
        <AppCheckbox
          className="absolute z-10 top-2.5 left-2.5 select-none"
          classNameInput="bg-white"
          size="l"
          checked={checked}
          onChange={(e) => {
            onChange?.(e.target.checked);
          }}
        />
      )}
      <Link href={`/episode/${rest.id}`} passHref>
        <ItemCard
          {...rest}
          className={classNames(
            {
              "lg:hover:scale-none!": isEdit,
            },
            rest.className
          )}
        />
      </Link>
    </div>
  );
};

export default ItemCardSelect;
