import { UnsupportedChainIdError, useWeb3React } from "@web3-react/core";
import cn from "classnames";
import { BaseHTMLAttributes, useCallback, useContext } from "react";
import { LOCAL_STORAGE_KEYS } from "../../classes/Storage";
import { APPLICATION_WALLET, SUPPORTED_WALLETS } from "../../config/wallet";
import { WalletId, WalletSelections } from "../../constants/walletSelection";
import AppContext from "../../contexts/AppContext";
import { contractActions } from "../../features/contract/contractSlice";
import { modalSliceActions } from "../../features/modal/modal";
import { toastMessageActions } from "../../features/toastMessage/toastMessageSlice";
import { switchToNetwork } from "../../functions/network";
import { useAppDispatch, useAppSelector } from "../../hooks/common";
import Modal from "../bases/Modal";

export interface IRequireCreateNewWalletModalProps extends BaseHTMLAttributes<HTMLDivElement> {
  container: HTMLElement;
  propsState: {
    bCloseBtn?: boolean;
    bBlockClickBGCloseModal?: boolean;
  };
}

const RequireCreateNewWalletModal = ({
  container,
  propsState,
}: IRequireCreateNewWalletModalProps) => {
  const { bCloseBtn, bBlockClickBGCloseModal } = propsState;
  const dispatch = useAppDispatch();
  const { selectedChain } = useAppSelector((state) => state.wallet);
  const { activate } = useWeb3React();
  const { lang } = useContext(AppContext).state;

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
                  localStorage.setItem(LOCAL_STORAGE_KEYS.isConnected, "true");
                  localStorage.setItem(LOCAL_STORAGE_KEYS.wallet, WalletSelections.METAMASK);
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
    [activate, dispatch],
  );

  const handleCreateNewAccount = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/confirm-create-account",
        propsState: {
          bCloseBtn,
          bBlockClickBGCloseModal,
        },
      }),
    );
  }, [dispatch, bCloseBtn, bBlockClickBGCloseModal]);

  const handleImportAccount = useCallback(() => {
    dispatch(modalSliceActions.shiftFromQueue());
    dispatch(
      modalSliceActions.addToQueue({
        type: "popup/import-account",
        propsState: {
          bCloseBtn,
          bBlockClickBGCloseModal,
          popupAfterCancel: true,
        },
      }),
    );
  }, [dispatch, bCloseBtn, bBlockClickBGCloseModal]);

  return (
    <Modal
      container={container}
      className="w-[470px] !py-14 !px-16"
      bCloseBtn={bCloseBtn}
      bBlockClickBGCloseModal={bBlockClickBGCloseModal}
    >
      <div className="w-full">
        <div className="text-h4 font-semibold text-black dark:text-white text-center">
          {lang["button/connect-wallet"]}
        </div>
        <div className="mt-9 w-full flex flex-col">
          <div className="relative w-full flex flex-col border-b-2 pb-9">
            <div className="text-h8 text-start font-semibold text-black dark:text-white mb-9">
              {lang["msg/require-connect-wallet"]}
            </div>
            <div className="text-h8 text-start font-semibold text-black dark:text-white">
              {lang["msg/popular"]}
            </div>
            <div
              className={cn(
                "flex flex-row items-center p-4 mt-3 text-center",
                "border-[2px] border-black/10 dark:border-none dark:bg-[#2F2F2F]",
                "rounded-xl text-base cursor-pointer dark:text-white",
              )}
              onClick={() => tryActivationMetamask(selectedChain)}
            >
              <div
                className="w-[35px] h-[35px] rounded-full flex flex-row items-center justify-center"
                style={{
                  backgroundColor: `${APPLICATION_WALLET[WalletId.METAMASK].color}`,
                }}
              >
                <div className="w-[26px] h-[26px]">
                  {APPLICATION_WALLET[WalletId.METAMASK].icon}
                </div>
              </div>
              <div className="ml-[10px]">{lang[APPLICATION_WALLET[WalletId.METAMASK].label]}</div>
            </div>
          </div>
          <div className="relative w-full flex flex-col mt-9">
            <div className="text-h8 text-start font-semibold text-black dark:text-white">
              {lang["msg/setting-wallet"]}
            </div>
            <div
              className={cn(
                "flex flex-row items-center p-4 mt-3 justify-center h-12 mt-6",
                "border-[2px] border-black/10 dark:border-none dark:bg-[#2F2F2F]",
                "rounded-xl text-base cursor-pointer dark:text-white",
              )}
              onClick={() => handleCreateNewAccount()}
            >
              {lang["button/create-new-account"]}
            </div>
            <div
              className={cn(
                "flex flex-row items-center p-4 mt-3 justify-center h-12",
                "border-[2px] border-black/10 dark:border-none dark:bg-[#2F2F2F]",
                "rounded-xl text-base cursor-pointer dark:text-white",
              )}
              onClick={() => handleImportAccount()}
            >
              {lang["button/import-account"]}
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default RequireCreateNewWalletModal;
