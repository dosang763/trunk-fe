import {
  ICustomerServiceCategoriesReturn,
  NotificationParams,
  TDataReturnQAPost,
  TDataSubmitQA,
  TGetQAParams,
  TNotificationIndividualReturn,
  TNotificationsDetailReturn,
  TNotificationsReturn,
  TParamsUploadImage,
  TQADataReturn,
  TResourceParams,
  TResoureReturn,
  TUploadImageReturn,
} from "../../../classes/Resource";
import api from "../api";

const resourceApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getResource: builder.query<TResoureReturn, TResourceParams>({
      query: (args) => ({
        url: "/resource",
        params: args,
      }),
    }),
    getCustomerServiceCategoriesId: builder.query<ICustomerServiceCategoriesReturn, undefined>({
      query: () => ({
        url: "/customer-service-categories",
      }),
    }),
    getNotificationsList: builder.query<TNotificationsReturn, NotificationParams>({
      query: (args) => ({
        url: "/announce",
        params: args,
      }),
    }),
    getDetailIdNoti: builder.query<TNotificationsDetailReturn, number>({
      query: (args) => ({
        url: `/announce/${args}`,
      }),
    }),
    uploadImage: builder.mutation<TUploadImageReturn, TParamsUploadImage>({
      query: (args) => ({
        url: `/file/images/${args.folder}`,
        method: "POST",
        body: args.formData,
      }),
    }),
    uploadQA: builder.query<TDataReturnQAPost, TDataSubmitQA>({
      query: (args) => ({
        url: "/qa",
        method: "POST",
        body: args,
      }),
    }),
    getQA: builder.query<TQADataReturn, TGetQAParams>({
      query: (args) => ({
        url: "/qa",
        params: args,
      }),
    }),
    getCount: builder.query<unknown, number>({
      query: (id) => ({
        url: `/resource/count/${id}`,
      }),
    }),
    getCheckAnswer: builder.query<unknown, number>({
      query: (id) => ({
        url: `/qa/check-answer/${id}`,
      }),
    }),
    getNotificationsIndividual: builder.mutation<TNotificationIndividualReturn, unknown>({
      query: () => ({
        url: "/announce/individual-one-by-user",
      }),
    }),
    getNotificationsIndividualCount: builder.query<TNotificationIndividualReturn, number>({
      query: (id) => ({
        url: `/announce/${id}`,
      }),
    }),
    setIsReadIndividual: builder.query<TNotificationIndividualReturn, unknown>({
      query: () => ({
        url: "/announce/set-is-read-individual",
      }),
    }),
  }),
});

export default resourceApi;
