import {
  TBadgeQuery,
  TBadgeReturns,
  TCharacterQuery,
  TCharacterReturns,
  TEquipmentQuery,
  TEquipmentReturns,
  TMarketFeeReturns,
  TSuggestQuery,
  TSuggestReturns,
} from "../../../classes/Marketplace";
import { badgeActions } from "../../../features/marketplace/badgeSlice";
import { characterActions } from "../../../features/marketplace/characterSlice";
import { equipmentActions } from "../../../features/marketplace/equipmentSlice";
import api from "../api";

const marketplaceApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getCharacter: builder.query<TCharacterReturns, TCharacterQuery>({
      query: (args) => ({
        url: "/marketplace/character",
        params: args,
      }),
      onQueryStarted(args, { dispatch }) {
        if (args.page === 1) {
          dispatch(characterActions.setDefaultState());
        }
      },
    }),
    getEquipment: builder.query<TEquipmentReturns, TEquipmentQuery>({
      query: (args) => ({
        url: "/marketplace/equipment",
        params: args,
      }),
      onQueryStarted(args, { dispatch }) {
        if (args.page === 1) {
          dispatch(equipmentActions.setDefaultState());
        }
      },
    }),
    getBadge: builder.query<TBadgeReturns, TBadgeQuery>({
      query: (args) => ({
        url: "/marketplace/badge",
        params: args,
      }),
      onQueryStarted(args, { dispatch }) {
        if (args.page === 1) {
          dispatch(badgeActions.setDefaultState());
        }
      },
    }),
    getSuggestSearchKey: builder.query<TSuggestReturns, TSuggestQuery>({
      query: (args) => ({
        url: "/marketplace/suggest",
        params: args,
      }),
    }),
    getFee: builder.query<TMarketFeeReturns, unknown | undefined>({
      query: () => ({
        url: "/marketplace/fee",
      }),
    }),
  }),
});

export default marketplaceApi;
