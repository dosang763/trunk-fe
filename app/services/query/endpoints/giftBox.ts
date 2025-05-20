import { TEquipmentReceive, TGiftBoxListReturn } from "../../../classes/GiftBox";
import api from "../api";

const giftBoxApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getGiftBoxList: builder.query<TGiftBoxListReturn, unknown>({
      query: () => ({
        url: "/box-gifts",
      }),
    }),
    claimGiftBox: builder.mutation<{ data: TEquipmentReceive }, { id: number | string }>({
      query: (args) => ({
        url: `/box-gifts/claim/${args.id}`,
        method: "POST",
        body: args,
      }),
    }),
    unlockGiftBox: builder.mutation<unknown, number | string>({
      query: (id) => ({
        url: `/box-gifts/unlock/${id}`,
        method: "PUT",
      }),
    }),
    getGiftBoxListReadToEarn: builder.query<TGiftBoxListReturn, unknown>({
      query: () => ({
        url: "/box-gifts",
      }),
    }),
  }),
});

export default giftBoxApi;
