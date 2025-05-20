import cn from "classnames";
import Link from "next/link";
import React, { useCallback, useContext } from "react";
import AppContext from "../contexts/AppContext";
import { getTokenIcon, getTokenName } from "../utils/common";
import { formatIntBalance } from "../utils/format";
import CheckBox from "./bases/CheckBox";
import Panel from "./commons/Panel";
import Rarity from "./commons/Rarity";

type Props = {
  title: string;
  image: string;
  link?: string;
  priceAmount?: string | number;
  priceToken?: string;
  earningAmount: string | number;
  earningToken: string;
  level: string | number;
  className?: string;
  onSale?: boolean;
  isCheck?: boolean;
  handleChecked?: () => void;
  groupClassName?: {
    imageClassName?: string;
  };
  inClaimRequest?: boolean;
  rarity: string;
};

const CharacterItem: React.FC<Props> = ({
  title,
  image,
  link,
  priceAmount,
  priceToken,
  earningAmount,
  earningToken,
  level,
  className,
  onSale,
  isCheck,
  handleChecked,
  groupClassName,
  inClaimRequest,
  rarity,
}) => {
  const { lang } = useContext(AppContext).state;
  const renderChildren = useCallback(() => {
    return (
      <Panel
        className={cn(
          "w-full pb-8 cursor-pointer",
          {
            "lg:hover:shadow-lg lg:hover:scale-[1.15] transition-all": link,
          },
          className,
        )}
        onClick={handleChecked}
      >
        <div
          className="relative"
          // className={cn(
          //     "bg-cover bg-no-repeat bg-center rounded-t-xl h-item-thumbnail-h w-full relative",
          //     groupClassName?.imageClassName
          // )}
          // style={{ backgroundImage: `url(${image})` }}
        >
          <img
            alt=""
            src={image}
            className={cn("rounded-t-xl h-item-thumbnail-h w-full", groupClassName?.imageClassName)}
          />
          <div className="absolute top-4 left-5 flex flex-row items-center">
            <div className="bg-black/30 py-1 px-2 rounded-md text-white text-h10 font-bold">
              {`Lvl ${level}`}
            </div>
            {onSale && (
              <div className="text-caption-3 py-1 px-2 bg-main rounded-md ml-1 text-white">
                {lang["card/on-sale"]}
              </div>
            )}
            {inClaimRequest && (
              <div className="text-caption-3 py-1 px-2 bg-secondary-2 rounded-md ml-1 text-white">
                {lang["card/in-claim-request"]}
              </div>
            )}
          </div>
          {!link && (
            <div className="absolute top-4 right-5">
              <CheckBox
                checked={isCheck}
                onClick={handleChecked}
                groupClassName={{ boxClassName: "!border-black/30" }}
              />
            </div>
          )}
        </div>
        <div className="px-5">
          <div
            style={{ justifyContent: "space-between" }}
            className="flex text-h7 mt-5 text-black dark:text-white font-semibold"
          >
            <span style={{ width: "50%" }}> #{title}</span>
            {/* <div className="flex flex-row items-center">
                            {getRaritySmall(rarity || "")?.icon}
                            <div className="ml-3">
                                <div className="text-black/30 dark:text-[#595B5F] text-h10">
                                    {lang["sb/rarity"]}
                                </div>
                                <div className="text-h9 text-black dark:text-white">
                                    {getRarity(rarity || "")?.name}
                                </div>
                            </div>
                        </div> */}
            <Rarity type={rarity} />
          </div>
          {priceAmount ? (
            <div className="mt-3 flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <div className="text-black/30 dark:text-[#595B5F] text-h10">
                  {lang["card/price"]}
                </div>
                <div className="mt-1 flex items-center text-h9 font-semibold whitespace-nowrap dark:text-white">
                  {`${formatIntBalance(priceAmount)} ${getTokenName(priceToken)}`}
                  <div className="w-4 h-4 ml-1">{getTokenIcon(priceToken)}</div>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <div className="text-black/30 dark:text-[#595B5F] text-h10">
                  {lang["card/average-earning"]}
                </div>
                <div className="mt-1 flex items-center text-h9 font-semibold dark:text-white">
                  {formatIntBalance(earningAmount)} {getTokenName(earningToken)}{" "}
                  <div className="w-4 h-4">{getTokenIcon(earningToken)}</div>/{lang["card/episode"]}
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-3 flex items-center justify-between">
              <div className="text-black/30 dark:text-[#595B5F] text-h10">
                {lang["card/average-earning"]}
              </div>
              <div className="text-h9 flex items-center font-semibold dark:text-white">
                {formatIntBalance(earningAmount)} {getTokenName(earningToken)}{" "}
                <div className="w-4 h-4">{getTokenIcon(earningToken)}</div>/{lang["card/episode"]}
              </div>
            </div>
          )}
        </div>
      </Panel>
    );
  }, [
    className,
    earningAmount,
    earningToken,
    groupClassName?.imageClassName,
    handleChecked,
    image,
    inClaimRequest,
    isCheck,
    lang,
    level,
    link,
    onSale,
    priceAmount,
    priceToken,
    title,
    rarity,
  ]);

  return <>{link ? <Link href={link}>{renderChildren()}</Link> : renderChildren()}</>;
};

export default CharacterItem;
