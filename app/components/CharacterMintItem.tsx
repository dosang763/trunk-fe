import React, { ReactElement, useContext } from "react";
import cn from "classnames";
import Panel from "./commons/Panel";
import Image from "next/image";
import AppContext from "../contexts/AppContext";
import Rarity from "./commons/Rarity";

type Props = {
  title?: number;
  image?: string;
  level?: string | number;
  className?: string;
  rarity?: string;
  mintCount?: number;
  totalCount?: number;
  iconRarity?: ReactElement;
  isHover?: true;
  isFlex?: boolean;
  isSimpleHover?: true;
  id?: string;
  customClassForImage?: string;
};

const CharacterMintItem: React.FC<Props> = ({
  title,
  image,
  level,
  className,
  rarity,
  mintCount,
  totalCount,
  iconRarity,
  isHover,
  isFlex,
  isSimpleHover,
  id,
  customClassForImage,
}) => {
  const { lang } = useContext(AppContext).state;
  return (
    <Panel
      className={cn(
        "w-full pb-8 hover:shadow-lg relative",
        isHover && "lg:hover:scale-[1.15] transition-all cursor-pointer",
        isSimpleHover && "cursor-pointer",
        className,
      )}
      id={id}
    >
      {mintCount === totalCount && (
        <div className="absolute w-full h-[380px] bg-black opacity-30 rounded-xl z-50"></div>
      )}
      <div
        className={cn(
          "bg-cover bg-no-repeat bg-center rounded-t-xl h-item-thumbnail-h w-full relative",
          customClassForImage,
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
        <div className="text-h7 mt-5 text-black font-semibold dark:text-white">#{title}</div>

        {isFlex ? (
          <div className="flex justify-between mt-[12px]">
            <div className="flex gap-24 justify-between w-full">
              <div className="text-h10 opacity-30 mb-2 dark:text-white">{lang["sb/rarity"]}</div>
              <Rarity type={rarity || ""} />
            </div>
          </div>
        ) : (
          <div className="flex justify-between mt-[12px]">
            <div>
              <div className="text-h10 opacity-30 mb-[5px] dark:text-white">
                {lang["sb/rarity"]}
              </div>
              <Rarity type={rarity || ""} />
            </div>
            <div>
              <div className="opacity-30 text-h10 mb-[5px] dark:text-white">
                {lang["modal/mint-count"]}
              </div>
              <div className="flex justify-end gap-1 items-center">
                <Image
                  src={`${process.env.NEXT_PUBLIC_CLOUDFRONT_URL}/images/mint-count-icon2.png`}
                  alt=""
                  width="16px"
                  height="16px"
                />
                <div className="dark:text-white">{`(${mintCount}/${totalCount})`}</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Panel>
  );
};

export default CharacterMintItem;
