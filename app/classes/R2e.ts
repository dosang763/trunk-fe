export enum Toomics_API_Seting_Type {
  TIME_READING = "/readToEarn/timeReading",
  FINISH_READING = "/readToEarn/finishReading",
  STAMINA = "/readToEarn/stamina",
  HP = "/readToEarn/hp",
  EP_LIMIT = "/readToEarn/episodesLimit",
  EARNING = "/readToEarn/earning",
  SUCCESS = "/readToEarn/success",
}

export type TR2EReadingSession = {
  character: {
    id: number;
    name: string | null;
    rarity: string;
    mintCount: number;
    totalCount: number;
    totalRTEarning: string;
    totalGTEarning: string;
    focus: number;
    memory: number;
    luck: number;
    endurance: number;
    level: number;
    finishLevelUpAt: string | null;
    createdAt: string;
    updatedAt: string;
    deletedAt: string | null;
    nft: {
      id: number;
      userId: number;
      tokenId: string | null;
      chainId: number;
      type: string;
      token: string;
      status: string;
      price: string;
      imageUrl: string;
      thumbnailUrl: string;
      availableOffer: boolean;
      isAdminMint: number;
      latestPossessionAt: string;
      createdAt: string;
      updatedAt: string;
      deletedAt: string | null;
    };
    averageEarning: number;
    giftBoxDropChance: number;
    readingTimeRequired: number;
    staminaDecayRate: number;
    tokenTypeEarning: string;
    unlock_hat_slot: boolean;
    unlock_glass_slot: boolean;
    unlock_ring_slot: boolean;
    unlock_medicine_slot: boolean;
  };
  earnedCurrentSession: {
    RTEarning: number;
    GTEarning: number;
    episode: number;
  };
  willEarnCurrentSession: {
    RTEarning: number;
    GTEarning: number;
  };
  readingTimeRequired: number;
  earningEpisodesLeft: number;
};

export type TReadingSessionReturn = {
  data: TR2EReadingSession;
  message: string;
  success: boolean;
};

export type TReadingSessionArg = {
  webtoonEpisodesId: number;
  timeReading: number;
};
