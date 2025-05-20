import { TReadingSessionArg, TReadingSessionReturn } from "../../../classes/R2e";
import { TUserEarningProfileReturn } from "../../../classes/User";
import api from "../api";

const r2eApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getEarningProfile: builder.query<TUserEarningProfileReturn, unknown>({
      query: () => ({
        url: "/r2e/earning-profile",
      }),
    }),
    getReadingSession: builder.query<TReadingSessionReturn, unknown>({
      query: () => ({
        url: "/r2e/reading-session-site",
      }),
    }),
    putReadingSession: builder.mutation<unknown, TReadingSessionArg>({
      query: ({ webtoonEpisodesId, timeReading }) => ({
        url: "/r2e/reading-session-site",
        method: "PUT",
        body: { webtoonEpisodesId, timeReading },
      }),
    }),
  }),
});

export default r2eApi;
