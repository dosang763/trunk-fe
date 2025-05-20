import { TBodySubscribe } from "../../../classes/Subscribe";
import api from "../api";

const subscribeApi = api.injectEndpoints({
  endpoints: (builder) => ({
    subscribe: builder.mutation<unknown, TBodySubscribe>({
      query: (args) => ({
        url: "/user-subscribe",
        body: args,
        method: "POST",
      }),
    }),
  }),
});

export default subscribeApi;
