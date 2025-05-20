import cn from "classnames";
import { useRouter } from "next/router";
import React, { useCallback, useContext, useEffect, useMemo, useState } from "react";
import { LOCAL_STORAGE_KEYS } from "../classes/Storage";
import { WalletSelections } from "../constants/walletSelection";
import AppContext from "../contexts/AppContext";
import { modalSliceActions } from "../features/modal/modal";
import { TWalletTabSelected } from "../features/profile/profileSlice";
import { walletActions } from "../features/profile/walletSlice";
import { useAppDispatch, useAppSelector } from "../hooks/common";
import { useConnectWallet, useWeb3Activity } from "../hooks/useWeb3Activity";
import { useWindowResizeMobile } from "../hooks/useWindowResizeMobile";
import { Button } from "./bases/Button";
import SelectBox from "./bases/SelectBox";
import Panel from "./commons/Panel";
import SelectWalletSightnDropdown from "./commons/SelectWalletSightnDropdown";
import TransferHeader from "./commons/TransferHeader";
import CryptoWalletProfile from "./CryptoWalletBalance";
import MyHistoryPanel from "./MyHistoryPanel";
import NotConnectWallet from "./NotConnectWallet";
import SightnWallet from "./SightnWallet";
import SpendingWalletBalance from "./SpendingWalletBalance";
import SwapHeader from "./SwapHeader";
import SwapPanel from "./SwapPanel";
import TransferNfts from "./TransferNfts";
import TransferTokens from "./TransferTokens";
import WrongNetworkNotification from "./WrongNetworkNotification";

type Props = {
  className?: string;
};

type Tab = {
  label: string;
  value: string;
};

const MyWallet = ({ className }: Props) => {
  const contextWeb3 = useWeb3Activity();
  const { account, isSupportedNetwork, isConnected, chainId } = useConnectWallet();
  const dispatch = useAppDispatch();
  const { transferFromCryptoWallet, tabSelected } = useAppSelector((state) => state.wallet);
  const [networkId, setNetworkId] = useState<number>(chainId);
  const walletSelected = localStorage.getItem(LOCAL_STORAGE_KEYS.wallet);
  const [isMobile] = useWindowResizeMobile(1024);
  const router = useRouter();

  const { lang } = useContext(AppContext).state;

  const tabOptions: Array<Tab> = useMemo(
    () => [
      {
        label: lang["wallet/balance"] || "",
        value: "balance",
      },
      {
        label: lang["wallet/transfer-nfts"] || "",
        value: "transferNfts",
      },
      {
        label: lang["wallet/transfer-tokens"] || "",
        value: "transferTokens",
      },
      {
        label: lang["wallet/sightn-wallet"] || "",
        value: "manageSightnWallet",
      },
      {
        label: lang["wallet/swap"] || "",
        value: "swap",
      },
      {
        label: lang["wallet/history"] || "",
        value: "history",
      },
    ],
    [lang],
  );

  const handleSelectTab = useCallback(
    (tab: TWalletTabSelected) => {
      router.query.innerTab = tab;
      router.push(router);
      dispatch(walletActions.handleSelectTab(tab));
    },
    [dispatch, router],
  );

  useEffect(() => {
    return () => {
      dispatch(walletActions.handleSwitchTransfer(false));
      dispatch(walletActions.clearTransferNftState());
      dispatch(walletActions.handleSelectTab("balance"));
    };
  }, [dispatch]);

  useEffect(() => {
    setNetworkId(chainId);
  }, [chainId]);

  const renderTabs = useCallback(
    (item: Tab, index: number) => {
      return (
        <div
          className={cn(
            "p-[15px] flex flex-row items-center font-semibold cursor-pointer whitespace-nowrap text-[18px] leading-[18px]",
            "snap-center rounded-[5px]",
            tabSelected === item.value
              ? "text-black dark:text-white"
              : "text-[#00000080] dark:text-[#595B5F]",
            // tabSelected === item.value && "bg-[#0000000D]"
          )}
          key={index}
          onClick={() => handleSelectTab(item.value as TWalletTabSelected)}
        >
          {item.label}
        </div>
      );
    },
    [handleSelectTab, tabSelected],
  );

  const renderDomainByTab = useCallback(() => {
    switch (tabSelected) {
      case "balance": {
        return (
          <div className="grid grid-cols-1 lg:flex lg:space-x-8 w-full lg:h-full lg:max-h-[70vh] rounded-b-[0] gap-4 lg:gap-0">
            <div className="flex-1 mt-[10px] lg:mt-0">
              <SpendingWalletBalance />
            </div>
            <div className="flex-1">
              <CryptoWalletProfile contextWeb3={contextWeb3} />
            </div>
          </div>
        );
      }

      case "transferTokens": {
        return (
          <React.Fragment>
            <TransferHeader className="mb-[10px] lg:mb-5 bg-white dark:bg-[#232323] lg:bg-transparent p-[20px] lg:p-0" />
            {(!account || !isConnected) && transferFromCryptoWallet ? (
              <NotConnectWallet />
            ) : (
              <TransferTokens contextWeb3={contextWeb3} />
            )}
          </React.Fragment>
        );
      }

      case "transferNfts": {
        return (
          <React.Fragment>
            <TransferHeader className="lg:mb-5 bg-white dark:bg-[#232323] lg:bg-transparent p-[20px] lg:p-0" />
            <div className="lg:h-full w-full rounded-t-[10px] rounded-b-[0]">
              {(!account || !isConnected) && transferFromCryptoWallet ? (
                <NotConnectWallet />
              ) : (
                <div className="lg:h-full flex flex-col items-center lg:items-stretch lg:pt-6 w-full lg:w-auto">
                  <TransferNfts contextWeb3={contextWeb3} />
                </div>
              )}
            </div>
          </React.Fragment>
        );
      }

      case "swap": {
        return (
          <>
            <SwapHeader className="lg:mb-5 bg-white dark:bg-[#232323] lg:bg-transparent p-[20px] lg:p-0" />
            <div className="lg:h-full w-full rounded-t-[10px] rounded-b-[0]">
              {/* {(!account || !isConnected) && transferFromCryptoWallet ? (
                                <NotConnectWallet />
                            ) : ( */}
              <div className="lg:h-full flex flex-col items-center lg:items-stretch lg:pt-6 w-full lg:w-auto">
                <SwapPanel contextWeb3={contextWeb3} />
              </div>
              {/* )} */}
            </div>
          </>
        );
      }

      case "manageSightnWallet": {
        return (
          <>
            {!account ||
            !isConnected ||
            !walletSelected ||
            walletSelected === WalletSelections.METAMASK ? (
              <NotConnectWallet className="p-[20px] lg:p-0" />
            ) : (
              <SightnWallet contextWeb3={contextWeb3} chainId={networkId} />
            )}
          </>
        );
      }

      case "history": {
        return <MyHistoryPanel className={cn("mt-3 lg:mt-0", { "!rounded-none": isMobile })} />;
      }

      default:
        break;
    }
  }, [
    account,
    contextWeb3,
    isConnected,
    tabSelected,
    transferFromCryptoWallet,
    walletSelected,
    networkId,
    isMobile,
  ]);

  const renderAlerts = useCallback(() => {
    if (!isConnected) return;
    if (isSupportedNetwork) return;
    if (!account) return;
    if (!transferFromCryptoWallet) return;
    if (tabSelected === "history") return;
    return <WrongNetworkNotification className="mb-0" contextWeb3={contextWeb3} />;
  }, [
    contextWeb3,
    isSupportedNetwork,
    tabSelected,
    transferFromCryptoWallet,
    account,
    isConnected,
  ]);

  const renderSelectNetworkDropdown = useCallback(() => {
    if (!account || !isConnected) return null;
    if (tabSelected === "history" || tabSelected === "swap") return null;

    // if (
    //     !transferFromCryptoWallet &&
    //     tabSelected !== "balance" &&
    //     tabSelected !== "manageSightnWallet"
    // )
    //     return (
    //         <div className="lg:pb-[20px] mt-[20px] lg:mt-0 lg:border-b-[1px] border-b-[#0000001A] lg:mb-[10px]">
    //             <div
    //                 className={cn(
    //                     "flex flex-row items-center rounded-[10px] relative gap-[5px] w-full",
    //                     "bg-transparent dark:text-white"
    //                 )}
    //             >
    //                 <div className="relative text-h9 font-semibold flex items-center grow border-[1px] gap-[25px] lg:gap-[10px] w-[218px] border-[#0000001A] dark:border-[#FFFFFF1A] rounded-[10px] bg-white dark:bg-[#232323]">
    //                     <div className="flex w-full items-center px-[10px] py-[9px] gap-[10px] font-[400]">
    //                         <div className="w-[26px] h-[26px]">{networkOptions[0].icon}</div>
    //                         {networkOptions[0].name}
    //                     </div>
    //                 </div>
    //             </div>
    //         </div>
    //     );
    return (
      <div className="lg:pb-[20px] lg:border-b-[1px] lg:border-b-[#0000001A] mb-[10px]">
        <div className="flex w-full lg:!px-0 mt-5 lg:mt-0 flex-row items-center justify-end">
          <SelectWalletSightnDropdown account={account} />
        </div>
      </div>
    );
    // }, [account, isConnected, tabSelected, transferFromCryptoWallet]);
  }, [account, isConnected, tabSelected]);

  const handleClickConnectWalletBtn = useCallback(() => {
    dispatch(modalSliceActions.addToQueue({ type: "popup/select-wallet" }));
  }, [dispatch]);

  useEffect(() => {
    const { innerTab } = router.query;
    if (innerTab) {
      dispatch(walletActions.handleSelectTab(innerTab as TWalletTabSelected));
    }
  }, [router.query]);

  return (
    <div className={cn("lg:h-full flex flex-col lg:flex-row lg:space-x-8", className)}>
      {isMobile ? (
        <div className="block lg:hidden p-[20px] pb-[20px] lg:p-0 bg-white dark:bg-[#232323] lg:mb-0">
          <SelectBox
            onChange={(value) => handleSelectTab(value as TWalletTabSelected)}
            defaultValue={tabSelected}
            options={tabOptions}
            customClassName="lg:hidden"
            darkThemeDownIcon={true}
          />
          {renderSelectNetworkDropdown()}
        </div>
      ) : (
        <Panel
          isShadow={false}
          className={cn(
            "rounded-lg lg:rounded-xl z-[1] lg:px-[15px] lg:py-[20px]",
            "max-w-full mb-4 lg:mb-0 lg:h-full lg:max-h-[70vh] lg:w-[300px] px-4 lg:px-0 lg:min-w-fit hidden lg:block",
          )}
        >
          {account && isConnected ? (
            <>{renderSelectNetworkDropdown()}</>
          ) : (
            <div className="h-[370px] lg:h-fit lg:pb-[20px] border-b-[1px] border-b-[#0000001A] mb-[10px]">
              <Button
                className="contained-primary rounded-[10px] w-full"
                onClick={handleClickConnectWalletBtn}
              >
                <div className="flex flex-row justify-between items-center leading-[22px]">
                  <span className="ml-2">{lang["button/connect-wallet"]}</span>
                </div>
              </Button>
            </div>
          )}
          <div
            className={cn(
              "flex flex-row lg:flex-col justify-start lg:items-stretch",
              "max-w-full overflow-y-auto snap-mandatory snap-x",
            )}
          >
            {tabOptions.map((item, index) => renderTabs(item, index))}
          </div>
        </Panel>
      )}

      <div className="w-full lg:h-full lg:w-fit flex flex-col lg:flex-1">
        {renderAlerts()}
        {renderDomainByTab()}
      </div>
    </div>
  );
};

export default MyWallet;
