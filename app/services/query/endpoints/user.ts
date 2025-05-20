import { TRegisterReturn } from "../../../classes/Auth";
import {
  TChangePasswordBody,
  TCollectionItemsReturn,
  TCollectionQuery,
  TCollectionSuggestReturn,
  TDeleteAccountBody,
  TListActivitiesReturn,
  TQueryUserOption,
  TSendWalletInfoReturn,
  TUpdateLastConfirmLimitDateBody,
  TUserActivitiesArgs,
  TUserEarningProcessReturn,
  TUserHP,
  TUserHPRefillCost,
  TUserPermissionReturn,
  TUserProfile,
  TUserProfileReturn,
  TUserStamina,
  TUserStaminaRefillCost,
} from "../../../classes/User";
import api from "../api";

const userApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getAllUsers: builder.query<TUserProfile[], TQueryUserOption>({
      query: (args) => ({
        url: "/user",
        params: args,
      }),
    }),
    getOneUser: builder.query<TUserProfileReturn, number | string>({
      query: (args) => ({
        url: `/user/${args}`,
      }),
    }),
    verifyStatus: builder.mutation<TRegisterReturn, { email: string }>({
      query: (args) => ({
        url: "/user/verify-status",
        method: "PUT",
        body: args,
      }),
    }),
    getProfile: builder.query<TUserProfileReturn, undefined>({
      query: () => ({
        url: "/user/information",
      }),
    }),
    getUserActivities: builder.query<TListActivitiesReturn, TUserActivitiesArgs>({
      query: (args) => ({
        url: "/user/activities",
        params: args,
      }),
    }),
    getMyCollection: builder.query<TCollectionItemsReturn, TCollectionQuery>({
      query: (args) => ({
        url: "/user/collection",
        params: args,
      }),
    }),
    getSuggestCollection: builder.query<TCollectionSuggestReturn, TCollectionQuery>({
      query: (args) => ({
        url: "/user/collection/suggest",
        params: args,
      }),
    }),
    getSuggestWithdraw: builder.query<TCollectionSuggestReturn, TCollectionQuery>({
      query: (args) => ({
        url: "/user/collection/suggest",
        params: {
          ...args,
          status: "none",
        },
      }),
    }),
    getUserStamina: builder.query<TUserStamina, unknown>({
      query: () => ({
        url: "/user/stamina",
      }),
    }),
    updateUserStamina: builder.query<TUserStamina, unknown>({
      query: () => ({
        url: "/user/stamina",
        method: "PUT",
      }),
    }),
    getUserRefillStaminaCost: builder.query<TUserStaminaRefillCost, unknown>({
      query: () => ({
        url: "/user/refill/stamina-cost",
      }),
    }),
    getUserEarningProcess: builder.query<TUserEarningProcessReturn, number>({
      query: (id) => ({
        url: `/user/process-earning?characterId=${id}`,
      }),
    }),
    getUserPermission: builder.query<TUserPermissionReturn, unknown>({
      query: () => ({
        url: "/user/permission",
      }),
    }),
    sendWalletInfo: builder.query<TSendWalletInfoReturn, unknown>({
      query: (args) => ({
        url: "/user/send-wallet-info",
        method: "POST",
        body: args,
      }),
    }),
    getUserHP: builder.query<TUserHP, unknown>({
      query: () => ({
        url: "/user/refill/hp",
      }),
    }),
    updateUserHP: builder.query<TUserHP, unknown>({
      query: () => ({
        url: "/user/hp",
        method: "PUT",
      }),
    }),
    getUserRefillHPCost: builder.query<TUserHPRefillCost, unknown>({
      query: () => ({
        url: "/user/refill/hp-cost",
      }),
    }),
    updateUserRegistration: builder.query<unknown, unknown>({
      query: () => ({
        url: "/user/registration/fill",
        method: "PUT",
      }),
    }),
    changePassword: builder.query<unknown, TChangePasswordBody>({
      query: (args) => ({
        url: "/user/change-password",
        method: "PUT",
        body: args,
      }),
    }),
    deleteAccount: builder.query<unknown, TDeleteAccountBody>({
      query: (args) => ({
        url: "/user/delete-self",
        method: "PUT",
        body: args,
      }),
    }),
    changeShowTokenDeductionPopup: builder.mutation<boolean, undefined>({
      query: () => ({
        url: "/user/change-show-token-deduction-popup",
        method: "PUT",
      }),
    }),
    updateLastConfirmLimitDate: builder.mutation<boolean, TUpdateLastConfirmLimitDateBody>({
      query: (args) => ({
        url: "/user/update-last-confirm-limit-date",
        method: "PUT",
        body: args,
      }),
    }),
  }),
});

export default userApi;
