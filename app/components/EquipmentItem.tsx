import cn from "classnames";
import Link from "next/link";
import React, { useCallback, useContext } from "react";
import AppContext from "../contexts/AppContext";
import { getBonusAttribute, getTokenIcon, getTokenName } from "../utils/common";
import { formatIntBalance } from "../utils/format";
import CheckBox from "./bases/CheckBox";
import Panel from "./commons/Panel";

type Props = {
  id?: string;
  title: string;
  image: string;
  link?: string;
  priceAmount?: string | number;
  priceToken?: string;
  bonusAmount: string | number;
  bonusAttribute: string;
  level: string | number;
  className?: string;
  onSale?: boolean;
  isCheck?: boolean;
  handleChecked?: () => void;
  groupClassName?: {
    imageClassName?: string;
  };
  using?: boolean;
  inClaimRequest?: boolean;
  characterNFT?: string;
};

const EquipmentItem: React.FC<Props> = ({
  id,
  title,
  image,
  link,
  priceAmount,
  priceToken,
  bonusAmount,
  bonusAttribute,
  level,
  className,
  onSale,
  isCheck,
  handleChecked,
  groupClassName,
  using,
  inClaimRequest,
  characterNFT,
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
        id={id}
      >
        <div
          className={cn(
            "bg-cover bg-no-repeat bg-center rounded-t-xl h-item-thumbnail-h w-full relative",
            groupClassName?.imageClassName,
          )}
          style={{ backgroundImage: `url(${image})` }}
        >
          <div className="absolute top-4 left-5 right-5 flex flex-row items-center justify-between">
            <div className="flex flex-row items-center">
              <div className="bg-black/30 py-1 px-2 rounded-md text-white text-h10 font-bold">
                {`Lvl ${level}`}
              </div>
              {onSale && (
                <div className="text-caption-3 py-1 px-2 bg-main rounded-md ml-1 text-white">
                  {lang["card/on-sale"]}
                </div>
              )}
              {using && (
                <div className="text-caption-3 py-1 px-2 bg-[#27AE60] rounded-md ml-1 text-white uppercase">
                  {lang["comp/using-nor"]}
                </div>
              )}
              {inClaimRequest && (
                <div className="text-caption-3 py-1 px-2 bg-secondary-2 rounded-md ml-1 text-white">
                  {lang["card/in-claim-request"]}
                </div>
              )}
            </div>

            {characterNFT && (
              <div className="text-caption-1 py-2 px-2 bg-[#27AE60] rounded-md ml-1 text-white uppercase">
                {`#${characterNFT}`}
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
          <div className="text-h7 mt-5 text-black dark:text-white font-semibold">#{title}</div>
          {priceToken ? (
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
                  {lang["modal/bonus"]}
                </div>
                <div className="mt-1 text-h9 font-semibold text-[#00D46F]">
                  {`+ ${bonusAmount} ${getBonusAttribute(bonusAttribute)}`}
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-3 flex justify-between items-center">
              <div className="text-black/30 dark:text-[#595B5F] text-h10">
                {lang["modal/bonus"]}
              </div>
              <div className="mt-1 text-h9 font-semibold text-[#00D46F]">
                {`+ ${bonusAmount} ${getBonusAttribute(bonusAttribute)}`}
              </div>
            </div>
          )}
        </div>
      </Panel>
    );
  }, [
    link,
    className,
    handleChecked,
    id,
    groupClassName?.imageClassName,
    image,
    level,
    onSale,
    lang,
    using,
    inClaimRequest,
    isCheck,
    title,
    priceToken,
    priceAmount,
    bonusAmount,
    bonusAttribute,
    characterNFT,
  ]);
  return link ? <Link href={link}>{renderChildren()}</Link> : renderChildren();
};

export default EquipmentItem;
