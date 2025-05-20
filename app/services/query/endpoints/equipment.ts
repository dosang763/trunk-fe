import {
  TEquipmentCollectionReturn,
  TEquipQuery,
  TUpgradeEquipmentArgs,
  TUpgradeEquipmentFeeReturn,
  TUpgradeEquipmentReturn,
  TUpgradeFeeQuery,
  TUserEquipmentQuery,
  TUserEquipmentReturns,
} from "../../../classes/Equipment";
import { TNftMaxLevelQuery, TNftMaxLevelReturn } from "../../../classes/nft";
import { TCollectionQuery } from "../../../classes/User";
import api from "../api";

const equipmentApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getUserEquipment: builder.query<TUserEquipmentReturns, TUserEquipmentQuery>({
      query: (args) => ({
        url: "/equipment",
        params: args,
      }),
    }),
    getUpgrade: builder.query<unknown, TUpgradeFeeQuery>({
      query: () => ({
        url: "/equipment/upgrade",
      }),
    }),
    setUpgrade: builder.mutation<TUpgradeEquipmentReturn, TUpgradeEquipmentArgs>({
      query: (args) => ({
        url: "/equipment/upgrade",
        body: args,
        method: "POST",
      }),
    }),
    getEquipmentUpgradeFee: builder.query<TUpgradeEquipmentFeeReturn, TUpgradeFeeQuery>({
      query: (args) => ({
        url: "/equipment/upgrade-fee",
        params: args,
      }),
    }),
    getEquipmentMaxLevel: builder.query<TNftMaxLevelReturn, TNftMaxLevelQuery>({
      query: (args) => ({
        url: "/equipment/max-level",
        params: args,
      }),
    }),
    setEquipment: builder.mutation<unknown, TEquipQuery>({
      query: (args) => ({
        url: "equipment/equip",
        body: args,
        method: "POST",
      }),
    }),
    getEquipmentCollection: builder.query<TEquipmentCollectionReturn, TCollectionQuery>({
      query: (args) => ({
        url: "/equipment/collection",
        params: args,
      }),
    }),
    setUnEquipEquipment: builder.mutation<unknown, number | string>({
      query: (id) => ({
        url: `equipment/dismantle/${id}`,
        method: "POST",
      }),
    }),
    getEquipmentWithdraw: builder.query<TEquipmentCollectionReturn, TCollectionQuery>({
      query: (args) => ({
        url: "/equipment/collection",
        params: {
          ...args,
          status: "none",
        },
      }),
    }),

    getEquipmentUpgrade: builder.query<TEquipmentCollectionReturn, TCollectionQuery>({
      query: (args) => ({
        url: "/equipment/collection",
        params: {
          ...args,
          status: "none",
        },
      }),
    }),
  }),
});

export default equipmentApi;
