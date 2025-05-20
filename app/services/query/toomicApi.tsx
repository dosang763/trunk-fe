import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const baseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_TOOMICS_API_URL,
});

const toomicApi = createApi({
  reducerPath: "toomicAPIReducer",
  baseQuery,
  endpoints: () => ({}),
  keepUnusedDataFor: 0,
});

export default toomicApi;
