import cn from "classnames";
import { useContext } from "react";
import AppContext from "../contexts/AppContext";
import HexagonIcon from "./icons/HexagonIcon";
import { useAppSelector } from "../hooks/common";
import { TBenefitType } from "../classes/User";
import { getBenefitType } from "../utils/common";

interface Props {
  className?: string;
}

const BadgeDetailPanel = ({ className }: Props) => {
  const { lang } = useContext(AppContext).state;
  const { badgeDetail } = useAppSelector((state) => state.badge);

  const { badge } = badgeDetail;

  return (
    <div
      className={cn(
        "flex flex-col gap-4 bg-[#ffffff] dark:bg-[#232323] !rounded-none md:!rounded-2xl px-5 py-3",
        className,
      )}
    >
      <div className="text-h6 font-semibold text-black dark:text-white">{lang["rte/stats"]}</div>
      <div className="w-full flex flex-row justify-between border dark:border-white/30 rounded-[10px] p-5">
        <div className="flex flex-row">
          <div className="w-[35px] h-[32px] relative">
            <HexagonIcon className="fill-[#46B4F2]" />
            <div className="text-white font-black left-[50%] top-[50%] translate-y-[-50%] translate-x-[-50%] absolute">
              B
            </div>
          </div>
          <div className="px-3 font-semibold text-[14px] md:text-[16px] text-black/70 dark:text-white/70 self-center">
            {lang["stats/benefit"]}
          </div>
        </div>
        <div className="text-h7 font-semibold text-black dark:text-white/90 flex items-center text-[18px] md:text-[20px]">
          <span className="text-[#46B4F2]">{`${Number(badge?.benefitAmount)}%`}</span> &nbsp;
          {`Bonus ${getBenefitType(badge?.benefitType as TBenefitType)}`}
        </div>
      </div>
    </div>
  );
};

export default BadgeDetailPanel;
