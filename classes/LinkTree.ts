export type TLinkTree = {
  id: number;
  categories1: LINK_TREE_CATEGORY;
  categories2: LINK_TREE_CATEGORY;
  url: string;
  status: string;
  createdAt: string;
  updatedAt: string;
};

export type TLinkTreeReturn = {
  data: TLinkTree[];
};

export type TLinkTreeWallPaperReturn = {
  data: TLinkTree;
};

export type TUpdateLinkTreeViewCount = {
  data: boolean;
};

export enum LINK_TREE_CATEGORY {
  GENERAL = "General Information",
  SOCIAL = "Social Media",
  WHITEPAPER = "Whitepaper",
  COINGECKO = "Coingecko",
  COINMARKETCAP = "CoinMarketCap",
  TELEGRAM_CHANNEL = "Telegram Channel",
  TELEGRAM_CHAT = "Telegram Chat",
  MEDIUM = "Medium",
  TWITTER = "Twitter",
  DISCORD_SERVER = "Discord Server!",
  FACEBOOK = "Facebook",
  YOUTUBE = "YouTube",
  LINKEDIN = "Linkedin",
  EMAIL = "E-mail",
  INSTAGRAM = "Instagram",
}

export const LINK_TREE_STATUS = {
  ACTIVE: "active",
};
