import {
  TNftCharacterReturns,
  TNftEquipmentReturns,
  TSellNftArgs,
  TSimilarEquipmentReturns,
  TNftBadgeReturns,
  TSimilarBadgeReturns,
  TNftUndepositQuery,
  TListDepositReturn,
  TCharacterDetailQuery,
} from "../../../classes/nft";
import api from "../api";

const nftsApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getOneCharacter: builder.query<TNftCharacterReturns, TCharacterDetailQuery>({
      query: (args) => ({
        url: `/nft/character/${args.nftId}?type=${args.type}`,
      }),
    }),
    getOneEquipment: builder.query<TNftEquipmentReturns, number | string>({
      query: (args) => ({
        url: `/nft/equipment/${args}`,
      }),
    }),
    getOneBadge: builder.query<TNftBadgeReturns, number | string>({
      query: (args) => ({
        url: `/nft/badge/${args}`,
      }),
    }),
    getSimilarEquipment: builder.query<TSimilarEquipmentReturns, number | string>({
      query: (args) => ({
        url: `/nft/similar-equipment/${args}`,
      }),
    }),
    getSimilarBadge: builder.query<TSimilarBadgeReturns, number | string>({
      query: (args) => ({
        url: `/nft/similar-badge/${args}`,
      }),
    }),
    sellNft: builder.mutation<unknown, TSellNftArgs>({
      query: (args) => ({
        url: `/nft/${args.id}`,
        body: args.params,
        method: "PUT",
      }),
    }),
    buyNft: builder.mutation<unknown, number>({
      query: (id) => ({
        url: `/nft/buy/${id}`,
        method: "POST",
      }),
    }),
    cancelSellNft: builder.mutation<unknown, number>({
      query: (id) => ({
        url: `/nft/cancel-sale/${id}`,
        method: "PUT",
      }),
    }),
    getListMyNft: builder.query<TListDepositReturn, TNftUndepositQuery>({
      query: (args) => ({
        url: "/nft/undeposit",
        params: args,
      }),
    }),
    getListSuggestMyNft: builder.query<TListDepositReturn, TNftUndepositQuery>({
      query: (args) => ({
        url: "/nft/undeposit",
        params: args,
      }),
    }),
  }),
});

export default nftsApi;
