import {
  TCharacterCollectionReturn,
  TAvailableUpgradePointReturns,
  TLevelUpQuery,
  TCharacterSlotStatusReturns,
  TActivateCharacterReturn,
  TActiveCharacterDetailReturn,
} from "../../../classes/Character";
import { TNftMaxLevelReturn } from "../../../classes/nft";
import { TCollectionQuery } from "../../../classes/User";
import api from "../api";

const characterApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getPendingLevelUp: builder.query<unknown, undefined>({
      query: () => ({
        url: "/character/pending-levelup",
      }),
    }),
    getCharacterMaxLevel: builder.query<TNftMaxLevelReturn, unknown>({
      query: () => ({
        url: "/character/max-level",
      }),
    }),
    setLevelUp: builder.mutation<unknown, number | string>({
      query: (id) => ({
        url: `/character/pending-levelup/${id}`,
        method: "POST",
      }),
    }),
    getCharacterCollection: builder.query<TCharacterCollectionReturn, TCollectionQuery>({
      query: (args) => ({
        url: "/character/collection",
        method: "POST",
        body: args,
      }),
    }),
    getAvailableUpgradePoint: builder.query<TAvailableUpgradePointReturns, number | string>({
      query: (id) => ({
        url: `/character/point/${id}`,
      }),
    }),
    setCharacterLevelUp: builder.mutation<unknown, TLevelUpQuery>({
      query: (args) => ({
        url: `/character/level-up/${args.id}`,
        method: "POST",
        body: args.body,
      }),
    }),
    getCharacterSlotStatus: builder.query<TCharacterSlotStatusReturns, number | string>({
      query: (id) => ({
        url: `/character/slot-status/${id}`,
      }),
    }),
    getCharacterWithdraw: builder.query<TCharacterCollectionReturn, TCollectionQuery>({
      query: (args) => ({
        url: "/character/collection",
        method: "POST",
        body: {
          ...args,
          status: ["none"],
        },
      }),
    }),

    getCharacterEnhance: builder.query<TCharacterCollectionReturn, TCollectionQuery>({
      query: (args) => ({
        url: "/character/collection",
        method: "POST",
        body: {
          ...args,
          status: ["none"],
        },
      }),
    }),
    getCharacterMint: builder.query<TCharacterCollectionReturn, TCollectionQuery>({
      query: (args) => ({
        url: "/character/collection",
        method: "POST",
        body: {
          ...args,
          status: ["none"],
          mintable: true,
        },
      }),
    }),

    getCharacterListReadToEarn: builder.query<TCharacterCollectionReturn, TCollectionQuery>({
      query: (args) => ({
        url: "/character/collection",
        method: "POST",
        body: {
          ...args,
          status: ["none", "level_up"],
        },
      }),
    }),

    getActiveCharacterDetail: builder.query<TActiveCharacterDetailReturn, unknown>({
      query: () => ({
        url: "/character/activated",
      }),
    }),

    activeCharacter: builder.mutation<TActivateCharacterReturn, number>({
      query: (id) => ({
        url: `/character/activated/${id}`,
        method: "PUT",
      }),
    }),

    getCharacterMintable: builder.query<TActiveCharacterDetailReturn, number>({
      query: (id) => ({
        url: `/character/${id}`,
      }),
    }),
    getCoachmarkDone: builder.query<TActiveCharacterDetailReturn, unknown>({
      query: () => ({
        url: "/user/done-coach-maks",
      }),
    }),
  }),
});

export default characterApi;
