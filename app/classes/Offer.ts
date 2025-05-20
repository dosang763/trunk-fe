export type TOfferArgs = {
  nftId: number;
  price: string;
  token: string;
};

export type TOffersQuery = {
  page?: number;
  limit?: number;
  nftId: number;
};
