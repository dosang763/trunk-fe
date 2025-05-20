export type TListWalletAddress = TWalletAddress[];
export type TWalletAddress = {
  address: string;
};

export type TListWalletAddressOption = TWalletAddressOption[];

export type TWalletAddressOption = {
  label: string;
  value: string;
  keyAccount?: string;
};
