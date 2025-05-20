export type TRefillStaminaError = {
  data: {
    message: string[];
  };
};

export type TRefillHpError = {
  data: {
    message: string[];
  };
};

export enum ERROR_API_RESPONSE {
  OFFER__NOT_OWNER = "/offer/not-owner",
  OFFER_NFT_NOT_EXISTS = "/offer/nft/not-exists",

  NFT__SALE_NFT__NOT_ON_SALE = "nft/sale-nft/not-on-sale",
}
