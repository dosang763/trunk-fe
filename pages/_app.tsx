import { ERROR_LOGIN_SOCIAL, LOCAL_STORAGE_KEYS } from "@/app/classes/Storage";
import ToastMessage from "@/app/components/commons/ToastMessage";
import Web3ReactManager from "@/app/components/commons/Web3ReactManager";
import { ROUTER } from "@/app/constants/route";
import { WalletConnections, WalletSelections } from "@/app/constants/walletSelection";
import AppContext, { IAppContext } from "@/app/contexts/AppContext";
import { accessibilityActions } from "@/app/features/accessibility/accessibilitySlice";
import { accountSliceActions } from "@/app/features/account/account";
import { authActions } from "@/app/features/auth/authSlice";
import {
  TransactionDetails,
  addTransaction,
  contractActions,
} from "@/app/features/contract/contractSlice";
import TransactionUpdater, { BlockNumberUpdater } from "@/app/features/contract/updater";
import { modalSliceActions } from "@/app/features/modal/modal";
import { isRoute, routeActions } from "@/app/features/route/routeSlice";
import { toastMessageActions } from "@/app/features/toastMessage/toastMessageSlice";
import {
  useAppDispatch,
  useAppSelector,
  useLoadTheme,
  useModalQueue,
  useMouseClick,
  useTheme,
} from "@/app/hooks/common";
import { useConnectWallet } from "@/app/hooks/useWeb3Activity";
import characterApi from "@/app/services/query/endpoints/character";
// import linkTreeApi from "@/app/services/query/endpoints/linkTree";
import { SettingGroup } from "@/app/classes/API-enum";
import settingAPI from "@/app/services/query/endpoints/setting";
import userApi from "@/app/services/query/endpoints/user";
import walletApi from "@/app/services/query/endpoints/wallet";
import store from "@/app/store";
import { ExternalProvider, JsonRpcFetchFunc, Web3Provider } from "@ethersproject/providers";
import { configureChains } from "@wagmi/core";
import { WalletConnectConnector } from "@wagmi/core/connectors/walletConnect";
import { publicProvider } from "@wagmi/core/providers/public";
import { Web3ReactProvider } from "@web3-react/core";
import type { AppProps } from "next/app";
import dynamic from "next/dynamic";
import Head from "next/head";
import { useRouter } from "next/router";
import React, { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { Provider } from "react-redux";
import { WagmiConfig, createConfig, useAccount } from "wagmi";
import { bsc, bscTestnet } from "wagmi/chains";
import { LangEN } from "../languages/LangEN";
import MLanguages, { TLanguage } from "../languages/languages";
import "../styles/globals.css";

const Web3ProviderNetwork = dynamic(() => import("@/app/components/commons/Web3ProviderNetwork"), {
  ssr: false,
});

const projectId = process.env.NEXT_PUBLIC_PROJECT_ID || "";
const walletIds = ["c57ca95b47569778a828d19178114f4db188b89b763c899ba0be274e97267d96"];

const { chains, publicClient, webSocketPublicClient } = configureChains(
  [bsc, bscTestnet],
  [publicProvider()]
);
const wagmiConfig = createConfig({
  autoConnect: true,
  publicClient,
  webSocketPublicClient,
  connectors: [
    new WalletConnectConnector({
      chains,
      options: {
        projectId: projectId,
        qrModalOptions: {
          enableExplorer: true,
          explorerRecommendedWalletIds: walletIds,
          explorerExcludedWalletIds: "ALL",
        },
      },
    }),
  ],
});

const getLibrary = (provider: ExternalProvider | JsonRpcFetchFunc): Web3Provider => {
  const rpc = new Web3Provider(provider, "any");
  rpc.pollingInterval = 15000;
  return rpc;
};

function App({ children }: { children: React.ReactElement }) {
  const router = useRouter();
  const modalState = useAppSelector((state) => state.modal);
  const { transactions } = useAppSelector((state) => state.contract);
  const { sanction } = useAppSelector((state) => state.accessibility);
  const { account } = useConnectWallet();
  const { bLoggingOut } = useAppSelector((state) => state.auth);

  const dispatch = useAppDispatch();
  // App context
  const [langSelected, setLangSelected] = useState<TLanguage>("en");
  const { chainId } = useConnectWallet();
  const { isConnected: isWalletConnected } = useAccount();
  const walletSelected = localStorage.getItem(LOCAL_STORAGE_KEYS.wallet);
  const isConnected = localStorage.getItem(LOCAL_STORAGE_KEYS.isConnected);
  const isAuth = localStorage.getItem(LOCAL_STORAGE_KEYS.isAuth);
  const [handleConnectWalletHistory] = walletApi.useConnectWalletHistoryMutation();
  const [getUserProfile] = userApi.useLazyGetProfileQuery();
  const [handleUpdateUserRegistration] = userApi.useLazyUpdateUserRegistrationQuery();
  const [getMintable] = characterApi.useLazyGetCharacterMintableQuery();
  // const [getLinkTreeWhitepaper] = linkTreeApi.useLazyGetLinkTreeWhitePaperQuery();
  const [getSettingLinkTreeWhitepaper] = settingAPI.useLazyGetSettingUserQuery();

  const {
    myProfile: { userProfile },
  } = useAppSelector((state) => state.profile);

  const appContextValue: IAppContext = {
    state: {
      lang: MLanguages.get(langSelected) || LangEN,
      langSelected,
    },
    setLangSelected,
  };

  const modalQueue = useModalQueue(modalState.queue);

  useLoadTheme();
  useTheme();

  const handleStorage = useCallback(() => {
    const message = localStorage.getItem(LOCAL_STORAGE_KEYS.message);
    const syncSuccess = localStorage.getItem(LOCAL_STORAGE_KEYS.syncSuccess);
    const syncError = localStorage.getItem(LOCAL_STORAGE_KEYS.syncError);
    if (message) {
      const error = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEYS.error) || "{}");
      const showFirstToast = localStorage.getItem("showFirstToast");
      if (error && error === ERROR_LOGIN_SOCIAL.EXISTED) {
        if (!Number(showFirstToast)) {
          localStorage.setItem("showFirstToast", "1");
          dispatch(
            toastMessageActions.addToastMessage({
              type: "danger",
              title: JSON.parse(message),
            })
          );
          localStorage.removeItem(LOCAL_STORAGE_KEYS.error);
          localStorage.removeItem(LOCAL_STORAGE_KEYS.message);
        }
      } else {
        dispatch(
          modalSliceActions.addToQueueAtBegin({
            type: "popup/reasons-ban",
            propsState: { reasons: message },
          })
        );
      }
      localStorage.removeItem(LOCAL_STORAGE_KEYS.isAuth);
    }
    if (syncSuccess) {
      dispatch(
        toastMessageActions.addToastMessage({ title: "Sync Successfully", type: "success" })
      );
      localStorage.removeItem(LOCAL_STORAGE_KEYS.syncSuccess);
    } else if (syncError) {
      dispatch(
        toastMessageActions.addToastMessage({
          title: "Sync Failed",
          description: String(syncError),
          type: "danger",
        })
      );
      localStorage.removeItem(LOCAL_STORAGE_KEYS.syncError);
      dispatch(modalSliceActions.addToQueue({ type: "popup/sync-sns" }));
    }
  }, [dispatch]);

  const handleListenToLocalStorage = useCallback(() => {
    window.addEventListener("storage", handleStorage);
  }, [handleStorage]);

  const handleClosePopup = useCallback(() => {
    const error = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEYS.error) || "{}");
    if (error !== ERROR_LOGIN_SOCIAL.EXISTED) {
      localStorage.removeItem(LOCAL_STORAGE_KEYS.error);
      localStorage.removeItem(LOCAL_STORAGE_KEYS.message);
      localStorage.removeItem("showFirstToast");
      dispatch(modalSliceActions.clearAll());
      dispatch(accessibilityActions.toggleSanction(false));
    }
  }, [dispatch]);

  const cleanup = useCallback(() => {
    window.removeEventListener("storage", handleStorage);
    handleClosePopup();
  }, [handleClosePopup, handleStorage]);

  const handleBeforeUnload = useCallback(
    (e: any) => {
      console.log("event", e);
      // e.preventDefault(); // prevent browser reload right away
      cleanup();
    },
    [cleanup]
  );

  useEffect(() => {
    if (sanction) {
      if (router.pathname.includes(ROUTER.PROFILE) || router.pathname === ROUTER.MY_CHARACTERS) {
        router.push(ROUTER.LOGIN);
      } else {
        const message = localStorage.getItem(LOCAL_STORAGE_KEYS.message);
        dispatch(
          modalSliceActions.addToQueueAtBegin({
            type: "popup/reasons-ban",
            propsState: {
              reasons: message,
            },
          })
        );
      }
    }
  }, [sanction, router.pathname, dispatch]);

  useEffect(() => {
    handleListenToLocalStorage();
    // getLinkTreeWhitepaper({});
    getSettingLinkTreeWhitepaper(SettingGroup.LINK_TREE_WHITEPAPER);
  }, []);

  useEffect(() => {
    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      cleanup();
    };
  }, []);

  useLayoutEffect(() => {
    //set lang based on locale
    setLangSelected((router.locale || "en") as TLanguage);
  }, [router.locale]);

  useMouseClick(() => {
    // Close all Menu
    dispatch(accessibilityActions.turnOffAllMenu());
  });

  const handleAfterRegistration = useCallback(async () => {
    if (userProfile && userProfile.isUserHaveWallet) {
      await handleUpdateUserRegistration(undefined);
      await getMintable(userProfile.registrationRewardCharecter);
      dispatch(
        modalSliceActions.addToQueue({
          type: "popup/welcome-gift",
        })
      );
      localStorage.setItem("firstLogin", "true");
    }
  }, [handleUpdateUserRegistration, userProfile, getMintable, dispatch]);

  useEffect(() => {
    router.events.on("routeChangeStart", () => {
      dispatch(modalSliceActions.clearAll());
    });
    router.events.on("routeChangeComplete", () => {
      dispatch(accessibilityActions.turnOffAllMenu());
    });
  }, [dispatch, router.events]);

  useEffect(() => {
    const isAuth = window.localStorage.getItem(LOCAL_STORAGE_KEYS.isAuth);
    if (!isAuth) return;
    dispatch(authActions.setToken("true"));
  }, [dispatch]);

  useEffect(() => {
    if (!isAuth) {
      dispatch(authActions.logout());
      dispatch(accountSliceActions.changeAccount(undefined));
    }
  }, [dispatch, isAuth]);

  useEffect(() => {
    const { route } = router;
    if (route.includes("/[page]/[nftType]/[id]")) {
      dispatch(routeActions.setRoute("/my-profile"));
    }
    if (route.includes("/marketplace")) {
      dispatch(routeActions.setRoute("/marketplace"));
    }
    if (!isRoute(route)) return;
    dispatch(routeActions.setRoute(route));
  }, [dispatch, router]);

  useEffect(() => {
    const data = localStorage.getItem(LOCAL_STORAGE_KEYS.transactions);
    const txs: {
      [txHash: string]: TransactionDetails;
    } = chainId ? JSON.parse(data || "{}")[chainId] ?? {} : {};

    Object.values(txs).forEach((tx) => {
      dispatch(
        addTransaction({
          action: tx.action,
          chainId: tx.chainId,
          hash: tx.hash,
        })
      );
    });
  }, [chainId, dispatch]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.transactions, JSON.stringify(transactions));
  }, [transactions]);

  const updateHistory = useCallback(async () => {
    switch (walletSelected) {
      case WalletSelections.METAMASK:
        await handleConnectWalletHistory({
          wallet_type: WalletConnections[WalletSelections.METAMASK],
          address: account,
        });
        break;
      case WalletSelections.SIGHTNWALLET:
        await handleConnectWalletHistory({
          wallet_type: WalletConnections[WalletSelections.SIGHTNWALLET],
          address: account,
        });
        break;
      default:
        break;
    }
    if (!bLoggingOut) {
      await getUserProfile(undefined);
    }
  }, [walletSelected, handleConnectWalletHistory, getUserProfile, account, bLoggingOut]);

  const channelLogin = new BroadcastChannel("login_success");
  const channelLogout = new BroadcastChannel("logout_success");
  const channelClosePopup = new BroadcastChannel("close_popup");

  channelLogin.onmessage = (event) => {
    console.log("event-channelLogin", event);
    dispatch(authActions.setToken("true"));
    getUserProfile(undefined);
  };

  channelClosePopup.onmessage = (event) => {
    console.log("event-channelClosePopup", event);
    if (!document.hasFocus()) {
      handleClosePopup();
    }
  };

  channelLogout.onmessage = async (event) => {
    console.log("event-channelLogout", event);
    if (userProfile) {
      localStorage.removeItem(LOCAL_STORAGE_KEYS.ref);
      dispatch(authActions.startLogout());
      dispatch(authActions.logout());
      dispatch(accountSliceActions.changeAccount(undefined));
      dispatch(authActions.setToken(undefined));
    }
  };

  useEffect(() => {
    if (walletSelected && isConnected && userProfile?.id) {
      updateHistory();
    }
  }, [walletSelected, isConnected, userProfile?.id]);

  useEffect(() => {
    if (userProfile && !userProfile.openRegistration) {
      handleAfterRegistration();
    }
  }, [userProfile?.openRegistration, handleAfterRegistration, userProfile]);

  useEffect(() => {
    if (isWalletConnected) {
      dispatch(contractActions.handleActivate(true));
      localStorage.setItem(LOCAL_STORAGE_KEYS.isConnected, "true");
      localStorage.setItem(LOCAL_STORAGE_KEYS.wallet, WalletSelections.METAMASK);
    }
  }, [dispatch, isWalletConnected]);

  useEffect(() => {
    const { ref } = router.query;
    if (ref) localStorage.setItem(LOCAL_STORAGE_KEYS.ref, String(ref).trim());
  }, [router]);

  return (
    <AppContext.Provider value={appContextValue}>
      <ToastMessage container={document.body} />
      {modalQueue}
      {children}
      <BlockNumberUpdater />
      <TransactionUpdater />
    </AppContext.Provider>
  );
}

function Root({ Component, pageProps }: AppProps) {
  return (
    <Web3ReactProvider getLibrary={getLibrary}>
      <Web3ProviderNetwork getLibrary={getLibrary}>
        <Provider store={store}>
          <Web3ReactManager>
            <>
              <WagmiConfig config={wagmiConfig}>
                <App>
                  <>
                    <Head>
                      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
                    </Head>
                    <Component {...pageProps} />
                  </>
                </App>
              </WagmiConfig>
            </>
          </Web3ReactManager>
        </Provider>
      </Web3ProviderNetwork>
    </Web3ReactProvider>
  );
}

export default Root;
