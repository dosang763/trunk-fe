import { createSlice } from "@reduxjs/toolkit";
import { LINK_TREE_CATEGORY, LINK_TREE_STATUS, TLinkTree } from "../../classes/LinkTree";
import linkTreeApi from "../../services/query/endpoints/linkTree";

type TLinkTreeState = {
  listGeneral: TLinkTree[];
  listSocialMedia: TLinkTree[];
  linkTreeWhitePaper: string;
};

const initialState: TLinkTreeState = {
  listGeneral: [],
  listSocialMedia: [],
  linkTreeWhitePaper: "",
};

const linkTreeSlice = createSlice({
  name: "linkTreeSlice",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addMatcher(linkTreeApi.endpoints.getLinkTree.matchFulfilled, (state, action) => {
      const { data } = action.payload;
      state.listGeneral = data.filter(
        (ele) =>
          ele.categories1 === LINK_TREE_CATEGORY.GENERAL && ele.status === LINK_TREE_STATUS.ACTIVE,
      );
      state.listSocialMedia = data.filter((ele) => ele.categories1 == LINK_TREE_CATEGORY.SOCIAL);
    });
    builder.addMatcher(
      linkTreeApi.endpoints.getLinkTreeWhitePaper.matchFulfilled,
      (state, action) => {
        const { data } = action.payload;
        state.linkTreeWhitePaper = data.url;
      },
    );
  },
});

export const linkTreeActions = linkTreeSlice.actions;
export default linkTreeSlice.reducer;
