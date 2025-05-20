import {
  ForgotPasswordPayload,
  TAuthRealationUuidReturn,
  TCheckTokenReturn,
  TEmailVerifyArg,
  TEmailVerifyRequest,
  TEmailVerifyReturn,
  TLoginArg,
  TLoginReturn,
  TRegisterArg,
  TRegisterReturn,
  TResetPasswordArg,
  TResetPasswordReturn,
  TStatisticSystem,
  TUpdateEmailArgs,
} from "../../../classes/Auth";
import api from "../api";

const authApi = api.injectEndpoints({
  endpoints: (builder) => ({
    register: builder.mutation<TRegisterReturn, TRegisterArg>({
      query: (args) => ({
        url: "/auth/register",
        method: "POST",
        body: args,
      }),
    }),
    login: builder.mutation<TLoginReturn, TLoginArg>({
      query: (args) => ({
        url: "auth/login",
        method: "POST",
        body: args,
      }),
    }),
    refreshToken: builder.query<TCheckTokenReturn, { refreshToken: string }>({
      query: (args) => ({
        url: "/auth/refresh-token",
        params: args,
      }),
    }),
    checkToken: builder.query<unknown, { token: string }>({
      query: (args) => ({
        url: "/auth/check-token",
        params: args,
      }),
    }),
    statisticSystem: builder.query<TStatisticSystem, unknown>({
      query: () => ({
        url: "/auth/statisic-system",
      }),
    }),
    forgotPassword: builder.mutation<ForgotPasswordPayload, { email: string }>({
      query: (args) => ({
        url: "/auth/forgot-password",
        method: "POST",
        body: args,
      }),
    }),
    resetPassword: builder.mutation<TResetPasswordReturn, TResetPasswordArg>({
      query: (args) => ({
        url: `/auth/reset-password/${args.token}`,
        method: "PUT",
        body: { password: args.password },
      }),
    }),
    verifyEmail: builder.query<TEmailVerifyReturn, TEmailVerifyRequest>({
      query: (options) => ({
        url: "/auth/verify",
        params: { token: options.token, ref: options.ref },
      }),
    }),
    resendEmail: builder.mutation<TEmailVerifyReturn, TEmailVerifyArg>({
      query: (args) => ({
        url: "/auth/verify/resend-mail",
        method: "POST",
        body: args,
      }),
    }),
    logout: builder.mutation<TCheckTokenReturn, undefined>({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),
    }),
    updateEmailBySocial: builder.mutation<TLoginReturn, TUpdateEmailArgs>({
      query: (args) => ({
        url: "/auth/social/update-mail-by-social-user",
        method: "PUT",
        body: args,
      }),
    }),
    authRealtionUuid: builder.query<TAuthRealationUuidReturn, string>({
      query: (relationUuid) => ({
        url: `/auth/sync-toomics/auth-relation-uuid/${relationUuid}`,
        method: "GET",
        params: { relationUuid },
      }),
    }),
  }),
});

export default authApi;
