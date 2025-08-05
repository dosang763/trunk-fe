import { DAYList } from "@/constants/const";
import classNames from "classnames";

interface DayFilterProps {
  selectedDay?: string;
  onSelectDay?: (day: string) => void;
}
const DayFilter = ({ selectedDay, onSelectDay }: DayFilterProps) => {
  return (
    <div className="flex flex-row gap-1.5 max-sm:w-full">
      {DAYList.map((day, index) => (
        <div
          key={index}
          className={classNames(
            "border border-secondary/18 dark:border-neutral-gray8/16 text-primary2 text-sm font-bold dark:text-white rounded-[10px] py-2.5 px-[5.5px] md:px-3.5 max-sm:w-full text-center cursor-pointer",
            {
              "active bg-primary2 dark:bg-white dark:text-black! text-white":
                day.value === selectedDay,
            }
          )}
          onClick={onSelectDay?.bind(null, day.value)}
        >
          {day.label}
        </div>
      ))}
    </div>
  );
};

export default DayFilter;
