import classNames from "classnames";
import Image, { StaticImageData } from "next/image";
import React from "react";

export type TCharacterAttributeDetail = {
  label: string;
  value: string | number | undefined;
  image: StaticImageData;
};

interface Props {
  items: Array<TCharacterAttributeDetail>;
}

export const CharacterAttributeDetailRow = ({ items }: Props) => {
  return (
    <div
      className={classNames(
        "flex gap-y-5 py-2",
        "lg:items-center lg:justify-between lg:border-t lg:border-black/10 lg:py-4",
        "border-t border-black/10 dark:border-white/10 pt-5 lg:pt-4",
      )}
    >
      {items.map((item, index) => (
        <div key={index} className="flex flex-row items-center flex-1">
          <div className="flex justify-center items-center w-icon-lg h-icon-lg rounded-xl bg-[#F0F0F0] dark:bg-[#2f2f2f]">
            <Image src={item.image} alt="" width="20px" height="20px" />
          </div>
          <div className="ml-3">
            <div className="text-h9 text-black/50 dark:text-white/50">{item.label}</div>
            <div className="mt-1 text-base text-black dark:text-white font-semibold">
              {item.value}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
