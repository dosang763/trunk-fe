import { DAYList } from "@/constants/const";
import classNames from "classnames";
import { useTranslations } from "next-intl";

interface DayFilterProps {
  selectedDay?: string;
  onSelectDay?: (day: string) => void;
}
const DayFilter = ({ selectedDay, onSelectDay }: DayFilterProps) => {
  const t = useTranslations("common");
  return (
    <div className="flex flex-row gap-1.5 max-sm:w-full overflow-x-auto scroll-smooth scrollbar-hide">
      {DAYList.map((day, index) => (
        <div
          key={index}
          className={classNames(
            "border border-secondary/18 dark:border-neutral-gray8/16 text-primary2 text-sm font-bold dark:text-white rounded-[10px] py-2.5 px-[5.5px] md:px-3.5 max-sm:w-[45px] max-sm:h-[40px] max-sm:flex-shrink-0 text-center cursor-pointer",
            {
              "active bg-primary2 dark:bg-white dark:text-black! text-white":
                day.value === selectedDay,
            }
          )}
          onClick={onSelectDay?.bind(null, day.value)}
        >
          {t(`${day.label.toLowerCase()}`)}
        </div>
      ))}
    </div>
  );
};

export default DayFilter;
