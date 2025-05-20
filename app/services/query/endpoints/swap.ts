import {
  TConfigPool,
  TRequestSwapArgs,
  TRequestSwapValidate,
  TSwapConfig,
  TSwapPoolConfig,
} from "../../../classes/Swap";
import api from "../api";

const swapApi = api.injectEndpoints({
  endpoints: (builder) => ({
    configRate: builder.query<TSwapConfig, undefined>({
      query: () => ({
        url: "/swap-config-rate",
      }),
    }),
    pool: builder.query<TSwapPoolConfig, undefined>({
      query: () => ({
        url: "/swap-pool-logs",
      }),
    }),
    swap: builder.mutation<unknown, TRequestSwapArgs>({
      query: (args) => ({
        url: "/swap-history/swap",
        method: "POST",
        body: args,
      }),
    }),
    configPool: builder.query<TConfigPool, undefined>({
      query: () => ({
        url: "/config-pool",
      }),
    }),
    validateSwap: builder.mutation<unknown, TRequestSwapValidate>({
      query: (args) => ({
        url: "/swap-history/is-valid-swap-srt-to-sgt",
        method: "POST",
        body: args,
      }),
    }),
  }),
});

export default swapApi;
