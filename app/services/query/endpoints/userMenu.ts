import api from "../api";

const userMenuApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getUserMenu: builder.query<{}, {}>({
      query: () => ({
        url: "/user-menu",
      }),
    }),
  }),
});

export default userMenuApi;
