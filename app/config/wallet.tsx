import { AbstractConnector } from "@web3-react/abstract-connector";
import { InjectedConnector } from "@web3-react/injected-connector";
import { ReactElement } from "react";
import { NetworkConnector } from "../classes/NetworkConnector";
import SiteWalletIcon from "../components/icons/Wallet/SiteWalletIcon";
import MetamaskIcon from "../components/icons/Wallet/MetamaskIcon";
import WalletConnectIcon from "../components/icons/Wallet/WalletConnectIcon";
import { WalletId } from "../constants/walletSelection";
import { DEFAULT_CHAIN_ID } from "./network";
import RPC from "./rpc";

// const supportedChainIds = Object.values(CHAINS_ID) as number[];

export const injected = new InjectedConnector({
  // supportedChainIds,
});

export interface IWalletInfo {
  connector?: (() => Promise<AbstractConnector>) | AbstractConnector;
  name: string;
  iconName: string;
  description: string;
  href: string | null;
  color: string;
  primary?: true;
  mobile?: true;
  mobileOnly?: true;
}

export const SUPPORTED_WALLETS: { [key: string]: IWalletInfo } = {
  INJECTED: {
    connector: injected,
    name: "Injected",
    iconName: "injected.svg",
    description: "Injected web3 provider.",
    href: null,
    color: "#010101",
    primary: true,
  },
  METAMASK: {
    connector: injected,
    name: "MetaMask",
    iconName: "metamask.png",
    description: "Easy-to-use browser extension.",
    href: null,
    color: "#E8831D",
  },
  METAMASK_MOBILE: {
    name: "MetaMask",
    iconName: "metamask.png",
    description: "Open in MetaMask app.",
    href: "https://metamask.app.link/dapp/app.sushi.com",
    color: "#E8831D",
    mobile: true,
    mobileOnly: true,
  },
  SIGHTN_WALLET: {
    connector: injected,
    name: "SightnWallet",
    iconName: "Sightnwallet.png",
    description: "Manual Wallet",
    href: null,
    color: "#E8831D",
  },
};

let network: NetworkConnector | undefined;

export const getNetworkConnector = (): NetworkConnector => {
  if (network) {
    return network;
  }

  const defaultChainId = DEFAULT_CHAIN_ID;

  return (network = new NetworkConnector({
    defaultChainId: defaultChainId ? Number(defaultChainId) : 1,
    urls: RPC,
  }));
};

export const APPLICATION_WALLET: Record<
  string,
  { label: string; walletId: string; icon: ReactElement; color: string }
> = {
  [WalletId.METAMASK]: {
    label: "button/metamask-wallet",
    walletId: WalletId.METAMASK,
    icon: <MetamaskIcon />,
    color: "#EDEBD9",
  },
  [WalletId.SIGHTNWALLET]: {
    label: "button/sightn-wallet",
    walletId: WalletId.SIGHTNWALLET,
    icon: <SiteWalletIcon />,
    color: "none",
  },
  [WalletId.WALLETCONNECT]: {
    label: "button/wallet-connect",
    walletId: WalletId.WALLETCONNECT,
    icon: <WalletConnectIcon />,
    color: "none",
  },
};

export const walletOptions = [
  APPLICATION_WALLET[WalletId.METAMASK],
  APPLICATION_WALLET[WalletId.WALLETCONNECT],
  APPLICATION_WALLET[WalletId.SIGHTNWALLET],
];
