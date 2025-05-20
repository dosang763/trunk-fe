import { UnsupportedChainIdError, useWeb3React } from "@web3-react/core";
import cn from "classnames";
import { BaseHTMLAttributes, useCallback, useContext } from "react";
import { useConnect, useDisconnect } from "wagmi";
import { LOCAL_STORAGE_KEYS } from "../../classes/Storage";
import { SUPPORTED_WALLETS, walletOptions } from "../../config/wallet";
import { WalletSelections } from "../../constants/walletSelection";
import AppContext from "../../contexts/AppContext";
import { contractActions } from "../../features/contract/contractSlice";
import { modalSliceActions } from "../../features/modal/modal";
import { toastMessageActions } from "../../features/toastMessage/toastMessageSlice";
import { switchToNetwork } from "../../functions/network";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import { useDetectMobileDevice } from "../../hooks/useDetectMobileDevice";
import Modal from "../bases/Modal";
import { accountSliceActions } from "../../features/account/account";

export interface ISelectWalletModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
}

const SelectWalletModal = ({ container }: ISelectWalletModalProps) => {
  const { connectors, connect } = useConnect();
  const { disconnect } = useDisconnect();
  const dispatch = useAppDispatch();
  const { selectedChain } = useAppSelector((state) => state.wallet);
  const { activate, deactivate } = useWeb3React();
  const { lang } = useContext(AppContext).state;
  const isMobile = useDetectMobileDevice();

  const tryActivationMetamask = useCallback(
    async (chainId: number) => {
      if (!window.ethereum) {
        return dispatch(
          toastMessageActions.addToastMessage({
            title: "No wallet detected",
            type: "danger",
          }),
        );
      }

      const connector = await SUPPORTED_WALLETS.METAMASK.connector;
      const conn = typeof connector === "function" ? await connector() : connector;

      if (conn) {
        activate(
          conn,
          (error) => {
            console.debug("Error activating connector ", error);
          },
          true,
        )
          .then(async () => {
            console.debug("Activated, get provider");
            const provider = await conn?.getProvider();
            if (provider && chainId) {
              console.debug("Provider is wallet connect, attempt network switch");
              return switchToNetwork({
                provider,
                chainId,
              })
                .then(() => {
                  dispatch(contractActions.handleActivate(true));
                  dispatch(accountSliceActions.changeAccount(""));
                  localStorage.setItem(LOCAL_STORAGE_KEYS.isConnected, "true");
                  localStorage.setItem(LOCAL_STORAGE_KEYS.wallet, WalletSelections.METAMASK);
                  disconnect();
                })
                .catch(({ code }) => {
                  localStorage.removeItem(LOCAL_STORAGE_KEYS.isConnected);
                  dispatch(contractActions.handleActivate(false));
                  if (code === 4001) {
                    dispatch(
                      toastMessageActions.addToastMessage({
                        title: "The connection to MetaMask has been canceled by the user",
                        type: "danger",
                      }),
                    );
                  }
                });
            }
          })
          .catch((error) => {
            if (error?.name === "UserRejectedRequestError") {
              dispatch(
                toastMessageActions.addToastMessage({
                  title: "The connection to MetaMask has been canceled by the user",
                  type: "danger",
                }),
              );
            }
            console.error("Error activating", error);
            dispatch(contractActions.handleActivate(false));
            localStorage.removeItem(LOCAL_STORAGE_KEYS.isConnected);
            if (error instanceof UnsupportedChainIdError) {
              activate(conn); // a little janky...can't use setError because the connector isn't set
            } else {
              // setPendingError(true);
            }
          })
          .finally(() => {
            dispatch(modalSliceActions.shiftFromQueue());
          });
      }
    },
    [activate, dispatch, disconnect],
  );

  const tryActivationSightnWallet = useCallback(async () => {
    dispatch(modalSliceActions.shiftFromQueue());
    dispatch(modalSliceActions.addToQueue({ type: "popup/select-account-sightnWallet" }));
  }, [dispatch]);

  const openWalletConnect = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
    connect({ connector: connectors[0] });
    deactivate();
  }, [connect, connectors, dispatch, deactivate]);

  const handleConnectWallet = useCallback(
    async (walletSelected?: string) => {
      switch (walletSelected) {
        case "button/metamask-wallet": {
          await tryActivationMetamask(selectedChain);
          break;
        }
        case "button/sightn-wallet": {
          await tryActivationSightnWallet();
          break;
        }
        case "button/wallet-connect": {
          openWalletConnect();
          break;
        }
        default:
          throw new Error("Wallet Invalid !!!!!!");
      }
    },
    [selectedChain, tryActivationMetamask, tryActivationSightnWallet, openWalletConnect],
  );

  return (
    <Modal container={container} className="w-[470px] !py-14 !px-16">
      <div className="w-full">
        <div className="text-h4 font-semibold text-center text-black dark:text-white">
          {lang["modal/select-wallet"]}
        </div>
        <div className="mt-9 w-full">
          {walletOptions.map((wallet, index) => {
            return (
              <>
                {((isMobile &&
                  (wallet.label === "button/wallet-connect" ||
                    wallet.label === "button/sightn-wallet")) ||
                  (!isMobile &&
                    (wallet.label === "button/metamask-wallet" ||
                      wallet.label === "button/sightn-wallet"))) && (
                  <div
                    className={cn(
                      "flex flex-row items-center p-4 mt-3 text-center",
                      "border-[2px] border-black/10 dark:border-none dark:bg-[#2F2F2F]",
                      "rounded-xl text-base cursor-pointer dark:text-white",
                    )}
                    key={`wallet ${index}`}
                    onClick={() => handleConnectWallet(wallet.label)}
                  >
                    <div
                      className="w-[40px] h-[40px] rounded-full flex flex-row items-center justify-center"
                      style={{ backgroundColor: `${wallet.color}` }}
                    >
                      <div className="w-[28px] h-[28px] flex items-center">{wallet.icon}</div>
                    </div>
                    <div className="ml-[10px]">{lang[wallet.label]}</div>
                  </div>
                )}
              </>
            );
          })}
        </div>
      </div>
    </Modal>
  );
};

export default SelectWalletModal;
