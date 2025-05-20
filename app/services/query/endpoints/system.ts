import { TResponseSystemSettingData } from "../../../classes/System";
import api from "../api";

const systemApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getMainPageAccess: builder.query<unknown, unknown | undefined>({
      query: (ref) => ({
        url: `/system-stats/main-page-access${ref ? `?ref=${ref}` : ""}`,
      }),
    }),
    getSystemSettingData: builder.query<TResponseSystemSettingData, undefined>({
      query: () => ({
        url: "/system-config/data",
      }),
    }),
  }),
});

export default systemApi;
