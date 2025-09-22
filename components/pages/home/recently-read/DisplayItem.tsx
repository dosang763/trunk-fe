import classNames from "classnames";
import Image from "next/image";
import { getTitleTruncationStyles } from "@/utils/titleTruncation";

export interface IDataRecentlyItem {
  id: number;
  title?: string;
  imageUrl?: string;
  lastUpdateTime?: string;
}

interface DisplayItemProps {
  data: Partial<IDataRecentlyItem>;
  className?: string;
  onHandleClick?: () => void;
}
const DisplayItem = ({ data, className, onHandleClick }: DisplayItemProps) => {
  return (
    <div
      className={classNames(
        "flex flex-col gap-[10px] rounded-[5px]",
        className
      )}
      onClick={onHandleClick}
    >
      {data.imageUrl ? (
        <Image
          src={data.imageUrl}
          alt=""
          priority
          width={163}
          height={240}
          unoptimized
          className="w-full h-[163px] rounded-[5px] object-cover border border-black/6"
        />
      ) : (
        <div className="w-[163px] h-[240px] rounded-[5px] bg-neutral-gray8/16"></div>
      )}

      <div
        className="font-bold text-sm text-primary2 dark:text-white"
        style={getTitleTruncationStyles()}
      >
        {data.title}
      </div>
    </div>
  );
};

export default DisplayItem;
