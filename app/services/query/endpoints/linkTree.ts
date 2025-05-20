import {
  TLinkTreeReturn,
  TLinkTreeWallPaperReturn,
  TUpdateLinkTreeViewCount,
} from "../../../classes/LinkTree";
import api from "../api";

const linkTreeApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getLinkTree: builder.query<TLinkTreeReturn, unknown | undefined>({
      query: () => ({
        url: "/link-tree",
      }),
    }),
    getLinkTreeWhitePaper: builder.query<TLinkTreeWallPaperReturn, unknown | undefined>({
      query: () => ({
        url: "/link-tree/white-paper",
      }),
    }),
    updateLinkTreeViewCount: builder.query<TUpdateLinkTreeViewCount, number>({
      query: (id) => ({
        url: `/link-tree/view/${id}`,
      }),
    }),
  }),
});

export default linkTreeApi;
