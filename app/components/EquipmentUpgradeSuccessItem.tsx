import React, { useCallback } from "react";
import cn from "classnames";
import Link from "next/link";
import Panel from "./commons/Panel";

type Props = {
  title?: string;
  image?: string;
  link?: string;
  level: string | number;
  className?: string;
  groupClassName?: {
    imageClassName?: string;
  };
  id?: string;
};

const EquipmentUpgradeSuccessItem: React.FC<Props> = ({
  title,
  image,
  link,
  level,
  className,
  groupClassName,
  id,
}) => {
  const renderChildren = useCallback(() => {
    return (
      <Panel
        className={cn(
          "w-full cursor-pointer",
          {
            "hover:shadow-lg hover:scale-[1.15] transition-all": link,
          },
          className,
        )}
        id={id}
      >
        <div
          className={cn(
            "bg-cover bg-no-repeat bg-center rounded-xl  h-[288px] w-full relative z-10",
            groupClassName?.imageClassName,
          )}
          style={{ backgroundImage: `url(${image})` }}
        >
          <div className="absolute gap-[5px] top-4 left-5 flex items-center">
            <div className="bg-[rgba(0,0,0,0.3)]  px-2 rounded-md text-white text-h9 font-bold">
              {`Lvl ${level}`}
            </div>
            <div className="text-h9 flex px-2 bg-[#27AE60] rounded-[5px] text-white dark:text-white font-bold">
              #{title}
            </div>
          </div>
        </div>
      </Panel>
    );
  }, [className, groupClassName?.imageClassName, id, image, level, link, title]);
  return link ? <Link href={link}>{renderChildren()}</Link> : renderChildren();
};

export default EquipmentUpgradeSuccessItem;
