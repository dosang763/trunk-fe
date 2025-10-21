"use client";

import { useTheme } from "@/hooks/useTheme";
import Heart24Icon from "@/public/icons/heart24.svg";
import { Genre } from "@/services/content/ContentService.type";
import { getTitleTruncationStyles } from "@/utils/titleTruncation";
import classNames from "classnames";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { IDataCardItem } from "./DisplayCardList";

export type ItemCardProps = IDataCardItem & {
  className?: string;
  infoCard?: {
    statusName?: string;
    statusEn?: string;
    limitAge?: string;
  };
  isEnd?: boolean;
  ageRating?: string;
  classNameCard?: string;
  genres?: Genre[];
  cssTitle?: string;
  cssReadPageEpisode?: string;
  cssAuthor?: string;
  classNameEmptyItems?: string;
};
const ItemCard = ({
  imageUrl,
  topRank,
  isEnd,
  title,
  description,
  totalEpisode = 0,
  readPageEpisode = 0,
  className,
  categories,
  isNew,
  isFifteen,
  isAdult,
  isLike,
  author,
  haveNewEpisode,
  classNameCard,
  genres,
  cssTitle,
  cssReadPageEpisode,
  cssAuthor,
  classNameEmptyItems,
}: ItemCardProps) => {
  const t = useTranslations("common");
  const { isDarkMode } = useTheme();

  // const renderCategory = () => {
  //   const renderColorTextCategory = (category: string) => {
  //     switch (category) {
  //       case "drama":
  //         return <span className="text-[#FF804E]">Drama</span>;
  //       case "romance":
  //         return <span className="text-[#FF78AC]">Romance</span>;
  //       case "bl":
  //         return <span className="text-[#F14FF4]">BL</span>;
  //       case "action":
  //         return <span className="text-[#0660FC]">Action</span>;
  //       case "school-life":
  //         return <span className="text-[#43BCD4]">School life</span>;
  //       case "historical":
  //         return <span className="text-[#AF7A51]">Historical</span>;
  //       case "horror":
  //         return <span className="text-[#B22020]">Horror</span>;
  //       case "thriller":
  //         return <span className="text-[#809030]">Thriller</span>;
  //       case "fantasy":
  //         return <span className="text-[#A549EF]">Fantasy</span>;
  //       case "sci-fi":
  //         return <span className="text-[#45C7A9]">Sci-Fi</span>;

  //       default:
  //         return (
  //           <span className="text-secondary/60 dark:text-white">
  //             {category}
  //           </span>
  //         );
  //     }
  //   };

  //   if (!categories || categories.length === 0) {
  //     return null;
  //   }

  //   return (
  //     <div className="flex flex-wrap gap-1 text-tiny md:text-sm font-normal md:font-medium">
  //       {categories.map((category, index) => (
  //         <div key={index} className="flex items-center gap-1">
  //           {renderColorTextCategory(category)}
  //           {index < categories.length - 1 && (
  //             <div className="min-w-[2px] max-w-[2px] min-h-[2px] max-h-[2px] bg-secondary/60 rounded-full " />
  //           )}
  //         </div>
  //       ))}
  //     </div>
  //   );
  // };

  const renderGenres = () => {
    if (!genres || genres.length === 0) {
      return null;
    }

    return (
      <div className="flex flex-wrap gap-1 text-[12px] md:text-[16px] font-normal md:font-medium">
        {genres.map((genre, index) => (
          <div key={genre?.id} className="flex items-center gap-1">
            <span
              style={{
                color: isDarkMode ? genre?.darkColor : genre?.lightColor,
              }}
            >
              {genre?.name}
            </span>
            {index < genres.length - 1 && (
              <div className="min-w-[2px] max-w-[2px] min-h-[2px] max-h-[2px] bg-secondary/60 rounded-full dark:bg-neutral-gray8/60" />
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div
      className={classNames(
        "flex flex-col items-start relative lg:hover:scale-[1.04] transition-all rounded-[10px]",
        className
      )}
    >
      <div
        className={classNames(
          classNameCard,
          classNameEmptyItems,
          "w-full h-[230px] relative rounded-[inherit] border border-black/6"
        )}
      >
        <div className="relative w-full h-full">
          <Image
            src={imageUrl || ""}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            unoptimized
            priority
            className="w-full h-full object-cover rounded-[10px] overflow-hidden"
          />
          {topRank && (
            <div className="absolute -bottom-2 -left-2 rounded-[6px] w-[40px] h-[40px] text-[30px] leading-[100%] text-white font-extrabold flex items-center justify-center" style={{backgroundColor: '#000000BF'}}>
              {topRank}
            </div>
          )}
        </div>
        {/* {(isNew || isPopular) && (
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
        )} */}
        <div className="absolute top-[5px] md:top-[10px] flex flex-row w-full">
          <div className="flex gap-[2px] ml-[7px] md:ml-[10px]">
            {isNew && (
              <Image
                src="/images/lable-NEW.png"
                alt="end"
                width={34.6}
                height={20.7}
                className="md:w-[40px] md:h-[24px]"
              />
            )}
            {isEnd && (
              <Image
                src="/images/lable-END.png"
                alt="end"
                width={34.6}
                height={20.7}
                className="md:w-[40px] md:h-[24px]"
              />
            )}
          </div>
          <div className="absolute right-[5px] md:right-[10px]">
            {/* {renderAgeRating(isFifteen || false, isAdult || false)}
            {} */}
            {isFifteen && (
              <Image
                src="/images/lable-more-15.png"
                alt="end"
                width={34.6}
                height={20.7}
                className="md:w-[40px] md:h-[24px]"
              />
            )}
            {isAdult && (
              <Image
                src="/images/lable-more-18.png"
                alt="end"
                width={34.6}
                height={20.7}
                className="md:w-[40px] md:h-[24px]"
              />
            )}
          </div>
        </div>
        <div className="absolute right-[10px] bottom-[10px]">
          {isLike && (
            <Heart24Icon
              className={`block flex-none w-6 h-6 transition-all duration-200 fill-[#f44336] text-[#f44336]`}
              style={{
                fill: "#f44336",
                stroke: "#f44336",
                strokeWidth: "2",
              }}
            />
          )}
        </div>
      </div>
      <div className="mt-3">
        <div
          className={classNames(
            "text-sm md:text-huge text-primary2 font-bold dark:text-white flex items-center",
            cssTitle
          )}
          style={getTitleTruncationStyles()}
        >
          {haveNewEpisode === true && (
            <span className="mr-[5px] bg-primary2 dark:bg-white text-white dark:text-[#0C0C0D] px-[3.65px] py-[2.6px] rounded-[4px] text-[11px] leading-[20px]">
              {t("item-card.up")}
            </span>
          )}
          {title}
        </div>
        {description && (
          <div className="text-tiny md:text-base font-medium text-secondary/60 dark:text-white">
            {description}
          </div>
        )}
      </div>

      {author && (
        <div
          className={classNames(
            "mt-[2px] text-[12px] md:text-[14px] leading-[16px] md:leading-[20px] text-secondary/30 dark:text-white",
            cssAuthor
          )}
        >
          {author}
        </div>
      )}
      {/* <div className="mt-[2px]">{renderCategory()}</div> */}
      {/* Thêm render genres */}
      {genres && genres.length > 0 && (
        <div className="mt-[2px]">{renderGenres()}</div>
      )}
      <div
        className={classNames(
          "mt-[5px] md:mt-[12px] py-0.5 md:py-1 px-2 md:px-2.5 text-[14px] font-medium  bg-tertiary/8 text-secondary/30 dark:bg-tertiary/18 dark:text-neutral-gray8/30 rounded-base md:rounded-[10px]",
          cssReadPageEpisode
        )}
      >
        {readPageEpisode === 0 ? (
          totalEpisode
        ) : (
          <div className="flex flex-row gap-1 ">
            <span className="text-primary2 dark:text-white">
              {readPageEpisode}
            </span>
            <span className="text-secondary/60 dark:text-neutral-gray8/60">
              / {totalEpisode}
            </span>
          </div>
        )}
      </div>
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
// const BagdeBottom = ({
//   children,
//   className,
// }: {
//   className?: string;
//   children?: React.ReactNode;
// }) => {
//   return (
//     <div
//       className={classNames(
//         "h-[35px] w-[100px] bg-white/80 text-base leading-[100%] text-primary2 font-extrabold flex items-center justify-center",
//         className
//       )}
//     >
//       {children}
//     </div>
//   );
// };
