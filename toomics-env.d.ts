interface Window {
  ethereum?: {
    isMetaMask?: true;
    on?: (...args: never[]) => void;
    removeListener?: (...args: never[]) => void;
    removeAllListeners?: (...args: never[]) => void;
    autoRefreshOnNetworkChange?: boolean;
  };
}
