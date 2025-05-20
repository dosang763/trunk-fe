import { TTradingListReturn } from "../../../classes/History";
import api from "../api";

const tradingApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getTradingList: builder.query<TTradingListReturn, number | string>({
      query: (nftId) => ({
        url: `/trading/${nftId}`,
      }),
    }),
  }),
});

export default tradingApi;
