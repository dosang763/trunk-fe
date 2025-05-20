import {
  TRequestWithdrawArgs,
  TRequestWithdrawWebtoonAuthorArgs,
  TWithdrawNftArgs,
  TWithdrawNftArgsReturn,
  TWithdrawTokenArgs,
  TWithdrawTokenArgsReturn,
} from "../../../classes/Contract";
import {
  TClaimRewardWebtoonAuthorQuery,
  TListClaimRewardReturn,
  TMetaDataQuery,
} from "../../../classes/MetaData";
import { TConnectWalletHistory, THistoryArgs, THistoryReturn } from "../../../classes/User";
import api from "../api";

const walletApi = api.injectEndpoints({
  endpoints: (builder) => ({
    requestWithdraw: builder.mutation<unknown, TRequestWithdrawArgs>({
      query: (args) => ({
        url: "/withdraw",
        body: args,
        method: "POST",
      }),
    }),
    requestWithdrawWebtoonAuthor: builder.mutation<unknown, TRequestWithdrawWebtoonAuthorArgs>({
      query: (args) => ({
        url: "/withdraw/webtoon-author",
        body: args,
        method: "POST",
      }),
    }),

    cancelWithdraw: builder.mutation<unknown, number>({
      query: (id) => ({
        url: `/withdraw/cancel/${id}`,
        body: id,
        method: "PUT",
      }),
    }),

    withdrawNft: builder.mutation<TWithdrawNftArgsReturn, TWithdrawNftArgs>({
      query: (args) => ({
        url: "/withdraw/nft",
        body: args,
        method: "POST",
      }),
    }),

    withdrawToken: builder.mutation<TWithdrawTokenArgsReturn, TWithdrawTokenArgs>({
      query: (args) => ({
        url: "/withdraw/token",
        body: args,
        method: "POST",
      }),
    }),

    getMetaData: builder.query<unknown, TMetaDataQuery>({
      query: (args) => ({
        url: `/metadata/${args.address}/${args.tokenId}`,
      }),
    }),

    getListWithdrawRequest: builder.query<TListClaimRewardReturn, unknown>({
      query: () => ({
        url: "/withdraw",
      }),
    }),
    getListWithdrawRequestWebtoonAuthor: builder.query<
      TListClaimRewardReturn,
      TClaimRewardWebtoonAuthorQuery
    >({
      query: (args) => ({
        url: "/withdraw/webtoon-author",
        params: args,
      }),
    }),

    getHistoryList: builder.query<THistoryReturn, THistoryArgs>({
      query: (args) => ({
        url: "/tx-history",
        params: args,
      }),
    }),

    connectWalletHistory: builder.mutation<unknown, TConnectWalletHistory>({
      query: (args) => ({
        url: "user/wallet-history",
        body: args,
        method: "POST",
      }),
    }),
  }),
});

export default walletApi;
