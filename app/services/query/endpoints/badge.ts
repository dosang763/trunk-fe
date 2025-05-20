import { TProcessBadgeArgs } from "../../../classes/Badge";
import { TCharacterCollectionReturn } from "../../../classes/Character";
import { TCollectionItemsReturn, TCollectionQuery } from "../../../classes/User";
import api from "../api";

const badgeApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getBadgeCollection: builder.query<TCollectionItemsReturn, TCollectionQuery>({
      query: (args) => ({
        url: "/badge/collection",
        params: args,
      }),
    }),
    claimBadge: builder.mutation<unknown, string | number>({
      query: (id) => ({
        url: `/badge/claim/${id}`,
        method: "POST",
      }),
    }),
    useBadge: builder.mutation<unknown, string | number>({
      query: (id) => ({
        url: `/badge/use/${id}`,
        method: "POST",
      }),
    }),
    disuseBadge: builder.mutation<unknown, string | number>({
      query: (id) => ({
        url: `/badge/disuse/${id}`,
        method: "POST",
      }),
    }),
    processBadge: builder.mutation<unknown, TProcessBadgeArgs>({
      query: (args) => ({
        url: "/badge/process",
        method: "PUT",
        body: args,
      }),
    }),
    getListWithdraw: builder.query<TCharacterCollectionReturn, TCollectionQuery>({
      query: (args) => ({
        url: "/badge/withdraw",
        params: args,
      }),
    }),
  }),
});

export default badgeApi;
