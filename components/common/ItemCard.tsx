"use client";

import classNames from "classnames";
import Image from "next/image";
import { IDataCardItem } from "./DisplayCardList";
import { useTranslations } from "next-intl";

export type ItemCardProps = IDataCardItem & {
  className?: string;
};
const ItemCard = ({
  imageUrl,
  topRank,
  isNew,
  isPopular,
  isUp,
  title,
  description,
  totalEpisode = 0,
  readPageEpisode = 0,
  className,
}: ItemCardProps) => {
  const t = useTranslations("common");
  return (
    <div
      className={classNames(
        "flex flex-col items-start relative lg:hover:scale-[1.04] transition-all rounded-base",
        className
      )}
    >
      <div className="w-full h-[230px] sm:h-[455px] relative rounded-[inherit] border border-black/6">
        <Image
          src={imageUrl || ""}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          unoptimized
          priority
          className="w-full h-full object-cover rounded-base overflow-hidden"
        />
        {(isNew || isPopular) && (
          <div className="absolute bottom-0 flex flex-row left-1/2 -translate-x-1/2">
            {isNew && isPopular ? (
              <>
                <BagdeBottom className="rounded-tl-xl">
                  {t("new.new-title")}
                </BagdeBottom>
                <BagdeBottom className="rounded-tr-xl bg-primary/80! text-white">
                  {t("popular.popular-title")}
                </BagdeBottom>
              </>
            ) : isNew ? (
              <BagdeBottom className="rounded-t-xl">
                {t("new.new-title")}
              </BagdeBottom>
            ) : (
              <BagdeBottom className="rounded-t-xl bg-primary/80! text-white">
                {t("popular.popular-title")}
              </BagdeBottom>
            )}
          </div>
        )}
        {isUp && (
          <div className="absolute right-2.5 top-2.5 w-10 h-[30px] text-xs font-black text-white bg-primary rounded-base flex justify-center items-center">
            {t("completed.up")}
          </div>
        )}
      </div>
      <div className="mt-3">
        <div className="text-huge text-primary2 font-bold dark:text-white">
          {title}
        </div>
        <div className="text-base font-medium text-secondary/60">
          {description}
        </div>
      </div>
      <div className="mt-3 py-1 px-2.5 text-sm md:text-base bg-tertiary/8 text-secondary/30 dark:bg-tertiary/18 dark:text-neutral-gray8/30 rounded-base md:rounded-[10px]">
        {readPageEpisode === 0
          ? totalEpisode
          : `${readPageEpisode}/${totalEpisode}`}
      </div>
      {topRank && (
        <div className="absolute -top-2 -left-2 bg-primary2/80 rounded-[6px] w-[50px] h-[50px] text-[30px] leading-[100%] text-white font-extrabold flex items-center justify-center">
          {topRank}
        </div>
      )}
    </div>
  );
};

export default ItemCard;

const BagdeBottom = ({
  children,
  className,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={classNames(
        "h-[35px] w-[100px] bg-white/80 text-base leading-[100%] text-primary2 font-extrabold flex items-center justify-center",
        className
      )}
    >
      {children}
    </div>
  );
};
