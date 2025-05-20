export type TRarity = {
  "0": "Common";
  "1": "Rare";
  "2": "Unique";
  "3": "Heroic";
  "4": "Legendary";
};

export type TMintCharacterReturn = {
  data: {
    message: string;
    success: boolean;
    data: string;
  };
};

export type TMintQuery = {
  rarity: keyof TRarity;
  amount: number | string;
  chainId: number;
};
