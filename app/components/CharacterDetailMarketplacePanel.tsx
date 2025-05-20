import { useContext } from "react";
import { TEquipmentSlot } from "../classes/Character";
import AppContext from "../contexts/AppContext";
import { useAppSelector } from "../hooks/common";
import { getTokenName } from "../utils/common";
import { formatReadingTimeRequired } from "../utils/format";
import { isGreaterThan100, isSmallerThan0 } from "../utils/number";
import CharacterEquipmentPanel from "./CharacterEquipmentPanel";
import Panel from "./commons/Panel";
import HexagonIcon from "./icons/HexagonIcon";
import { SRTIcon } from "./icons/SRTIcon";

interface Props {
  className?: string;
}

const CharacterDetailMarketplacePanel = ({ className }: Props) => {
  const { characterDetail } = useAppSelector((state) => state.character);
  const { character, config } = characterDetail;
  const { lang } = useContext(AppContext).state;

  const listEquipments: Array<TEquipmentSlot> = [
    {
      category: lang["sb/hat"] || "",
      itemType: "0",
      slotKey: "unlock_hat_slot",
      backgroundColor: "bg-[#F6EAEB] dark:bg-[#F6EAEB]",
      textColor: "#FF383E",
    },
    {
      category: lang["sb/glasses"] || "",
      itemType: "1",
      slotKey: "unlock_glass_slot",
      backgroundColor: "bg-[#EEEBF4] dark:bg-[#BAAADC]",
      textColor: "#9F72FF",
    },
    {
      category: lang["sb/medicine"] || "",
      itemType: "2",
      slotKey: "unlock_medicine_slot",
      backgroundColor: "bg-[#F5F0E2] dark:bg-[#EADFC3]",
      textColor: "#FFB800",
    },
    {
      category: lang["sb/ring"] || "",
      itemType: "3",
      slotKey: "unlock_ring_slot",
      backgroundColor: "bg-[#E9F3F0] dark:bg-[#ADD7C8]",
      textColor: "#25D395",
    },
  ];

  return (
    <Panel className={`pt-5 pb-10 px-6 h-fit !rounded-none md:!rounded-2xl ${className}`}>
      <div className="flex lg:flex-col gap-4 flex-col-reverse">
        <div className="flex flex-col-reverse lg:flex-row gap-[10px]">
          <div className="flex w-full lg:w-[60%] flex-row items-center justify-between px-4 py-5 text-h9 text-black font-bold bg-[#000000]/10 dark:bg-[#ffffff]/5 rounded-[10px]">
            <div className="dark:text-white/90">{lang["rte/total-earning"]}</div>
            <div className="flex flex-row items-center gap-2 text-[20px] dark:text-[#E9FF1A]">
              {`${character?.totalRTEarning}`}
              <div className="w-5 h-5">
                <SRTIcon />
              </div>
            </div>
          </div>
          <div className="flex w-full lg:w-[40%] flex-row items-center justify-between px-4 py-5 text-h9 text-black font-bold bg-[#000000]/10 dark:bg-[#ffffff]/5 rounded-[10px]">
            <div className="dark:text-white/90">{lang["modal/mint-count"]}</div>
            <div className="flex text-[16px] leading-[16px] flex-row items-center gap-2 dark:text-[#E9FF1A]">
              {`${character?.mintCount} / ${character?.totalCount}`}
            </div>
          </div>
        </div>
        <div className="w-full flex flex-col items-center gap-3">
          <div className="flex flex-col lg:flex-row gap-[10px] w-full">
            <div className="w-full flex flex-row justify-between border dark:border-white/30 rounded-[10px] h-[62px] lg:h-fit lg:py-3 lg:pl-5 lg:pr-2">
              <div className="flex flex-row lg:flex-col lg:justify-center w-full ">
                <div className="flex flex-row items-center w-[180px] pl-[15px] lg:pl-0 pr-[10px] lg:pr-0 min-w-[180px] lg:w-auto lg:min-w-auto">
                  <div className="w-[25px] h-[22px] lg:w-[35px] lg:h-[32px] relative">
                    <HexagonIcon className="fill-[#FF383E]" />
                    <div className="text-[12px] leading-[12px] lg:text-[14px] lg:leading-[14px] text-white font-black left-[50%] top-[50%] translate-y-[-50%] translate-x-[-50%] absolute">
                      M
                    </div>
                  </div>
                  <div className="pl-[10px] text-h7 lg:text-[20px] font-bold">
                    <span className="text-[#FF383E]">{character?.memory}</span>
                    <span className="text-black dark:text-white/90"> Memory</span>
                  </div>
                </div>
                <div className="lg:pt-2 lg:ml-[45px] pl-[15px] lg:pl-0 pr-[10px] justify-center lg:justify-normal lg:pr-0 md:items-center md:mt-[2.5px] lg:mt-0 flex flex-col md:flex-row text-black/70 dark:text-white/70 text-[12px] leading-[18px]">
                  <div className="text-[12px] leading-[18px]">
                    {lang["rte/average-earning-rate"]}
                    &nbsp;<span className="hidden lg:inline-block">:</span> &nbsp;
                  </div>
                  <span className="font-bold text-[#FF383E] text-[16px] mt-1 md:mt-0">
                    {isSmallerThan0(config?.averageEarning)}{" "}
                    {getTokenName(config?.tokenTypeEarning)}
                  </span>
                </div>
              </div>
              <CharacterEquipmentPanel item={listEquipments[0]} />
            </div>
            <div className="w-full flex flex-row justify-between border dark:border-white/30 rounded-[10px] h-[62px] lg:h-fit lg:py-3 lg:pl-5 lg:pr-2">
              <div className="flex flex-row lg:flex-col lg:justify-center w-full ">
                <div className="flex flex-row items-center w-[180px] pl-[15px] lg:pl-0 pr-[10px] lg:pr-0 min-w-[180px] lg:w-auto lg:min-w-auto">
                  <div className="w-[25px] h-[22px] lg:w-[35px] lg:h-[32px] relative">
                    <HexagonIcon className="fill-[#9F72FF]" />
                    <div className="text-white font-black left-[50%] top-[50%] translate-y-[-50%] translate-x-[-50%] absolute">
                      F
                    </div>
                  </div>
                  <div className="pl-[10px] text-h7 lg:text-[20px] font-bold">
                    <span className="text-[#9F72FF]">{character?.focus}</span>
                    <span className="text-black dark:text-white/90"> Focus</span>
                  </div>
                </div>
                <div className="lg:pt-2 lg:ml-[45px] pl-[15px] lg:pl-0 pr-[10px] justify-center lg:justify-normal lg:pr-0 md:items-center md:mt-[2.5px] lg:mt-0 flex flex-col md:flex-row text-black/70 dark:text-white/70 text-[12px] leading-[18px]">
                  {lang["rte/reading-time-required"]}
                  <div className="hidden md:inline-block">
                    &nbsp;<span className="hidden lg:inline-block">:</span> &nbsp;
                  </div>
                  <span className="font-bold text-[#9F72FF] text-[16px]">
                    {formatReadingTimeRequired(
                      isSmallerThan0(config?.readingTimeRequired) as number,
                      true,
                    )}
                  </span>
                </div>
              </div>
              <CharacterEquipmentPanel item={listEquipments[1]} />
            </div>
          </div>
          <div className="flex flex-col lg:flex-row gap-[10px] w-full">
            <div className="w-full flex flex-row justify-between border dark:border-white/30 rounded-[10px] h-[62px] lg:h-fit lg:py-3 lg:pl-5 lg:pr-2">
              <div className="flex flex-row lg:flex-col lg:justify-center w-full">
                <div className="flex flex-row items-center w-[180px] pl-[15px] lg:pl-0 pr-[10px] lg:pr-0 min-w-[180px] lg:w-auto lg:min-w-auto">
                  <div className="w-[25px] h-[22px] lg:w-[35px] lg:h-[32px] relative">
                    <HexagonIcon className="fill-[#FFB800]" />
                    <div className="text-white font-black left-[50%] top-[50%] translate-y-[-50%] translate-x-[-50%] absolute">
                      E
                    </div>
                  </div>
                  <div className="pl-[10px] text-h7 lg:text-[20px] font-bold">
                    <span className="text-[#FFB800]">{character?.endurance}</span>
                    <span className="text-black dark:text-white/90"> Endurance</span>
                  </div>
                </div>
                <div className="lg:pt-2 lg:ml-[45px] pl-[15px] lg:pl-0 pr-[10px] justify-center lg:justify-normal lg:pr-0 md:items-center md:mt-[2.5px] lg:mt-0 flex flex-col md:flex-row text-black/70 dark:text-white/70 text-[12px] leading-[18px]">
                  {lang["rte/stamina-decay-rate"]}
                  &nbsp;<span className="hidden lg:inline-block">:</span> &nbsp;
                  <span className="font-bold text-[#FFB800] text-[16px]">
                    {isGreaterThan100(isSmallerThan0(config?.staminaDecayRate))}%
                  </span>
                </div>
              </div>
              <CharacterEquipmentPanel item={listEquipments[2]} />
            </div>
            <div className="w-full flex flex-row justify-between border dark:border-white/30 rounded-[10px] h-[62px] lg:h-fit lg:py-3 lg:pl-5 lg:pr-2">
              <div className="flex flex-row lg:flex-col lg:justify-center w-full">
                <div className="flex flex-row items-center w-[180px] pl-[15px] lg:pl-0 pr-[10px] lg:pr-0 min-w-[180px] lg:w-auto lg:min-w-auto">
                  <div className="w-[25px] h-[22px] lg:w-[35px] lg:h-[32px] relative">
                    <HexagonIcon className="fill-[#25D395]" />
                    <div className="text-white font-black left-[50%] top-[50%] translate-y-[-50%] translate-x-[-50%] absolute">
                      L
                    </div>
                  </div>
                  <div className="pl-[10px] text-h7 lg:text-[20px] font-bold">
                    <span className="text-[#25D395]">{character?.luck}</span>
                    <span className="text-black dark:text-white/90"> Luck</span>
                  </div>
                </div>
                <div className="lg:pt-2 lg:ml-[45px] pl-[15px] lg:pl-0 pr-[10px] justify-center lg:justify-normal lg:pr-0 md:items-center md:mt-[2.5px] lg:mt-0 flex flex-col md:flex-row text-black/70 dark:text-white/70 text-[12px] leading-[18px]">
                  {lang["rte/gift-box-drop-chance"]}
                  &nbsp;<span className="hidden lg:inline-block">:</span> &nbsp;
                  <span className="font-bold text-[#25D395] text-[16px]">
                    {isGreaterThan100(isSmallerThan0(config?.giftBoxDropChance))}%
                  </span>
                </div>
              </div>
              <CharacterEquipmentPanel item={listEquipments[3]} />
            </div>
          </div>
        </div>
      </div>
    </Panel>
  );
};

export default CharacterDetailMarketplacePanel;
