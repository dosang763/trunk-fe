import React, { useCallback, useContext } from "react";
import cn from "classnames";
import Link from "next/link";
import Panel from "./commons/Panel";
import { getBonusAttribute } from "../utils/common";
import AppContext from "../contexts/AppContext";

type Props = {
  title?: string;
  image?: string;
  link?: string;
  bonusAmount?: string | number;
  bonusAttribute: string;
  level: string | number;
  className?: string;
  groupClassName?: {
    imageClassName?: string;
  };
  id?: string;
};

const EquipmentUpgradeItem: React.FC<Props> = ({
  title,
  image,
  link,
  bonusAmount,
  bonusAttribute,
  level,
  className,
  groupClassName,
  id,
}) => {
  const { lang } = useContext(AppContext).state;

  const renderChildren = useCallback(() => {
    return (
      <Panel
        className={cn(
          "w-full pb-8 cursor-pointer",
          {
            "hover:shadow-lg hover:scale-[1.15] transition-all": link,
          },
          className,
        )}
        id={id}
      >
        <div
          className={cn(
            "bg-cover bg-no-repeat bg-center rounded-t-xl h-[246px] w-full relative z-10",
            groupClassName?.imageClassName,
          )}
          style={{ backgroundImage: `url(${image})` }}
        >
          <div className="absolute top-4 left-5 flex flex-row items-center">
            <div className="bg-black/30 py-1 px-2 rounded-md text-white text-h10 font-bold">
              {`Lvl ${level}`}
            </div>
          </div>
        </div>
        <div className="px-5">
          <div className="text-h7 mt-5 text-black dark:text-white font-semibold">#{title}</div>

          <div className="mt-3 flex justify-between items-center">
            <div className="text-black/30 dark:text-[#595B5F] text-h10">{lang["modal/bonus"]}</div>
            <div className="mt-1 text-h9 font-semibold text-[#27AE60] dark:text-white">
              {`+ ${bonusAmount} ${getBonusAttribute(bonusAttribute)}`}
            </div>
          </div>
        </div>
      </Panel>
    );
  }, [
    bonusAmount,
    bonusAttribute,
    className,
    groupClassName?.imageClassName,
    id,
    image,
    lang,
    level,
    link,
    title,
  ]);
  return link ? <Link href={link}>{renderChildren()}</Link> : renderChildren();
};

export default EquipmentUpgradeItem;
