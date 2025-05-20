export enum WalletId {
  METAMASK = "0",
  SIGHTNWALLET = "1",
  WALLETCONNECT = "2",
}

export enum WalletSelections {
  METAMASK = "METAMASK",
  SIGHTNWALLET = "SIGHTNWALLET",
}

export const WalletConnections = {
  [WalletSelections.METAMASK]: "Metamask Wallet",
  [WalletSelections.SIGHTNWALLET]: "Toothree Wallet",
};
