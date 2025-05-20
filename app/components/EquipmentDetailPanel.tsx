import cn from "classnames";
import { useContext } from "react";
import AppContext from "../contexts/AppContext";
import { useAppSelector } from "../hooks/common";
import { getBonusAttribute } from "../utils/common";
import HexagonIcon from "./icons/HexagonIcon";

interface Props {
  className?: string;
}

const EquipmentDetailPanel = ({ className }: Props) => {
  const { lang } = useContext(AppContext).state;
  const { equipmentDetail } = useAppSelector((state) => state.equipment);

  const { equipment } = equipmentDetail;

  return (
    <div
      className={cn(
        "flex flex-col gap-4 bg-[#ffffff] dark:bg-[#232323] !rounded-none md:!rounded-2xl px-5 py-3",
        className,
      )}
    >
      <div className="text-h6 font-semibold text-black dark:text-white">{lang["rte/stats"]}</div>
      <div className="w-full flex flex-row justify-between border dark:border-white/30 rounded-[10px] p-5">
        {getBonusAttribute(equipment?.itemType || "") === "Memory" && (
          <>
            <div className="flex flex-row">
              <div className="w-[35px] h-[32px] relative">
                <HexagonIcon className="fill-[#FF383E]" />
                <div className="text-white font-black left-[50%] top-[50%] translate-y-[-50%] translate-x-[-50%] absolute">
                  M
                </div>
              </div>
              <div className="px-3 font-semibold text-[14px] md:text-[16px] text-black/70 dark:text-white/70 self-center">
                {lang["stats/memory-bonus"]}
              </div>
            </div>
            <div className="font-semibold text-black dark:text-white/90 flex items-center text-[18px] md:text-[20px]">
              <span className="text-[#FF383E]">{`+${Number(equipment?.bonus)}`}</span> &nbsp;
              {getBonusAttribute(equipment?.itemType || "")}
            </div>
          </>
        )}
        {getBonusAttribute(equipment?.itemType || "") === "Focus" && (
          <>
            <div className="flex flex-row">
              <div className="w-[35px] h-[32px] relative">
                <HexagonIcon className="fill-[#9F72FF]" />
                <div className="text-white font-black left-[50%] top-[50%] translate-y-[-50%] translate-x-[-50%] absolute">
                  F
                </div>
              </div>
              <div className="px-3 font-semibold text-[14px] md:text-[16px] text-black/70 dark:text-white/70 self-center">
                {lang["stats/focus-bonus"]}
              </div>
            </div>
            <div className="font-semibold text-black dark:text-white/90 flex items-center text-[18px] md:text-[20px]">
              <span className="text-[#9F72FF]">{`+${Number(equipment?.bonus)}`}</span> &nbsp;
              {getBonusAttribute(equipment?.itemType || "")}
            </div>
          </>
        )}
        {getBonusAttribute(equipment?.itemType || "") === "Endurance" && (
          <>
            <div className="flex flex-row">
              <div className="w-[35px] h-[32px] relative">
                <HexagonIcon className="fill-[#FFC839]" />
                <div className="text-white font-black left-[50%] top-[50%] translate-y-[-50%] translate-x-[-50%] absolute">
                  E
                </div>
              </div>
              <div className="px-3 font-semibold text-[14px] md:text-[16px] text-black/70 dark:text-white/70 self-center">
                {lang["stats/endurance-bonus"]}
              </div>
            </div>
            <div className="font-semibold text-black dark:text-white/90 flex items-center text-[18px] md:text-[20px]">
              <span className="text-[#FFC839]">{`+${Number(equipment?.bonus)}`}</span> &nbsp;
              {getBonusAttribute(equipment?.itemType || "")}
            </div>
          </>
        )}
        {getBonusAttribute(equipment?.itemType || "") === "Luck" && (
          <>
            <div className="flex flex-row">
              <div className="w-[35px] h-[32px] relative">
                <HexagonIcon className="fill-[#25D395]" />
                <div className="text-white font-black left-[50%] top-[50%] translate-y-[-50%] translate-x-[-50%] absolute">
                  L
                </div>
              </div>
              <div className="px-3 font-semibold text-[14px] md:text-[16px] text-black/70 dark:text-white/70 self-center">
                {lang["stats/luck-bonus"]}
              </div>
            </div>
            <div className="font-semibold text-black dark:text-white/90 flex items-center text-[18px] md:text-[20px]">
              <span className="text-[#25D395]">{`+${Number(equipment?.bonus)}`}</span> &nbsp;
              {getBonusAttribute(equipment?.itemType || "")}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default EquipmentDetailPanel;
