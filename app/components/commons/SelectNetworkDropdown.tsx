import cn from "classnames";
import { useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { LOCAL_STORAGE_KEYS } from "../../classes/Storage";
import { SUPPORTED_CHAIN, networkOptions } from "../../config/network";
import { SUPPORTED_WALLETS } from "../../config/wallet";
import { WalletSelections } from "../../constants/walletSelection";
import AppContext from "../../contexts/AppContext";
import { walletActions } from "../../features/profile/walletSlice";
import { toastMessageActions } from "../../features/toastMessage/toastMessageSlice";
import { switchToNetwork } from "../../functions/network";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import useCopyClipboard from "../../hooks/useCopyToClipboard";
import { shortenAddress } from "../../utils/format";
import Tooltip from "../bases/Tooltip";
import CopyIcon from "../icons/CopyIcon";
import DarkDownOneIcon from "../icons/DarkDownOneIcon";
import DownOneIcon from "../icons/DownOneIcon";
import LogoIcon from "../icons/LogoIcon";

type Props = {
  chainId?: number;
  account?: string | null;
  className?: string;
  bg?: string;
};

const SelectNetworkDropdown = ({ chainId, account, className }: Props) => {
  const { selectedChain } = useAppSelector((state) => state.wallet);
  const walletSelected = localStorage.getItem(LOCAL_STORAGE_KEYS.wallet);
  const { theme } = useAppSelector((state) => state.accessibility);

  const [expanded, setExpanded] = useState<boolean>(false);
  const htmlRef = useRef<HTMLInputElement>(null);
  const dispatch = useAppDispatch();
  const { lang } = useContext(AppContext).state;

  const selectedNetwork = useMemo(() => {
    return networkOptions.find((net) => net.chainId === selectedChain);
  }, [selectedChain]);

  const handleExpandedDropdown = useCallback(() => {
    setExpanded((pre) => !pre);
  }, []);

  const handleSelectNetwork = useCallback(
    async (chainId: number) => {
      try {
        if (walletSelected === WalletSelections.METAMASK) {
          const connector = await SUPPORTED_WALLETS.METAMASK.connector;
          const conn = typeof connector === "function" ? await connector() : connector;
          switchToNetwork({
            provider: await conn?.getProvider(),
            chainId,
          }).then(() => {
            dispatch(walletActions.handleSelectChainId(chainId));
          });
        } else if (walletSelected === WalletSelections.SIGHTNWALLET) {
          dispatch(walletActions.handleSelectChainId(chainId));
        }
        setExpanded(false);
      } catch (e) {
        dispatch(
          toastMessageActions.addToastMessage({
            title: `${lang["msg/network-cancel"]}`,
            type: "danger",
          }),
        );
      }
    },
    [dispatch, lang, walletSelected],
  );

  const [isCopy, staticCopy] = useCopyClipboard();

  useEffect(() => {
    const handleClickOutside = (event: Event) => {
      if (htmlRef.current && !htmlRef.current?.contains(event.target as Node)) {
        setExpanded(false);
      }
    };
    document.addEventListener("click", handleClickOutside, true);
    return () => {
      document.removeEventListener("click", handleClickOutside, true);
    };
  }, []);

  useEffect(() => {
    if (!chainId) return;
    if (SUPPORTED_CHAIN.includes(chainId)) {
      dispatch(walletActions.handleSelectChainId(chainId));
    }
  }, [chainId, dispatch]);

  return (
    <div
      className={cn(
        "flex flex-row items-center rounded-[10px] relative gap-[5px] w-full",
        "bg-transparent dark:text-white",
        className,
      )}
      ref={htmlRef}
    >
      <div
        onClick={handleExpandedDropdown}
        className="relative text-h9 font-semibold flex items-center grow border-[1px] gap-[25px] lg:gap-[10px] w-[218px] border-[#0000001A] dark:border-[#FFFFFF1A] rounded-[10px] bg-white dark:bg-[#232323]"
      >
        <div className="flex items-center px-[10px] py-[9px] gap-[10px] font-[400] border-r-[1px] border-r-[#0000001A]">
          <div className="w-[26px] h-[26px]">{networkOptions[0].icon}</div>
          {/* {networkOptions[0].name} */}
        </div>
        <div className="w-[26px] h-[26px]">
          <LogoIcon className="fill-white" />
        </div>
        {shortenAddress({ str: account || "" })}
        <div
          className={cn(
            "absolute top-1/2 right-[12px] -translate-y-1/2",
            "transition-transform duration-300",
            {
              "rotate-180 ": expanded,
            },
          )}
        >
          {theme === "dark" ? <DarkDownOneIcon /> : <DownOneIcon />}
        </div>
      </div>
      <div className="bg-[#0000000D] dark:border-[#FFFFFF1A] dark:border-[1px] dark:bg-[#232323] w-[44px] h-[44px] flex justify-center items-center rounded-[10px]">
        <Tooltip
          message={isCopy ? "Copied!" : "Copy to clipboard"}
          className="whitespace-nowrap"
          positionY="right"
        >
          <div className="w-5 h-5 cursor-pointer" onClick={() => staticCopy(account || "")}>
            <CopyIcon fillColor="#EE312F" />
          </div>
        </Tooltip>
      </div>
      {expanded && (
        <div
          className={cn(
            "absolute z-10 left-0 right-0 top-full py-[8px] mt-2",
            "bg-white dark:bg-[#2F2F2F] rounded-md drop-shadow-[0px_5px_20px_rgba(0,0,0,0.1)]",
            "overflow-hidden transition-all duration-300 ease-in",
          )}
        >
          {networkOptions.map((option, index) => (
            <div
              onClick={() => {
                handleSelectNetwork(option.chainId);
              }}
              key={index}
              className={cn(
                "px-4 py-3 text-base cursor-pointer",
                "flex flex-row items-center",
                "hover:bg-secondary-4 hover:text-secondary-3 hover:dark:bg-black/20",
              )}
            >
              <div className="w-[32px] h-[32px]">{option.icon}</div>
              <div className="ml-3">{option.name}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SelectNetworkDropdown;
