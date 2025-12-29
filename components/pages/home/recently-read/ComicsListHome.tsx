import ChevronRight18 from "@/public/icons/chevron-right18.svg";

import DisplayEmptyItems from "../../../common/DisplayEmptyItems";
import DisplayItem, { IDataRecentlyItem } from "./DisplayItem";
import { Link } from "@/i18n/routing";
import { toSlug } from "@/utils";

interface IComicsListHome {
  title: string;
  list: Partial<IDataRecentlyItem>[];
  iconUrl: string;
  onHandleClick?(): void;
  isGenEmptyItems?: boolean;
  itemLength?: number;
}

const ComicsListHome = ({ title, list, itemLength = 5 }: IComicsListHome) => {
  const comicsData = list.slice(0, itemLength);
  const iterationsLength =
    itemLength - comicsData.length > 0 ? itemLength - comicsData.length : 0;

  const onHandleItemClick = (data: Partial<IDataRecentlyItem>) => {
    console.log(data);
  };
  return (
    <>
      <div className="flex justify-between items-center">
        <div>
          <div className="flex justify-start gap-[5px]">
            {/* {iconUrl && (
              <div className="w-[20px] h-[26px] pt-1 items-center">
                <img
                  src={iconUrl}
                  loading="lazy"
                  alt=""
                  className="w-full h-full"
                />
              </div>
            )} */}
            <div className="text-[20px] text-primary2 font-bold dark:text-white">
              {title}
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 min-sm:grid-cols-4 min-xl:grid-cols-7 gap-[11px] md:gap-[8.33px] mt-[15px]">
        {comicsData.map((data, index) => (
          <Link
            href={`/${data.id}/${toSlug(String(data.title ?? ""))}`}
            passHref
            key={data.id || index}
          >
            <DisplayItem
              data={data}
              onHandleClick={() => onHandleItemClick?.(data)}
            />
          </Link>
        ))}
        {iterationsLength > 0 && (
          <DisplayEmptyItems
            lengthItem={iterationsLength}
            className="h-auto aspect-[162/130] md:aspect-[170/136]"
          />
        )}
      </div>
    </>
  );
};

export default ComicsListHome;
