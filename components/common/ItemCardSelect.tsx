"use client";

import classNames from "classnames";
import ItemCard, { ItemCardProps } from "./ItemCard";
import AppCheckbox from "../base/AppCheckbox";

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
          className="absolute z-10 top-2.5 left-2.5"
          classNameInput="bg-white"
          size="l"
          checked={checked}
          onChange={(e) => {
            onChange?.(e.target.checked);
          }}
        />
      )}
      <ItemCard
        {...rest}
        className={classNames("hover: scale-100!", rest.className)}
      />
    </div>
  );
};

export default ItemCardSelect;
