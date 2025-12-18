import classNames from "classnames";
import Image from "next/image";
import { getTitleTruncationStyles } from "@/utils/titleTruncation";
import { useWindowResizeMobile } from "@/hooks/useWindowResizeMobile";

export interface IDataRecentlyItem {
  id: number;
  title?: string;
  imageUrl?: string;
  lastUpdateTime?: string;
  watchedEpisodes?: number;
  totalEpisodes?: number;
}

interface DisplayItemProps {
  data: Partial<IDataRecentlyItem>;
  className?: string;
  onHandleClick?: () => void;
}
const DisplayItem = ({ data, className, onHandleClick }: DisplayItemProps) => {
  const [isMobile] = useWindowResizeMobile(768);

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
          key={`${data.id}-${data.imageUrl}`}
          src={data.imageUrl}
          alt=""
          priority
          width={163}
          height={240}
          unoptimized
          className="w-full h-auto aspect-[162/130] md:aspect-[170/136] rounded-[10px] object-cover border border-black/6"
        />
      ) : (
        <div className="w-[163px] h-auto aspect-[162/206] md:aspect-[170/189] rounded-[5px] bg-neutral-gray8/16"></div>
      )}

      <div
        className="font-bold text-sm text-primary2 dark:text-white"
        style={getTitleTruncationStyles()}
      >
        {data.title}
      </div>

      <>
        {data.watchedEpisodes !== undefined &&
          data.totalEpisodes !== undefined && (
            <div className="inline-flex items-center justify-center px-2 py-1 rounded-md bg-tertiary/8 dark:bg-tertiary/18 w-fit">
              <span className="text-[12px] text-secondary2/60 dark:text-neutral-gray8/60  font-medium">
                <span className="text-primary2 dark:text-white">
                  {data.watchedEpisodes}
                </span>
                /{data.totalEpisodes}
              </span>
            </div>
          )}
      </>
    </div>
  );
};

export default DisplayItem;
