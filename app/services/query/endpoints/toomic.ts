import { TCheckToomicEmailReturn } from "../../../classes/Auth";
import toomicApi from "../toomicApi";

const authToomicApi = toomicApi.injectEndpoints({
  endpoints: (builder) => ({
    checkToomicEmailRegistered: builder.query<TCheckToomicEmailReturn, { user_email: string }>({
      query: (args) => ({
        url: "/tft/check_email",
        method: "POST",
        body: args,
      }),
    }),
  }),
});

export default authToomicApi;
