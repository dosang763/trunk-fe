import cn from "classnames";
import React, { ReactElement, useContext } from "react";
import AppContext from "../contexts/AppContext";
import Panel from "./commons/Panel";
import Rarity from "./commons/Rarity";

type Props = {
  title?: number;
  image?: string;
  level?: string | number;
  className?: string;
  rarity?: string;
  iconRarity?: ReactElement;
  isHover?: true;
  isId?: true;
  isNewCharacter?: true;
  heightCharacter?: true;
  id?: string;
};

const CharacterEnhanceItem: React.FC<Props> = ({
  title,
  image,
  level,
  className,
  rarity,
  isHover,
  isId,
  isNewCharacter,
  heightCharacter,
  id,
}) => {
  const { lang } = useContext(AppContext).state;
  return (
    <Panel
      className={cn(
        "w-full pb-8 cursor-pointer hover:shadow-lg",
        isHover && "lg:hover:scale-[1.15] lg:transition-all",
        className
      )}
      id={id}
    >
      <div
        className={cn(
          "bg-cover bg-no-repeat bg-center rounded-t-xl w-full relative",
          heightCharacter ? "!h-[297px] sm:!h-[246px]" : "h-[171px]"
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
        {isId && (
          <div className="text-h7 mt-5 text-black font-semibold dark:text-white">#{title}</div>
        )}

        <div className="flex justify-between mt-[12px]">
          {isNewCharacter ? (
            <div className="flex gap-24">
              <div className="text-h10 opacity-30 mb-2 dark:text-white">{lang["sb/rarity"]}</div>

              <Rarity type={rarity || ""} />
            </div>
          ) : (
            <div>
              <div className="text-h10 opacity-30 mb-2 dark:text-white">{lang["sb/rarity"]}</div>

              <Rarity type={rarity || ""} />
            </div>
          )}
        </div>
      </div>
    </Panel>
  );
};

export default CharacterEnhanceItem;
