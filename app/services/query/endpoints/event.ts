import api from "../api";
import { TEventQuery } from "../../../classes/Event";

const eventApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getEvents: builder.query<unknown, TEventQuery>({
      query: (args) => ({
        url: "/event",
        params: args,
      }),
    }),
    getEvent: builder.query<unknown, { id: number }>({
      query: ({ id }) => ({
        url: `/event/${id}`,
      }),
    }),
    joinEvent: builder.mutation<unknown, { id: number }>({
      query: ({ id }) => ({
        url: `/event/join/${id}`,
        method: "GET",
      }),
    }),
    getStaticsThisUser: builder.query<unknown, unknown>({
      query: () => ({
        url: "/event/statics-this-user",
      }),
    }),
  }),
});

export default eventApi;
