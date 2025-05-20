import { useContext } from "react";
import AppContext from "../contexts/AppContext";
import { useAppSelector } from "../hooks/common";
import { formatIntBalance } from "../utils/format";
import Panel from "./commons/Panel";
import { SGTIcon } from "./icons/SGTIcon";
import { SRTIcon } from "./icons/SRTIcon";

const SpendingWalletBalance = () => {
  const {
    myProfile: { userProfile },
  } = useAppSelector((state) => state.profile);

  const { lang } = useContext(AppContext).state;

  return (
    <Panel
      isShadow={false}
      className="!rounded-none lg:!rounded-xl p-[20px] lg:py-6 lg:px-8 lg:h-[70vh] w-full lg:w-auto overflow-hidden"
    >
      <div className="text-h6 font-semibold dark:text-white leading-[25px]">
        {lang["wallet/spending-wallet"]}
      </div>
      <div className="mt-[15px] lg:mt-7 border-[1px] flex flex-col gap-[15px] border-[#0000001A] rounded-[10px] p-[20px] dark:border-white/10">
        <div className="text-[#00000080] leading-[16px] dark:text-white/50">
          {lang["common/token"]}
        </div>
        <div className="flex flex-row items-center justify-between leading-[16px]">
          <div className="flex flex-row items-center text-base leading-[16px]">
            <div className="w-5 h-5">
              <SRTIcon />
            </div>
            <div className="text-black font-[600] dark:text-white/90 ml-2">EP</div>
          </div>
          <div className="font-semibold text/black dark:text-white">
            {formatIntBalance(userProfile?.RTAvailable)}
          </div>
        </div>
        <div className="flex flex-row items-center justify-between leading-[16px]">
          <div className="flex flex-row items-center text-base leading-[16px]">
            <div className="w-5 h-5">
              <SGTIcon />
            </div>
            <div className="text-black font-[600] dark:text-white/90 ml-2">FLKZ</div>
          </div>
          <div className="font-semibold text/black dark:text-white">
            {formatIntBalance(userProfile?.GTAvailable)}
          </div>
        </div>
      </div>
      <div className="mt-[15px] lg:mt-5 border-[1px] flex flex-col gap-[15px] border-[#0000001A] rounded-[10px] p-[20px] dark:border-white/10">
        <div className="text-[#00000080] leading-[16px] dark:text-white/50">
          {lang["common/nft"]}
        </div>
        <div className="flex flex-row items-center justify-between leading-[16px]">
          <div className="flex flex-row items-center text-base leading-[16px]">
            <div className="text-black dark:text-white/90">{lang["nft/characters"]}</div>
          </div>
          <div className="font-semibold text/black dark:text-white">
            {formatIntBalance(userProfile?.charactersOwned)}
          </div>
        </div>
        <div className="flex flex-row items-center justify-between leading-[16px]">
          <div className="flex flex-row items-center text-base leading-[16px]">
            <div className="text-black dark:text-white/90">{lang["nft/equipment"]}</div>
          </div>
          <div className="font-semibold text/black dark:text-white">
            {formatIntBalance(userProfile?.quipmentOwned)}
          </div>
        </div>
        <div className="flex flex-row items-center justify-between leading-[16px]">
          <div className="flex flex-row items-center text-base leading-[16px]">
            <div className="text-black dark:text-white/90">{lang["nft/badges"]}</div>
          </div>
          <div className="font-semibold text/black dark:text-white">
            {formatIntBalance(userProfile?.badgesOwned)}
          </div>
        </div>
      </div>
    </Panel>
  );
};

export default SpendingWalletBalance;
