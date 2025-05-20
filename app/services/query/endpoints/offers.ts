import { TOfferListReturn } from "../../../classes/History";
import { TOfferArgs, TOffersQuery } from "../../../classes/Offer";
import api from "../api";

const offersApi = api.injectEndpoints({
  endpoints: (builder) => ({
    setOffers: builder.mutation<unknown, TOfferArgs>({
      query: (args) => ({
        url: "/offers",
        body: args,
        method: "POST",
      }),
    }),
    getOffers: builder.query<TOfferListReturn, TOffersQuery>({
      query: (args) => ({
        url: "/offers",
        params: args,
      }),
    }),
    approveOffer: builder.mutation<unknown, string | number>({
      query: (args) => ({
        url: `/offers/accept/${args}`,
        method: "POST",
      }),
    }),
    rejectOffer: builder.mutation<unknown, string | number>({
      query: (args) => ({
        url: `/offers/reject/${args}`,
        method: "POST",
      }),
    }),
    cancelOffer: builder.mutation<unknown, number>({
      query: (offerId) => ({
        url: `/offers/${offerId}`,
        method: "DELETE",
      }),
    }),
  }),
});

export default offersApi;
