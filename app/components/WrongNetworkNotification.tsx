import cn from "classnames";
import React, { useCallback, useContext } from "react";
import { DEFAULT_CHAIN_ID } from "../config/network";
import AppContext from "../contexts/AppContext";
import { switchToNetwork } from "../functions/network";
import { useAppSelector } from "../hooks/common";
import { IWeb3ReactContext } from "../hooks/useWeb3Activity";
import AngleDoubleRight from "./icons/AngleDoubleRight";
import DangerToastIcon from "./icons/DangerToastIcon";

interface Props {
  contextWeb3: IWeb3ReactContext;
  className?: string;
}

const WrongNetworkNotification = ({ contextWeb3, className }: Props) => {
  const { selectedChain } = useAppSelector((state) => state.wallet);
  const { lang } = useContext(AppContext).state;

  const handleClickSwitchNetwork = useCallback(async () => {
    switchToNetwork({
      provider: await contextWeb3.connector?.getProvider(),
      chainId: selectedChain || DEFAULT_CHAIN_ID,
    });
  }, [contextWeb3.connector, selectedChain]);

  return (
    <div
      className={cn(
        "flex flex-row items-center justify-between",
        "bg-main rounded-lg py-3 px-6 mb-5 text-white",
        className,
      )}
    >
      <div className="flex flex-row items-center">
        <DangerToastIcon className="mr-4" />
        {lang["comp/wrong-network"]}
      </div>
      <div
        className="font-semibold cursor-pointer flex flex-row items-center"
        onClick={handleClickSwitchNetwork}
      >
        {lang["comp/here"]}
        <AngleDoubleRight />
      </div>
    </div>
  );
};

export default WrongNetworkNotification;
